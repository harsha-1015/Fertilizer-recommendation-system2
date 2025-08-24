import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

# Load the dataset
# data = pd.read_csv('FertilizerApp/prediction/Management/Commands/Fertilizer Prediction.csv')
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # Gets Management folder
DATA_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'Fertilizer Prediction.csv')
MODEL_PATH = os.path.join(BASE_DIR, 'fertilizer_linear_model.pkl')
ENCODERS_PATH = os.path.join(BASE_DIR, 'label_encoders.pkl')
SCALER_PATH = os.path.join(BASE_DIR, 'scaler.pkl')
# Encode categorical variables (Soil, Crop)
data=pd.read_csv(DATA_PATH)
label_encoders = {}
categorical_columns = ['Soil Type', 'Crop Type']

for column in categorical_columns:
    le = LabelEncoder()
    data[column] = le.fit_transform(data[column])
    label_encoders[column] = le

# Standardize numerical features
scaler = StandardScaler()
data[['Temparature', 'Humidity ', 'Moisture']] = scaler.fit_transform(data[['Temparature', 'Humidity ', 'Moisture']])

# Add interaction features
data['Temp_Humidity'] = data['Temparature'] * data['Humidity ']
data['Moisture_SoilType'] = data['Moisture'] * data['Soil Type']

# ===============================
# Regression setup: Predict N, P, K instead of Fertilizer Name
# ===============================
X = data[['Temparature', 'Humidity ', 'Moisture', 'Soil Type', 'Crop Type', 'Temp_Humidity', 'Moisture_SoilType']]
y = data[['Nitrogen', 'Phosphorous', 'Potassium']]   # <-- assumes these columns exist

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train Linear Regression
lin_reg = LinearRegression()
lin_reg.fit(X_train, y_train)

# Predictions
y_pred = lin_reg.predict(X_test)

# Evaluate performance
mse = mean_squared_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print(f"Linear Regression MSE: {mse:.2f}")
print(f"Linear Regression R²: {r2:.2f}")

# Save the model and encoders
try:
    joblib.dump(lin_reg, MODEL_PATH)
    joblib.dump(label_encoders, ENCODERS_PATH)
    joblib.dump(scaler, SCALER_PATH)
    print("✅ Linear Regression model and associated files saved successfully.")
except Exception as e:
    print(f"❌ Error saving files: {str(e)}")

# ===============================
# Function to process input and predict N, P, K
# ===============================

    