# Transcription Service (TypeScript)

Minimal TypeScript + Express service that accepts audio URL, mocks transcription, and stores results in MongoDB.

This project uses MongoMemoryServer, so MongoDB installation is not required.
Database runs fully in memory and resets on every restart.


## Quick start
1. Copy `.env.example` to `.env` and edit values.
2. `npm install`
3. `npm run dev` (development) or `npm run build && npm start` (production)
4. Open `http://localhost:3000` for the tiny UI.

Endpoints:
- POST /api/transcription
- POST /api/azure-transcription
- GET /api/transcriptions