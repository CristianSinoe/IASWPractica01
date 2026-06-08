import React from "react";

function FormSection({ title, children }) {
  return (
    <details className="form-section" open>
      <summary>{title}</summary>
      <div className="section-content">{children}</div>
    </details>
  );
}

export default FormSection;
