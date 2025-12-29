"""
Exercise Form Quality Evaluator Training
Trains a model to score exercise form quality (0-100)
"""

import tensorflow as tf
import numpy as np
import json
from pathlib import Path
from typing import List, Tuple
from train_exercise_classifier import MoveNetFeatureExtractor, KEYPOINT_FEATURES, SEQUENCE_LENGTH


class FormQualityDataset:
    """Dataset with form quality annotations"""
    
    def __init__(self, data_dir: str):
        self.data_dir = Path(data_dir)
        self.annotations_file = self.data_dir / 'annotations.json'
        
    def load_annotations(self):
        """Load video annotations with form scores"""
        with open(self.annotations_file, 'r') as f:
            annotations = json.load(f)
        
        videos = []
        scores = []
        exercise_types = []
        
        for annotation in annotations:
            videos.append(self.data_dir / annotation['video_path'])
            scores.append(annotation['form_score'])  # 0-100
            exercise_types.append(annotation['exercise_type'])
        
        return videos, scores, exercise_types


def build_form_evaluator(input_shape: Tuple[int, int]) -> tf.keras.Model:
    """Build regression model for form quality scoring"""
    model = tf.keras.Sequential([
        # Input layer
        tf.keras.layers.Input(shape=input_shape),
        
        # Bidirectional LSTM
        tf.keras.layers.Bidirectional(
            tf.keras.layers.LSTM(128, return_sequences=True)
        ),
        tf.keras.layers.Dropout(0.3),
        
        tf.keras.layers.Bidirectional(
            tf.keras.layers.LSTM(64)
        ),
        tf.keras.layers.Dropout(0.3),
        
        # Dense layers
        tf.keras.layers.Dense(128, activation='relu'),
        tf.keras.layers.BatchNormalization(),
        tf.keras.layers.Dropout(0.3),
        
        tf.keras.layers.Dense(64, activation='relu'),
        tf.keras.layers.BatchNormalization(),
        tf.keras.layers.Dropout(0.2),
        
        # Output: single score 0-100
        tf.keras.layers.Dense(1, activation='sigmoid')
    ])
    
    # Scale sigmoid output to 0-100
    model = tf.keras.Sequential([
        model,
        tf.keras.layers.Lambda(lambda x: x * 100)
    ])
    
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss='mean_squared_error',
        metrics=['mae', 'mse']
    )
    
    return model


def train_form_evaluator(data_dir: str, output_dir: str):
    """Train form quality evaluator"""
    
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)
    
    # Load annotations
    dataset = FormQualityDataset(data_dir)
    videos, scores, exercise_types = dataset.load_annotations()..
    
    print(f"Loaded {len(videos)} annotated videos")
    
    # Extract features
    feature_extractor = MoveNetFeatureExtractor()
    X = []
    y = []
    
    print("Extracting features...")
    for video, score in zip(videos, scores):
        try:
            features = feature_extractor.extract_features_from_video(str(video))
            X.append(features)
            y.append(score)
        except Exception as e:
            print(f"Error: {e}")
            continue
    
    X = np.array(X)
    y = np.array(y)
    
    print(f"Dataset: X={X.shape}, y={y.shape}")
    
    # Split dataset
    from sklearn.model_selection import train_test_split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Build and train model
    input_shape = (SEQUENCE_LENGTH, KEYPOINT_FEATURES)
    model = build_form_evaluator(input_shape)
    
    print("\nModel Architecture:")
    model.summary()
    
    callbacks = [
        tf.keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=15,
            restore_best_weights=True
        ),
        tf.keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=7,
            min_lr=1e-6
        ),
        tf.keras.callbacks.ModelCheckpoint(
            filepath=output_path / 'best_form_evaluator.h5',
            monitor='val_mae',
            save_best_only=True
        )
    ]
    
    print("\nTraining form evaluator...")
    history = model.fit(
        X_train, y_train,
        validation_data=(X_test, y_test),
        epochs=100,
        batch_size=16,
        callbacks=callbacks,
        verbose=1
    )
    
    # Evaluate
    test_loss, test_mae, test_mse = model.evaluate(X_test, y_test)
    print(f"\nTest MAE: {test_mae:.2f} points")
    print(f"Test MSE: {test_mse:.2f}")
    
    # Save model
    model.save(output_path / 'form_evaluator.h5')
    
    # Convert to TFLite
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    converter.optimizations = [tf.lite.Optimize.DEFAULT]
    tflite_model = converter.convert()
    
    with open(output_path / 'form_evaluator.tflite', 'wb') as f:
        f.write(tflite_model)
    
    print(f"Models saved to {output_path}")
    
    return model, history


if __name__ == '__main__':
    import argparse
    
    parser = argparse.ArgumentParser()
    parser.add_argument('--data_dir', type=str, default='./form_data')
    parser.add_argument('--output_dir', type=str, default='./models')
    
    args = parser.parse_args()
    
    train_form_evaluator(args.data_dir, args.output_dir)
