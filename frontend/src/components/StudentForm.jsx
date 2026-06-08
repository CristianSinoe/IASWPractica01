import React, { useMemo, useState } from "react";
import Field from "./Field";
import FormSection from "./FormSection";
import { requestPrediction } from "../services/predictionApi";
import {
  buildPredictionPayload,
  createInitialFormState,
  FIELD_DEFINITIONS,
  FORM_SECTIONS,
  validateForm,
} from "../utils/fieldMappings";

function StudentForm({ onPrediction, onApiError, setLoading, isLoading }) {
  const [formState, setFormState] = useState(createInitialFormState);
  const [errors, setErrors] = useState({});

  const fieldsBySection = useMemo(() => {
    return FORM_SECTIONS.map((section) => ({
      section,
      fields: FIELD_DEFINITIONS.filter((field) => field.section === section),
    }));
  }, []);

  const handleChange = (backendKey, value) => {
    setFormState((prev) => ({ ...prev, [backendKey]: value }));
    setErrors((prev) => ({ ...prev, [backendKey]: "" }));
  };

  const handleReset = () => {
    setFormState(createInitialFormState());
    setErrors({});
    onApiError("");
    onPrediction(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      onApiError("Revise los campos marcados antes de enviar.");
      onPrediction(null);
      return;
    }

    try {
      setLoading(true);
      onApiError("");
      const payload = buildPredictionPayload(formState);
      const prediction = await requestPrediction(payload);
      onPrediction(prediction);
    } catch (apiError) {
      onPrediction(null);
      onApiError(apiError.message || "Ocurrió un error al consultar la API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      {fieldsBySection.map(({ section, fields }) => (
        <FormSection title={section} key={section}>
          <div className="section-grid">
            {fields.map((field) => (
              <Field
                key={field.backendKey}
                field={field}
                value={formState[field.backendKey]}
                error={errors[field.backendKey]}
                onChange={handleChange}
              />
            ))}
          </div>
        </FormSection>
      ))}

      <div className="form-actions">
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Analizando..." : "Analizar estudiante"}
        </button>
        <button type="button" className="secondary" onClick={handleReset} disabled={isLoading}>
          Limpiar formulario
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
