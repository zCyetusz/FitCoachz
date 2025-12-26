"""
Test trained models on a single video
"""

import tensorflow as tf
import numpy as np
import json
from pathlib import Path
from train_exercise_classifier import MoveNetFeatureExtractor, EXERCISE_TYPES


def test_exercise_classifier(video_path: str, model_path: str = './models/exercise_classifier.h5'):
    """Test exercise classification on a video"""
    
    print(f"Testing video: {video_path}")
    
    # Load model
    model = tf.keras.models.load_model(model_path)
    print("Model loaded successfully")
    
    # Extract features
    feature_extractor = MoveNetFeatureExtractor()
    features = feature_extractor.extract_features_from_video(video_path)
    features = np.expand_dims(features, axis=0)  # Add batch dimension
    
    # Predict
    predictions = model.predict(features, verbose=0)
    predicted_class = np.argmax(predictions[0])
    confidence = predictions[0][predicted_class]
    
    print(f"\nResults:")
    print(f"Predicted Exercise: {EXERCISE_TYPES[predicted_class]}")
    print(f"Confidence: {confidence*100:.2f}%")
    print(f"\nAll probabilities:")
    for i, prob in enumerate(predictions[0]):
        print(f"  {EXERCISE_TYPES[i]}: {prob*100:.2f}%")
    
    return EXERCISE_TYPES[predicted_class], confidence


def test_form_evaluator(video_path: str, model_path: str = './models/form_evaluator.h5'):
    """Test form evaluation on a video"""
    
    print(f"Testing form evaluation: {video_path}")
    
    # Load model
    model = tf.keras.models.load_model(model_path)
    
    # Extract features
    feature_extractor = MoveNetFeatureExtractor()
    features = feature_extractor.extract_features_from_video(video_path)
    features = np.expand_dims(features, axis=0)
    
    # Predict
    score = model.predict(features, verbose=0)[0][0]
    
    print(f"\nForm Score: {score:.1f}/100")
    
    if score >= 85:
        quality = "Excellent"
    elif score >= 70:
        quality = "Good"
    elif score >= 50:
        quality = "Fair"
    else:
        quality = "Poor"
    
    print(f"Quality: {quality}")
    
    return score, quality


if __name__ == '__main__':
    import argparse
    
    parser = argparse.ArgumentParser(description='Test trained models')
    parser.add_argument('video_path', type=str, help='Path to test video')
    parser.add_argument('--model_dir', type=str, default='./models',
                        help='Directory containing trained models')
    parser.add_argument('--test_type', type=str, choices=['classifier', 'form', 'both'],
                        default='both', help='Which model to test')
    
    args = parser.parse_args()
    
    model_dir = Path(args.model_dir)
    
    if args.test_type in ['classifier', 'both']:
        classifier_path = model_dir / 'exercise_classifier.h5'
        if classifier_path.exists():
            test_exercise_classifier(args.video_path, str(classifier_path))
        else:
            print(f"Classifier not found at {classifier_path}")
    
    if args.test_type in ['form', 'both']:
        print("\n" + "="*50)
        evaluator_path = model_dir / 'form_evaluator.h5'
        if evaluator_path.exists():
            test_form_evaluator(args.video_path, str(evaluator_path))
        else:
            print(f"Form evaluator not found at {evaluator_path}")
