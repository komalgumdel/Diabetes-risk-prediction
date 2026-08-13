import joblib
import pandas as pd

# Load trained model
model_data = joblib.load("models/diabetes_model.pkl")

model = model_data["model"]
features = model_data["features"]


def predict_diabetes_risk(glucose, blood_pressure, bmi, age, insulin):

    patient = pd.DataFrame([{
        "Glucose": glucose,
        "BloodPressure": blood_pressure,
        "BMI": bmi,
        "Age": age,
        "Insulin": insulin
    }])

    probability = model.predict_proba(patient)[0][1]
    risk_percentage = probability * 100

    if risk_percentage >= 70:
        risk_level = "High Risk"
    elif risk_percentage >= 40:
        risk_level = "Moderate Risk"
    else:
        risk_level = "Low Risk"

    return {
        "risk_percentage": float(round(risk_percentage, 2)),
        "risk_level": risk_level
    }
if __name__ == "__main__":
    result = predict_diabetes_risk(
        glucose=150,
        blood_pressure=80,
        bmi=32,
        age=45,
        insulin=120
    )

    print(result)