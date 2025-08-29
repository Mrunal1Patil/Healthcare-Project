import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';

function Triage() {
  const [symptoms, setSymptoms] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:5000/predict', {
        symptoms: symptoms,
      });
  
      const predictedDoctor = response.data.recommended_doctor;
      setRecommendation(`You should consult a ${predictedDoctor}.`);
  
      // Redirect to doctor list
      localStorage.setItem("specialty", predictedDoctor);
      navigate("/doctors", { state: { specialty: predictedDoctor } });
    } catch (error) {
      console.error("Prediction failed:", error);
      setRecommendation("❌ Unable to get recommendation. Please try again.");
    }
  };
  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2 className="text-center mb-4">🤖 Smart Symptom Checker</h2>
        <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '500px' }}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Describe your symptoms</label>
            <textarea
              className="form-control"
              rows="4"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Example: I have a persistent cough and slight fever..."
              required
            ></textarea>
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Get Recommendation</button>
          </div>
        </form>
        {recommendation && (
          <div className="alert alert-info mt-4 text-center">
            {recommendation}
          </div>
        )}
      </div>
    </>
  );
}

export default Triage;