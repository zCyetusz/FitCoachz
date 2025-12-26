# FitCoach ML Training Pipeline

Training pipeline for exercise classification and form evaluation using TensorFlow and MoveNet.

## 📋 Overview

This training pipeline creates two models:

1. **Exercise Classifier**: Identifies exercise type (squat, pushup, deadlift, etc.)
2. **Form Evaluator**: Scores exercise form quality (0-100)

Both models use **Google MoveNet** for pose detection and extract temporal features from video sequences.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Prepare Your Dataset

#### For Exercise Classification:

Organize videos by exercise type:

```
data/
├── squat/
│   ├── video1.mp4
│   ├── video2.mp4
│   └── ...
├── pushup/
│   ├── video1.mp4
│   └── ...
├── deadlift/
│   └── ...
├── plank/
│   └── ...
└── lunge/
    └── ...
```

#### For Form Evaluation:

Create an `annotations.json` file:

```json
[
  {
    "video_path": "squat/good_form_1.mp4",
    "exercise_type": "squat",
    "form_score": 95
  },
  {
    "video_path": "squat/bad_form_1.mp4",
    "exercise_type": "squat",
    "form_score": 45
  }
]
```

### 3. Train Models

#### Train Exercise Classifier:

```bash
python train_exercise_classifier.py --data_dir ./data --output_dir ./models
```

#### Train Form Evaluator:

```bash
python train_form_evaluator.py --data_dir ./form_data --output_dir ./models
```

## 📊 Model Architecture

### Exercise Classifier

- **Input**: Sequence of 30 frames × 51 features (17 keypoints × 3 coords)
- **Architecture**: Bidirectional LSTM (128, 64 units)
- **Output**: Softmax over 6 exercise classes
- **Accuracy**: ~85-95% (depends on dataset quality)

### Form Evaluator

- **Input**: Same pose sequence format
- **Architecture**: Bidirectional LSTM + Dense layers
- **Output**: Single score 0-100
- **MAE**: ~5-10 points (depends on dataset)

## 🎯 Model Outputs

After training, you'll get:

```
models/
├── exercise_classifier.h5          # Keras model
├── exercise_classifier.tflite       # Mobile-optimized
├── form_evaluator.h5                # Keras model
├── form_evaluator.tflite            # Mobile-optimized
├── model_metadata.json              # Model info
└── training_history.npy             # Training metrics
```

## 🔧 Advanced Configuration

### Modify Exercise Types

Edit `train_exercise_classifier.py`:

```python
EXERCISE_TYPES = ['squat', 'pushup', 'deadlift', 'plank', 'lunge', 'burpee', 'situp']
```

### Adjust Sequence Length

Change frame count per video:

```python
SEQUENCE_LENGTH = 60  # Default: 30
```

### Model Hyperparameters

Tune in model building functions:

- LSTM units: 128, 64 → 256, 128
- Dropout rate: 0.3 → 0.5
- Learning rate: 0.001 → 0.0001

## 📱 Using Models in React Native

### Convert to TFLite (already done):

Models are automatically converted to `.tflite` format.

### Load in React Native:

```typescript
import { TensorFlowLite } from "react-native-fast-tflite";

const model = await TensorFlowLite.loadModel("exercise_classifier.tflite");
const results = await model.run(inputTensor);
```

## 🎓 Data Collection Tips

### For Best Results:

1. **Quantity**: 50+ videos per exercise type
2. **Variety**: Different people, angles, lighting
3. **Quality**: Clear view of full body
4. **Duration**: 3-10 seconds per video
5. **Form**: Mix of good and poor form examples

### Recording Guidelines:

- Camera distance: 2-3 meters from subject
- Full body visible in frame
- Good lighting
- Stable camera (no shaking)
- Multiple angles (front, side)

## 📈 Training Tips

### 1. Start Small

- Begin with 2-3 exercise types
- Collect 20+ videos per type
- Verify model works before scaling

### 2. Data Augmentation

Add to training pipeline:

```python
# Horizontal flip
# Speed variations (0.8x, 1.2x)
# Small rotations
```

### 3. Monitor Overfitting

- Watch validation loss vs training loss
- Use early stopping (already included)
- Increase dropout if overfitting

### 4. Improve Accuracy

- Collect more diverse data
- Balance dataset (equal videos per class)
- Clean mislabeled data
- Try ensemble models

## 🔍 Evaluation

### Test the Classifier:

```python
import numpy as np
from tensorflow import keras

model = keras.models.load_model('models/exercise_classifier.h5')

# Load test video features
X_test = np.load('test_features.npy')

predictions = model.predict(X_test)
predicted_classes = np.argmax(predictions, axis=1)

print(f"Predicted exercise: {EXERCISE_TYPES[predicted_classes[0]]}")
```

### Test the Form Evaluator:

```python
form_model = keras.models.load_model('models/form_evaluator.h5')
score = form_model.predict(X_test)[0][0]
print(f"Form score: {score:.1f}/100")
```

## 🐛 Troubleshooting

### "No videos found"

- Check directory structure matches expected format
- Verify video file extensions (.mp4, .avi)

### "Out of memory"

- Reduce batch size
- Reduce sequence length
- Process fewer videos at once

### "Low accuracy"

- Collect more training data
- Balance dataset across classes
- Verify video quality
- Check keypoint detection quality

## 📚 References

- MoveNet: https://tfhub.dev/google/movenet
- TensorFlow Lite: https://www.tensorflow.org/lite
- Pose Detection Guide: https://www.tensorflow.org/lite/examples/pose_estimation

## 📄 License

MIT License - Free for personal and commercial use
