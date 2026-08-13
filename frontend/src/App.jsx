import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    glucose: "",
    blood_pressure: "",
    bmi: "",
    age: "",
    insulin: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const predictRisk = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          glucose: Number(formData.glucose),
          blood_pressure: Number(formData.blood_pressure),
          bmi: Number(formData.bmi),
          age: Number(formData.age),
          insulin: Number(formData.insulin),
        }),
      });

      if (!response.ok) {
        throw new Error("Prediction failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        "Unable to connect to the prediction server. Please make sure FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      glucose: "",
      blood_pressure: "",
      bmi: "",
      age: "",
      insulin: "",
    });

    setResult(null);
    setError("");
  };

  const getRiskClass = () => {
    if (!result) return "";

    if (result.risk_level === "High Risk") return "high";
    if (result.risk_level === "Moderate Risk") return "moderate";

    return "low";
  };

  const getRecommendations = () => {
    if (!result) return [];

    if (result.risk_level === "High Risk") {
      return [
        "Consider discussing your result with a healthcare professional.",
        "Maintain regular physical activity as appropriate for you.",
        "Follow a balanced diet and monitor sugar intake.",
        "Consider regular blood glucose monitoring.",
      ];
    }

    if (result.risk_level === "Moderate Risk") {
      return [
        "Maintain regular physical activity.",
        "Choose a balanced diet with appropriate portions.",
        "Limit excessive sugar and refined carbohydrates.",
        "Consider routine health check-ups.",
      ];
    }

    return [
      "Continue maintaining a balanced lifestyle.",
      "Stay physically active regularly.",
      "Choose nutritious foods and balanced portions.",
      "Continue routine health check-ups.",
    ];
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">✚</div>
          <div>
            <h2>DiabetesCare AI</h2>
            <span>Risk Assessment</span>
          </div>
        </div>

        <div className="header-badge">
          AI-Powered Assessment
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">EARLY RISK AWARENESS</span>

            <h1>
              Understand your
              <span> diabetes risk</span>
            </h1>

            <p>
              Enter a few health measurements to receive an AI-based diabetes
              risk estimate powered by our machine learning model.
            </p>
          </div>
        </section>

        <section className="assessment-card">
          <div className="card-header">
            <div>
              <h2>Health Assessment</h2>
              <p>
                Please enter the following five measurements.
              </p>
            </div>

            <div className="step-indicator">
              5 inputs
            </div>
          </div>

          <form onSubmit={predictRisk}>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="glucose">
                  Glucose
                  <span>mg/dL</span>
                </label>

                <input
                  id="glucose"
                  type="number"
                  name="glucose"
                  value={formData.glucose}
                  onChange={handleChange}
                  placeholder="e.g. 120"
                  min="0"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="blood_pressure">
                  Blood Pressure
                  <span>mmHg</span>
                </label>

                <input
                  id="blood_pressure"
                  type="number"
                  name="blood_pressure"
                  value={formData.blood_pressure}
                  onChange={handleChange}
                  placeholder="e.g. 80"
                  min="0"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="bmi">
                  BMI
                  <span>kg/m²</span>
                </label>

                <input
                  id="bmi"
                  type="number"
                  step="0.1"
                  name="bmi"
                  value={formData.bmi}
                  onChange={handleChange}
                  placeholder="e.g. 25.5"
                  min="0"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="age">
                  Age
                  <span>years</span>
                </label>

                <input
                  id="age"
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="e.g. 35"
                  min="1"
                  required
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="insulin">
                  Insulin
                  <span>μU/mL</span>
                </label>

                <input
                  id="insulin"
                  type="number"
                  name="insulin"
                  value={formData.insulin}
                  onChange={handleChange}
                  placeholder="e.g. 100"
                  min="0"
                  required
                />
              </div>
            </div>

            <button
              className="predict-button"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Analyzing...
                </>
              ) : (
                <>
                  Calculate Risk
                  <span>→</span>
                </>
              )}
            </button>
          </form>
        </section>

        {error && (
          <div className="error-box">
            <strong>Connection Error</strong>
            <p>{error}</p>
          </div>
        )}

        {result && (
          <section className={`result-card ${getRiskClass()}`}>
            <div className="result-heading">
              <div>
                <span className="eyebrow">ASSESSMENT RESULT</span>
                <h2>Your AI Risk Estimate</h2>
              </div>

              <div className="result-status">
                {result.risk_level}
              </div>
            </div>

            <div className="score-area">
              <div
                className="score-circle"
                style={{
                  "--score": `${result.risk_percentage}%`,
                }}
              >
                <div className="score-inner">
                 <strong>{Number(result.risk_percentage).toFixed(2)}%</strong>
                  <span>Risk Score</span>
                </div>
              </div>

              <div className="result-message">
                <h3>{result.risk_level}</h3>

                <p>
                  This score is an AI-generated estimate based on the health
                  measurements you provided.
                </p>
              </div>
            </div>

            <div className="recommendations">
              <h3>Suggested Next Steps</h3>

              <div className="recommendation-grid">
                {getRecommendations().map((recommendation, index) => (
                  <div className="recommendation" key={index}>
                    <span>✓</span>
                    <p>{recommendation}</p>
                  </div>
                ))}
              </div>
            </div>

            <button className="reset-button" onClick={resetForm}>
              ← Start New Assessment
            </button>

            <div className="disclaimer">
              <strong>Important:</strong> This tool provides an AI-based risk
              estimate for informational purposes only. It is not a medical
              diagnosis and should not replace professional medical advice.
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>
          DiabetesCare AI · Machine Learning Risk Assessment
        </p>
      </footer>
    </div>
  );
}

export default App;