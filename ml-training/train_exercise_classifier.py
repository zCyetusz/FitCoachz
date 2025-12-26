"""
Exercise Classification Model Training with MoveNet
Trains a classifier to recognize exercise types from pose keypoints
"""

import tensorflow as tf
import tensorflow_hub as hub
import numpy as np
import cv2
import os
import json
from pathlib import Path
from typing import List, Tuple, Dict
from tqdm import tqdm

# Configuration
MOVENET_MODEL_URL = "https://tfhub.dev/google/movenet/singlepose/lightning/4"
EXERCISE_TYPES = ['squat', 'pushup', 'deadlift', 'vocotruyen']
NUM_KEYPOINTS = 17
KEYPOINT_FEATURES = NUM_KEYPOINTS * 3  # x, y, confidence for each keypoint
SEQUENCE_LENGTH = 30  # Number of frames per sequence

class ExerciseDataset:
    """Dataset handler for exercise videos"""
    
    def __init__(self, data_dir: str):
        self.data_dir = Path(data_dir)
        self.videos = []
        self.labels = []
        
    def load_videos(self):
        """Load video paths and labels from directory structure"""
        for exercise_type in EXERCISE_TYPES:
            exercise_dir = self.data_dir / exercise_type
            if not exercise_dir.exists():
                print(f"Warning: {exercise_dir} not found, skipping...")
                continue
                
            video_files = list(exercise_dir.glob('*.mp4')) + list(exercise_dir.glob('*.avi'))
            for video_file in video_files:
                self.videos.append(str(video_file))
                self.labels.append(EXERCISE_TYPES.index(exercise_type))
                
        print(f"Loaded {len(self.videos)} videos across {len(EXERCISE_TYPES)} exercise types")
        return self.videos, self.labels


class MoveNetFeatureExtractor:
    """Extract pose features using MoveNet"""
    
    def __init__(self):
        print("Loading MoveNet model...")
        self.model = hub.load(MOVENET_MODEL_URL)
        self.movenet = self.model.signatures['serving_default']
        print("MoveNet model loaded successfully")
        
    def extract_keypoints(self, frame: np.ndarray) -> np.ndarray:
        """Extract pose keypoints from a single frame"""
        # Resize and preprocess
        input_image = tf.image.resize_with_pad(
            tf.expand_dims(frame, axis=0), 
            192, 192
        )
        input_image = tf.cast(input_image, dtype=tf.int32)
        
        # Run inference
        outputs = self.movenet(input_image)
        keypoints = outputs['output_0'].numpy()[0, 0, :, :]
        
        return keypoints
    
    def extract_features_from_video(self, video_path: str, max_frames: int = SEQUENCE_LENGTH) -> np.ndarray:
        """Extract pose features from video"""
        cap = cv2.VideoCapture(video_path)
        frames_processed = 0
        features = []
        
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        frame_skip = max(1, total_frames // max_frames)
        
        frame_idx = 0
        while cap.isOpened() and frames_processed < max_frames:
            ret, frame = cap.read()
            if not ret:
                break
                
            if frame_idx % frame_skip == 0:
                # Convert BGR to RGB
                frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                
                # Extract keypoints
                keypoints = self.extract_keypoints(frame_rgb)
                
                # Flatten: [17 keypoints x 3 coords] = 51 features
                features.append(keypoints.flatten())
                frames_processed += 1
                
            frame_idx += 1
        
        cap.release()
        
        # Pad or truncate to fixed length
        if len(features) < max_frames:
            # Pad with zeros
            padding = np.zeros((max_frames - len(features), KEYPOINT_FEATURES))
            features = np.vstack([features, padding])
        else:
            features = np.array(features[:max_frames])
            
        return features


def build_exercise_classifier(input_shape: Tuple[int, int]) -> tf.keras.Model:
    """Build a Conv1D-based exercise classifier (TFLite-friendly)

    Replaces LSTM layers with temporal Conv1D and pooling to avoid
    TensorList/TensorArray ops that require Select TF ops during TFLite conversion.
    """
    inputs = tf.keras.layers.Input(shape=input_shape)

    # Temporal convolutional blocks
    x = tf.keras.layers.Conv1D(128, kernel_size=3, activation='relu', padding='same')(inputs)
    x = tf.keras.layers.BatchNormalization()(x)
    x = tf.keras.layers.Conv1D(128, kernel_size=3, activation='relu', padding='same')(x)
    x = tf.keras.layers.MaxPooling1D(pool_size=2)(x)

    x = tf.keras.layers.Conv1D(64, kernel_size=3, activation='relu', padding='same')(x)
    x = tf.keras.layers.BatchNormalization()(x)
    x = tf.keras.layers.Conv1D(64, kernel_size=3, activation='relu', padding='same')(x)

    # Aggregate temporal features
    x = tf.keras.layers.GlobalAveragePooling1D()(x)

    # Dense classifiers
    x = tf.keras.layers.Dense(128, activation='relu')(x)
    x = tf.keras.layers.Dropout(0.3)(x)
    x = tf.keras.layers.Dense(64, activation='relu')(x)
    x = tf.keras.layers.Dropout(0.2)(x)

    outputs = tf.keras.layers.Dense(len(EXERCISE_TYPES), activation='softmax')(x)

    model = tf.keras.Model(inputs=inputs, outputs=outputs)

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )

    return model


def prepare_dataset(videos: List[str], labels: List[int], feature_extractor: MoveNetFeatureExtractor):
    """Extract features from all videos"""
    X = []
    y = []
    
    print("Extracting features from videos...")
    for video_path, label in tqdm(zip(videos, labels), total=len(videos)):
        try:
            features = feature_extractor.extract_features_from_video(video_path)
            X.append(features)
            y.append(label)
        except Exception as e:
            print(f"Error processing {video_path}: {e}")
            continue
    
    return np.array(X), np.array(y)


def train_model(data_dir: str, output_dir: str):
    """Main training pipeline"""
    
    # Create output directory
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)
    
    # Load dataset
    dataset = ExerciseDataset(data_dir)
    videos, labels = dataset.load_videos()
    
    if len(videos) == 0:
        print("No videos found! Please organize videos in folders by exercise type.")
        print("Expected structure:")
        print("  data/")
        print("    squat/")
        print("      video1.mp4")
        print("    pushup/")
        print("      video2.mp4")
        return
    
    # Initialize feature extractor
    feature_extractor = MoveNetFeatureExtractor()
    
    # Extract features
    X, y = prepare_dataset(videos, labels, feature_extractor)
    
    print(f"Dataset shape: X={X.shape}, y={y.shape}")
    
    # Split dataset
    from sklearn.model_selection import train_test_split

    # default split config
    test_size = 0.2
    n_samples = len(y)
    n_classes = len(np.unique(y))

    try:
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=42, stratify=y
        )
    except ValueError as e:
        err_msg = str(e)
        # Detect the specific sklearn error for stratify when test set too small
        if ('The test_size' in err_msg and 'should be greater or equal to the number of classes' in err_msg) or \
           ('The test_size' in err_msg and 'must be' in err_msg):
            if n_classes <= n_samples:
                # compute minimum test_size to ensure at least one sample per class in test set
                min_test_size = n_classes / n_samples
                new_test_size = max(test_size, min_test_size)
                print(f"Warning: test_size {test_size} too small for stratify with {n_classes} classes; "
                      f"adjusting test_size to {new_test_size:.2f} to ensure at least one sample per class in test set.")
                X_train, X_test, y_train, y_test = train_test_split(
                    X, y, test_size=new_test_size, random_state=42, stratify=y
                )
            else:
                # Not enough samples to have at least one sample per class
                print(f"Warning: Not enough samples ({n_samples}) for {n_classes} classes to stratify; proceeding without stratify.")
                X_train, X_test, y_train, y_test = train_test_split(
                    X, y, test_size=test_size, random_state=42, stratify=None
                )
        else:
            # Unexpected ValueError -> re-raise
            raise

    print(f"Training set: {X_train.shape}")
    print(f"Test set: {X_test.shape}")
    
    # Build model
    input_shape = (SEQUENCE_LENGTH, KEYPOINT_FEATURES)
    model = build_exercise_classifier(input_shape)
    
    print("\nModel Architecture:")
    model.summary()
    
    # Callbacks
    callbacks = [
        tf.keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True
        ),
        tf.keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=5,
            min_lr=1e-6
        ),
        tf.keras.callbacks.ModelCheckpoint(
            filepath=output_path / 'best_model.h5',
            monitor='val_accuracy',
            save_best_only=True
        )
    ]
    
    # Train model
    print("\nStarting training...")
    history = model.fit(
        X_train, y_train,
        validation_data=(X_test, y_test),
        epochs=100,
        batch_size=16,
        callbacks=callbacks,
        verbose=1
    )
    
    # Evaluate
    print("\nEvaluating model...")
    test_loss, test_accuracy = model.evaluate(X_test, y_test)
    print(f"Test Loss: {test_loss:.4f}")
    print(f"Test Accuracy: {test_accuracy:.4f}")
    
    # Save final model
    model.save(output_path / 'exercise_classifier.h5')
    print(f"Model saved to {output_path / 'exercise_classifier.h5'}")
    
    # Convert to TFLite (with optional quantization)
    print("\nConverting to TensorFlow Lite...")

    def _convert_and_save(quantize_mode: str = 'none'):
        converter = tf.lite.TFLiteConverter.from_keras_model(model)
        converter.optimizations = [tf.lite.Optimize.DEFAULT]

        quant_name = 'none'
        # Configure quantization
        if quantize_mode == 'dynamic':
            quant_name = 'dynamic'
            # dynamic range quantization (default OPTIMIZE)
            print("Using dynamic range quantization.")
        elif quantize_mode == 'float16':
            quant_name = 'float16'
            print("Using float16 quantization.")
            converter.target_spec.supported_types = [tf.float16]
        elif quantize_mode == 'full_integer':
            quant_name = 'int8'
            print("Using full integer (int8) quantization with representative dataset.")
            # Need a representative dataset
            try:
                rep_samples = X_train
            except NameError:
                rep_samples = X

            if rep_samples is None or len(rep_samples) == 0:
                print("No representative samples available for full integer quantization; skipping this quantization mode.")
                return None

            def representative_dataset_gen():
                # Use up to 100 samples for representative dataset
                for i in range(min(100, len(rep_samples))):
                    sample = rep_samples[i].astype(np.float32)
                    yield [np.expand_dims(sample, axis=0)]

            converter.representative_dataset = representative_dataset_gen
            # Request full integer quantization
            converter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]
            converter.inference_input_type = tf.int8
            converter.inference_output_type = tf.int8

        tflite_model = None
        try:
            tflite_model = converter.convert()
        except Exception as e:
            print(f"Warning: TFLite conversion failed: {e}")
            print("Attempting fallback: enabling Select TF ops and disabling experimental tensor list lowering...")
            try:
                # Enable Select TF ops to allow TensorList/TensorArray ops
                converter.target_spec.supported_ops = [
                    tf.lite.OpsSet.TFLITE_BUILTINS,
                    tf.lite.OpsSet.SELECT_TF_OPS,
                ]
                if hasattr(converter, '_experimental_lower_tensor_list_ops'):
                    converter._experimental_lower_tensor_list_ops = False
                tflite_model = converter.convert()
                print("TFLite conversion succeeded using Select TF ops (the runtime will require TF Select support).")
            except Exception as e2:
                print(f"Fallback conversion also failed: {e2}")
                saved_dir = output_path / f'saved_model_for_tflite_{quant_name}'
                model.save(saved_dir)
                print(f"Saved the model as a SavedModel to {saved_dir}. You can convert manually with the TFLite converter or modify the model to remove unsupported ops.")

        if tflite_model is not None:
            filename = 'exercise_classifier.tflite' if quant_name == 'none' else f'exercise_classifier_quant_{quant_name}.tflite'
            tflite_path = output_path / filename
            with open(tflite_path, 'wb') as f:
                f.write(tflite_model)
            print(f"TFLite model saved to {tflite_path}")
            return tflite_path
        else:
            print("Skipping TFLite save because conversion did not produce a TFLite model.")
            return None

    # Try conversion with the requested quantization mode (default: none)
    # `quantize` variable is set from CLI args (see __main__ below)
    quant_mode = globals().get('quantize_mode', 'none')
    result = _convert_and_save(quant_mode)
    if result is None and quant_mode != 'none':
        print(f"Quantized conversion ({quant_mode}) failed; attempting fallback to non-quantized conversion.")
        _convert_and_save('none')
    
    # Save metadata
    metadata = {
        'exercise_types': EXERCISE_TYPES,
        'num_keypoints': NUM_KEYPOINTS,
        'sequence_length': SEQUENCE_LENGTH,
        'test_accuracy': float(test_accuracy),
        'test_loss': float(test_loss),
        'quantization': globals().get('quantize_mode', 'none')
    }
    
    with open(output_path / 'model_metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2)
    
    # Save training history
    np.save(output_path / 'training_history.npy', history.history)
    
    print("\nTraining complete!")
    print(f"Model files saved to: {output_path}")
    
    return model, history


if __name__ == '__main__':
    import argparse
    
    parser = argparse.ArgumentParser(description='Train exercise classification model')
    parser.add_argument('--data_dir', type=str, default='./data',
                        help='Directory containing exercise videos organized by type')
    parser.add_argument('--output_dir', type=str, default='./models',
                        help='Directory to save trained models')
    parser.add_argument('--quantize', type=str, default='none', choices=['none', 'dynamic', 'float16', 'full_integer'],
                        help='Quantization mode for TFLite conversion')
    
    args = parser.parse_args()

    # Expose quantize mode to conversion routine via a module-level variable
    quantize_mode = args.quantize
    print(f"Quantization mode: {quantize_mode}")
    
    # Train model
    train_model(args.data_dir, args.output_dir)
