# Prediccion de Abandono Escolar

Proyecto reorganizado en tres capas:

- `entrenamiento/`: pipeline de machine learning, dataset, modelo y salidas.
- `backend/`: API FastAPI para servir predicciones usando el modelo entrenado.
- `frontend/`: interfaz React + Vite para capturar datos y consultar la API.

## Estructura

```text
.
├── backend/
├── entrenamiento/
├── frontend/
└── docker-compose.yml
```

## Ejecucion con Docker Compose

Levantar backend y frontend:

```bash
docker compose up --build
```

Servicios disponibles:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- Healthcheck API: `http://localhost:8000/health`

Ejecutar entrenamiento manualmente:

```bash
docker compose --profile train run --rm entrenamiento
```

Ese proceso actualiza:

- `entrenamiento/models/best_model.joblib`
- `entrenamiento/outputs/*`

## Ejecucion local sin Docker

### Entrenamiento

```bash
cd entrenamiento
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m src.train
```

Prediccion de ejemplo:

```bash
python -m src.predict --example
```

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export MODEL_PATH=../entrenamiento/models/best_model.joblib
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Si necesitas cambiar la URL de la API en local, usa `VITE_API_URL`.

## Flujo recomendado

1. Entrena o actualiza el modelo en `entrenamiento/`.
2. Levanta `backend/` para exponer `POST /predict`.
3. Usa `frontend/` para capturar datos y visualizar el resultado.
