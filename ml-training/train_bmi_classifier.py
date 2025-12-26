"""
BMI Classifier Training Script
Trains a model to predict BMI category (0-5) from Gender, Height, Weight
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import json
import pickle

# Load dataset
df = pd.read_csv('data/bmi/bmi.csv')

print("Dataset shape:", df.shape)
print("\nFirst few rows:")
print(df.head())
print("\nDataset info:")
print(df.info())
print("\nClass distribution:")
print(df['Index'].value_counts().sort_index())

# Encode gender (Male=1, Female=0)
le = LabelEncoder()
df['GenderEncoded'] = le.fit_transform(df['Gender'])

# Features and target
X = df[['GenderEncoded', 'Height', 'Weight']]
y = df['Index']

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"\nTraining set: {len(X_train)}")
print(f"Test set: {len(X_test)}")

# Train Random Forest Classifier
clf = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)

print("\nTraining model...")
clf.fit(X_train, y_train)

# Evaluate
y_pred = clf.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"\nModel Accuracy: {accuracy:.4f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=[
    '0 - Rất Gầy',
    '1 - Gầy', 
    '2 - Bình Thường',
    '3 - Thừa Cân',
    '4 - Béo Phì',
    '5 - Béo Phì Nghiêm Trọng'
]))

# Feature importance
feature_importance = pd.DataFrame({
    'feature': ['Gender', 'Height', 'Weight'],
    'importance': clf.feature_importances_
}).sort_values('importance', ascending=False)
print("\nFeature Importance:")
print(feature_importance)

# Save model
model_path = 'data/bmi/bmi_model.pkl'
with open(model_path, 'wb') as f:
    pickle.dump(clf, f)
print(f"\nModel saved to {model_path}")

# Export model parameters for JavaScript implementation
# Extract decision rules for simple implementation
def export_simple_rules():
    """Export simple BMI calculation rules"""
    # Calculate BMI thresholds from dataset
    df['BMI'] = df['Weight'] / ((df['Height'] / 100) ** 2)
    
    rules = {
        'thresholds': {
            0: [0, 16],      # Extremely Weak
            1: [16, 18.5],   # Weak
            2: [18.5, 25],   # Normal
            3: [25, 30],     # Overweight
            4: [30, 35],     # Obesity
            5: [35, 100]     # Extreme Obesity
        },
        'labels': {
            0: 'Rất Gầy',
            1: 'Gầy',
            2: 'Bình Thường',
            3: 'Thừa Cân',
            4: 'Béo Phì',
            5: 'Béo Phì Nghiêm Trọng'
        },
        'descriptions': {
            0: 'Bạn có cân nặng rất thấp so với chiều cao. Nên tăng cân và tư vấn bác sĩ.',
            1: 'Bạn đang ở mức cân nặng thấp. Hãy ăn uống đầy đủ dinh dưỡng.',
            2: 'Chỉ số cơ thể của bạn ở mức bình thường. Hãy duy trì lối sống lành mạnh!',
            3: 'Bạn đang thừa cân một chút. Hãy tập luyện đều đặn và ăn uống điều độ.',
            4: 'Bạn đang béo phì. Nên tham khảo chương trình giảm cân phù hợp.',
            5: 'Bạn đang béo phì nghiêm trọng. Hãy tư vấn bác sĩ và bắt đầu chương trình giảm cân ngay.'
        },
        'recommendations': {
            0: ['Tăng lượng calo nạp vào', 'Ăn nhiều bữa trong ngày', 'Tập gym để tăng cơ'],
            1: ['Tăng protein và carb', 'Tập luyện sức bền', 'Uống đủ nước'],
            2: ['Duy trì thói quen tập luyện', 'Ăn uống cân bằng', 'Ngủ đủ giấc'],
            3: ['Giảm calo nạp vào', 'Tăng cardio', 'Kiểm soát đường và tinh bột'],
            4: ['Giảm cân từ từ', 'Tập HIIT', 'Ăn nhiều rau xanh', 'Tư vấn chuyên gia'],
            5: ['Tư vấn bác sĩ ngay', 'Chế độ ăn kiêng nghiêm ngặt', 'Vận động nhẹ nhưng đều đặn']
        }
    }
    
    return rules

rules = export_simple_rules()

# Save rules to JSON for React Native
rules_path = 'data/bmi/bmi_rules.json'
with open(rules_path, 'w', encoding='utf-8') as f:
    json.dump(rules, f, ensure_ascii=False, indent=2)
print(f"Rules saved to {rules_path}")

# Test some predictions
print("\nTest predictions:")
test_cases = [
    {'gender': 'Male', 'height': 175, 'weight': 70},
    {'gender': 'Female', 'height': 160, 'weight': 55},
    {'gender': 'Male', 'height': 180, 'weight': 100},
]

for case in test_cases:
    gender_encoded = 1 if case['gender'] == 'Male' else 0
    prediction = clf.predict([[gender_encoded, case['height'], case['weight']]])[0]
    bmi = case['weight'] / ((case['height'] / 100) ** 2)
    print(f"\n{case['gender']}, {case['height']}cm, {case['weight']}kg")
    print(f"  BMI: {bmi:.2f}")
    print(f"  Prediction: {prediction} - {rules['labels'][prediction]}")
    print(f"  {rules['descriptions'][prediction]}")

print("\n✅ Training complete!")
