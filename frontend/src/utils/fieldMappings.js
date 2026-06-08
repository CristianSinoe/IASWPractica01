export const API_CLASS_TRANSLATIONS = {
  Dropout: "Abandono",
  Enrolled: "Inscrito",
  Graduate: "Graduado",
};

const yesNoOptions = [
  { value: "", label: "Seleccione una opción" },
  { value: "1", label: "Sí" },
  { value: "0", label: "No" },
];

const buildCodeOptions = (values) => [
  { value: "", label: "Seleccione una opción" },
  ...values.map((value) => ({ value: String(value), label: `Código ${value}` })),
];

export const FIELD_DEFINITIONS = [
  {
    backendKey: "Marital status",
    labelEs: "Estado civil",
    section: "Información personal",
    inputType: "select",
    options: buildCodeOptions([1, 2, 3, 4, 5, 6]),
    required: true,
  },
  {
    backendKey: "Application mode",
    labelEs: "Modalidad de ingreso",
    section: "Información académica",
    inputType: "select",
    options: buildCodeOptions([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]),
    required: true,
  },
  {
    backendKey: "Application order",
    labelEs: "Orden de postulación",
    section: "Información académica",
    inputType: "select",
    options: buildCodeOptions([0, 1, 2, 3, 4, 5, 6, 9]),
    required: true,
  },
  {
    backendKey: "Course",
    labelEs: "Curso",
    section: "Información académica",
    inputType: "select",
    options: buildCodeOptions([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]),
    required: true,
  },
  {
    backendKey: "Daytime/evening attendance",
    labelEs: "Turno",
    section: "Información académica",
    inputType: "select",
    options: buildCodeOptions([0, 1]),
    hint: "Valor codificado del turno.",
    required: true,
  },
  {
    backendKey: "Previous qualification",
    labelEs: "Calificación previa",
    section: "Información académica",
    inputType: "select",
    options: buildCodeOptions([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]),
    required: true,
  },
  {
    backendKey: "Nacionality",
    labelEs: "Nacionalidad",
    section: "Información personal",
    inputType: "number",
    placeholder: "Ejemplo: 1",
    hint: "Ingrese el valor codificado de nacionalidad.",
    required: true,
  },
  {
    backendKey: "Mother's qualification",
    labelEs: "Escolaridad de la madre",
    section: "Información familiar",
    inputType: "number",
    placeholder: "Ejemplo: 22",
    hint: "Ingrese el valor codificado.",
    required: true,
  },
  {
    backendKey: "Father's qualification",
    labelEs: "Escolaridad del padre",
    section: "Información familiar",
    inputType: "number",
    placeholder: "Ejemplo: 27",
    hint: "Ingrese el valor codificado.",
    required: true,
  },
  {
    backendKey: "Mother's occupation",
    labelEs: "Ocupación de la madre",
    section: "Información familiar",
    inputType: "number",
    placeholder: "Ejemplo: 12",
    hint: "Ingrese el valor codificado.",
    required: true,
  },
  {
    backendKey: "Father's occupation",
    labelEs: "Ocupación del padre",
    section: "Información familiar",
    inputType: "number",
    placeholder: "Ejemplo: 12",
    hint: "Ingrese el valor codificado.",
    required: true,
  },
  {
    backendKey: "Displaced",
    labelEs: "Desplazado",
    section: "Información personal",
    inputType: "select",
    options: yesNoOptions,
    required: true,
  },
  {
    backendKey: "Educational special needs",
    labelEs: "Necesidades educativas especiales",
    section: "Información académica",
    inputType: "select",
    options: yesNoOptions,
    required: true,
  },
  {
    backendKey: "Debtor",
    labelEs: "Deudor",
    section: "Información económica",
    inputType: "select",
    options: yesNoOptions,
    required: true,
  },
  {
    backendKey: "Tuition fees up to date",
    labelEs: "Colegiatura al corriente",
    section: "Información económica",
    inputType: "select",
    options: yesNoOptions,
    required: true,
  },
  {
    backendKey: "Gender",
    labelEs: "Género",
    section: "Información personal",
    inputType: "select",
    options: buildCodeOptions([0, 1]),
    hint: "Valor codificado.",
    required: true,
  },
  {
    backendKey: "Scholarship holder",
    labelEs: "Becario",
    section: "Información económica",
    inputType: "select",
    options: yesNoOptions,
    required: true,
  },
  {
    backendKey: "Age at enrollment",
    labelEs: "Edad al ingresar",
    section: "Información personal",
    inputType: "number",
    placeholder: "Ejemplo: 18",
    required: true,
  },
  {
    backendKey: "International",
    labelEs: "Internacional",
    section: "Información personal",
    inputType: "select",
    options: yesNoOptions,
    required: true,
  },
  {
    backendKey: "Curricular units 1st sem (credited)",
    labelEs: "Materias acreditadas 1er semestre",
    section: "Rendimiento del primer semestre",
    inputType: "number",
    placeholder: "Ejemplo: 0",
    required: true,
  },
  {
    backendKey: "Curricular units 1st sem (enrolled)",
    labelEs: "Materias inscritas 1er semestre",
    section: "Rendimiento del primer semestre",
    inputType: "number",
    placeholder: "Ejemplo: 5",
    required: true,
  },
  {
    backendKey: "Curricular units 1st sem (evaluations)",
    labelEs: "Evaluaciones 1er semestre",
    section: "Rendimiento del primer semestre",
    inputType: "number",
    placeholder: "Ejemplo: 5",
    required: true,
  },
  {
    backendKey: "Curricular units 1st sem (approved)",
    labelEs: "Materias aprobadas 1er semestre",
    section: "Rendimiento del primer semestre",
    inputType: "number",
    placeholder: "Ejemplo: 5",
    required: true,
  },
  {
    backendKey: "Curricular units 1st sem (grade)",
    labelEs: "Promedio 1er semestre",
    section: "Rendimiento del primer semestre",
    inputType: "number",
    placeholder: "Ejemplo: 14.0",
    required: true,
  },
  {
    backendKey: "Curricular units 1st sem (without evaluations)",
    labelEs: "Materias sin evaluación 1er semestre",
    section: "Rendimiento del primer semestre",
    inputType: "select",
    options: buildCodeOptions([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12]),
    required: true,
  },
  {
    backendKey: "Curricular units 2nd sem (credited)",
    labelEs: "Materias acreditadas 2do semestre",
    section: "Rendimiento del segundo semestre",
    inputType: "select",
    options: buildCodeOptions([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19]),
    required: true,
  },
  {
    backendKey: "Curricular units 2nd sem (enrolled)",
    labelEs: "Materias inscritas 2do semestre",
    section: "Rendimiento del segundo semestre",
    inputType: "number",
    placeholder: "Ejemplo: 5",
    required: true,
  },
  {
    backendKey: "Curricular units 2nd sem (evaluations)",
    labelEs: "Evaluaciones 2do semestre",
    section: "Rendimiento del segundo semestre",
    inputType: "number",
    placeholder: "Ejemplo: 6",
    required: true,
  },
  {
    backendKey: "Curricular units 2nd sem (approved)",
    labelEs: "Materias aprobadas 2do semestre",
    section: "Rendimiento del segundo semestre",
    inputType: "select",
    options: buildCodeOptions([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20]),
    required: true,
  },
  {
    backendKey: "Curricular units 2nd sem (grade)",
    labelEs: "Promedio 2do semestre",
    section: "Rendimiento del segundo semestre",
    inputType: "number",
    placeholder: "Ejemplo: 15.4",
    required: true,
  },
  {
    backendKey: "Curricular units 2nd sem (without evaluations)",
    labelEs: "Materias sin evaluación 2do semestre",
    section: "Rendimiento del segundo semestre",
    inputType: "select",
    options: buildCodeOptions([0, 1, 2, 3, 4, 5, 6, 7, 8, 12]),
    required: true,
  },
  {
    backendKey: "Unemployment rate",
    labelEs: "Tasa de desempleo",
    section: "Indicadores macroeconómicos",
    inputType: "select",
    options: buildCodeOptions([7.6, 8.9, 9.4, 10.8, 11.1, 12.4, 12.7, 13.9, 15.5, 16.2]),
    required: true,
  },
  {
    backendKey: "Inflation rate",
    labelEs: "Tasa de inflación",
    section: "Indicadores macroeconómicos",
    inputType: "select",
    options: buildCodeOptions([-0.8, -0.3, 0.3, 0.5, 0.6, 1.4, 2.6, 2.8, 3.7]),
    required: true,
  },
  {
    backendKey: "GDP",
    labelEs: "PIB",
    section: "Indicadores macroeconómicos",
    inputType: "select",
    options: buildCodeOptions([-4.06, -3.12, -1.7, -0.92, 0.32, 0.79, 1.74, 1.79, 2.02, 3.51]),
    required: true,
  },
];

export const FORM_SECTIONS = [
  "Información personal",
  "Información académica",
  "Información familiar",
  "Información económica",
  "Rendimiento del primer semestre",
  "Rendimiento del segundo semestre",
  "Indicadores macroeconómicos",
];

export const createInitialFormState = () =>
  FIELD_DEFINITIONS.reduce((acc, field) => {
    acc[field.backendKey] = "";
    return acc;
  }, {});

export const validateForm = (formState) => {
  const errors = {};

  for (const field of FIELD_DEFINITIONS) {
    const value = formState[field.backendKey];
    const isEmpty = value === "" || value === null || value === undefined;

    if (field.required && isEmpty) {
      errors[field.backendKey] = "Este campo es obligatorio.";
      continue;
    }

    if (!isEmpty && Number.isNaN(Number(value))) {
      errors[field.backendKey] = "Ingrese un número válido.";
    }
  }

  return errors;
};

export const buildPredictionPayload = (formState) => {
  const record = FIELD_DEFINITIONS.reduce((acc, field) => {
    acc[field.backendKey] = Number(formState[field.backendKey]);
    return acc;
  }, {});

  return { records: [record] };
};

export const translatePrediction = (prediction) =>
  API_CLASS_TRANSLATIONS[prediction] || "Resultado no disponible";

export const formatProbabilities = (predictionItem) => {
  const probabilities = {
    abandono: predictionItem.proba_Dropout,
    inscrito: predictionItem.proba_Enrolled,
    graduado: predictionItem.proba_Graduate,
  };

  return Object.entries(probabilities)
    .filter(([, value]) => typeof value === "number")
    .reduce((acc, [key, value]) => {
      acc[key] = Math.round(value * 10000) / 100;
      return acc;
    }, {});
};
