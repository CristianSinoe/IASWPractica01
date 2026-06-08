import React, { useState } from "react";
import PredictionResult from "./components/PredictionResult";
import StudentForm from "./components/StudentForm";

function App() {
  const [prediction, setPrediction] = useState(null);
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  return (
    <main className="app-container">
      <header className="hero">
        <h1>Sistema de Predicción de Abandono Escolar</h1>
        <p>
          Capture la información del estudiante para estimar su situación académica
          y apoyar la toma de decisiones de seguimiento.
        </p>
      </header>

      <section className="card">
        <h2>Formulario de captura</h2>
        <StudentForm
          onPrediction={setPrediction}
          onApiError={setApiError}
          setLoading={setIsLoading}
          isLoading={isLoading}
        />
      </section>

      <PredictionResult result={prediction} error={apiError} />
    </main>
  );
}

export default App;
