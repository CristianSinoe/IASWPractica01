export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/predict";

export async function requestPrediction(payload) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const responseBody = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      responseBody?.detail ||
      "No se pudo obtener la predicción. Verifique la información e intente de nuevo.";
    throw new Error(message);
  }

  return responseBody;
}
