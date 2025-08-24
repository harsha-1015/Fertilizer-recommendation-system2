import os
import json
import random
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import joblib
from sklearn.preprocessing import StandardScaler

# Paths for model and encoders
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model_path = os.path.join(BASE_DIR, 'prediction', 'Management', 'fertilizer_linear_model.pkl')
encoders_path = os.path.join(BASE_DIR, 'prediction', 'Management', 'label_encoders.pkl')
scaler = joblib.load(os.path.join(BASE_DIR, 'prediction', 'Management', 'scaler.pkl'))

model = joblib.load(model_path)
label_encoders = joblib.load(encoders_path)
APPLICATION_TECHNIQUES = [
    "Apply the fertilizer uniformly across the field to ensure even crop growth.",
    "Mix the fertilizer well with the soil to prevent nutrient loss.",
    "Apply fertilizer near the root zone for better absorption.",
    "Avoid applying fertilizer during heavy rain to prevent runoff."
]

ENVIRONMENTAL_CONSIDERATIONS = [
    "Avoid using fertilizers near water bodies to prevent contamination.",
    "Use organic fertilizers to reduce chemical pollution in the environment.",
    "Test soil health regularly to prevent overuse of fertilizers.",
    "Choose eco-friendly fertilizers for sustainable farming."
]

IRRIGATION_GUIDELINES = [
    "Water the soil lightly after applying fertilizers to help nutrients penetrate.",
    "Ensure proper irrigation before applying fertilizers to avoid nutrient leaching.",
    "Avoid excessive watering after fertilization to maintain soil structure.",
    "Use drip irrigation for precise and efficient water and nutrient delivery."
]

ADDITIONAL_TIPS = [
    "Store fertilizers in a dry and cool place to maintain quality.",
    "Follow recommended dosages to avoid over-fertilizing the crops.",
    "Combine organic and inorganic fertilizers for balanced nutrient supply.",
    "Monitor crop growth closely to assess the impact of fertilizer application."
]

def generate_random_tips():
    """Generate random tips for fertilizer application."""
    return {
        "application_techniques": random.choice(APPLICATION_TECHNIQUES),
        "environmental_considerations": random.choice(ENVIRONMENTAL_CONSIDERATIONS),
        "irrigation_guidelines": random.choice(IRRIGATION_GUIDELINES),
        "additional_tips": random.choice(ADDITIONAL_TIPS)
    }

@csrf_exempt
def predict_fertilizer(request):
    """Predict fertilizer and generate recommendations dynamically."""
    if request.method == 'POST':
        data=json.loads(request.body)
        print("data=",data)
        try:
            
            # data = json.loads(request.body)
            
            
            # print("data=",data,"\nSoil type=",soil_type,"\ncrop_type=",crop_type,"\ncrop_age=",crop_age,"\nnpk_ratio=",npk_ratio,"\nfertilizer_used=",fertilizer_used,"\ntemperature=",temperature,"\nhumididty=",humidity)
            fertilizer_encoded =p(data)
            print("predicted=",fertilizer_encoded)
            # fertilizer_name = label_encoders['Fertilizer Name'].inverse_transform([fertilizer_encoded])[0]

            tips = generate_random_tips()

            return JsonResponse({
                'fertilizer': fertilizer_encoded,
                'recommendation': tips
            }, status=200)

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'message': 'Invalid request method'}, status=405)


def p(input_data):
    temperature = float(input_data['temperature'])
    humidity = float(input_data['humidity'])
    moisture = float(input_data.get('moisture', 0))  # if moisture not passed, default 0
    soil_type = label_encoders['Soil Type'].transform([input_data['soilType']])[0]
    crop_type = label_encoders['Crop Type'].transform([input_data['cropType']])[0]

    # Scale features using pre-trained scaler
    scaled_features = scaler.transform([[temperature, humidity, moisture]])[0]
    temperature, humidity, moisture = scaled_features

    # Interaction features
    temp_humidity = temperature * humidity
    moisture_soil_type = moisture * soil_type

    feature_vector = [[temperature, humidity, moisture, soil_type, crop_type, temp_humidity, moisture_soil_type]]

    # Predict NPK
    npk_pred = model.predict(feature_vector)[0]

    return {
        'Nitrogen': int(round(npk_pred[0])),
        'Phosphorous': int(round(npk_pred[1])),
        'Potassium': int(round(npk_pred[2]))
    }