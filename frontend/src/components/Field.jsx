import React from "react";

function Field({ field, value, error, onChange }) {
  const id = field.backendKey;

  return (
    <div className="field-group">
      <label htmlFor={id}>{field.labelEs}</label>
      {field.inputType === "select" ? (
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(id, event.target.value)}
          aria-invalid={Boolean(error)}
        >
          {field.options.map((option) => (
            <option key={`${id}-${option.value || "empty"}`} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type="number"
          value={value}
          placeholder={field.placeholder || "Ingrese un valor"}
          onChange={(event) => onChange(id, event.target.value)}
          aria-invalid={Boolean(error)}
        />
      )}
      {field.hint ? <small className="field-hint">{field.hint}</small> : null}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}

export default Field;
