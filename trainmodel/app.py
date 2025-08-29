from flask_cors import CORS
from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("symptom_model.pkl")

@app.route("/predict", methods=["POST"])
def predict_doctor():
    data = request.get_json()
    symptoms = data.get("symptoms", "")
    
    if not symptoms:
        return jsonify({"error": "No symptoms provided"}), 400

    prediction = model.predict([symptoms])[0]
    return jsonify({"recommended_doctor": prediction})

if __name__ == "__main__":
    app.run(debug=True)