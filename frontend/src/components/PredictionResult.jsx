import React from "react";
import { formatProbabilities, translatePrediction } from "../utils/fieldMappings";

const FALLBACK_MESSAGES = {
  Abandono: "El estudiante presenta mayor probabilidad de abandono.",
  Inscrito: "El estudiante presenta mayor probabilidad de continuar inscrito.",
  Graduado: "El estudiante presenta mayor probabilidad de graduarse.",
};

function PredictionResult({ result, error }) {
  if (error) {
    return (
      <section className="result-card" aria-live="polite">
        <h2>Resultado del análisis</h2>
        <p className="api-error">{error}</p>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="result-card" aria-live="polite">
        <h2>Resultado del análisis</h2>
        <p>Complete el formulario y presione "Analizar estudiante" para ver el resultado.</p>
      </section>
    );
  }

  const prediction = result.predictions?.[0]?.prediction;
  const translated = translatePrediction(prediction);
  const probabilities = formatProbabilities(result.predictions?.[0] || {});
  const hasProbabilities = Object.keys(probabilities).length > 0;

  return (
    <section className="result-card" aria-live="polite">
      <h2>Resultado del análisis</h2>
      <p className="main-result">Resultado principal: <strong>{translated}</strong></p>

      {hasProbabilities ? (
        <ul className="probability-list">
          <li>Riesgo de abandono: {probabilities.abandono ?? 0}%</li>
          <li>Probabilidad de continuar inscrito: {probabilities.inscrito ?? 0}%</li>
          <li>Probabilidad de graduarse: {probabilities.graduado ?? 0}%</li>
        </ul>
      ) : (
        <p>{FALLBACK_MESSAGES[translated] || "Se obtuvo una predicción, pero no se recibieron probabilidades."}</p>
      )}
    </section>
  );
}

export default PredictionResult;
