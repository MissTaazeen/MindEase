# MindEase

MindEase is a mental health support application with a React + Vite frontend and a FastAPI backend. The backend analyzes user text with an emotion classification model, detects risk-related language, and returns supportive responses plus coping suggestions.

## Project Structure

- `backend/` - FastAPI server, ML model pipeline, MongoDB storage
- `frontend/` - React application built with Vite

## Features

- Emotion classification using `transformers`
- Response generation for emotional support
- Risk keyword detection for potential self-harm language
- Coping suggestion recommendations
- MongoDB session logging (optional)

## Prerequisites

- Node.js 18+ / npm 10+ or compatible
- Python 3.11+ recommended
- MongoDB running locally or reachable via a connection string

## Backend Setup

1. Create and activate a Python virtual environment:

   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```

2. Install backend dependencies:

   ```bash
   pip install -r backend/requirements.txt
   ```

3. Set environment variables (optional):

   - `MONGO_URL`: MongoDB connection string

4. Run the backend service:

   ```bash
   uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
   ```

## Frontend Setup

1. Change to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Build for production:

   ```bash
   npm run build
   ```

## Running the App

- Start the backend first on `http://localhost:8000`
- Start the frontend, then open the local Vite URL shown in the terminal

## API Endpoint

- `POST /analyze`

Request body:

```json
{
  "message": "I am feeling really anxious",
  "session_id": "some-session-id"
}
```

Response body:

```json
{
  "emotion": "anxiety",
  "confidence": 0.98,
  "risk": false,
  "response": "It sounds like you're feeling really overwhelmed right now. I'm here to listen.",
  "suggestions": ["4-7-8 Breathing", "5-4-3-2-1 Grounding"]
}
```

## Notes

- The backend uses the `j-hartmann/emotion-english-distilroberta-base` model from Hugging Face.
- CORS is enabled for all origins in development; adjust this for production.
- If MongoDB is unavailable, the API still responds but session storage is skipped.

## License

This project does not include a license file. Add one if you wish to share or distribute the code.
