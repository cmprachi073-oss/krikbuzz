# KrikBuzz

KrikBuzz is a live cricket score website with ball-by-ball commentary,
upcoming matches and a prediction game.

## Features
- Live match score with ball-by-ball commentary
- Upcoming matches list
- Prediction game: guess the next ball (0, 1, 4 or 6)
- Login with email, remembered using localStorage

## Tech Stack
- Frontend: React
- Backend: Node.js with Express
- Deployment: Render

## How It Works
The backend runs a match simulation. Every few seconds it generates
the next ball, updates the score and creates commentary. When the
innings ends, a new match starts automatically. This keeps a live
match running at all times, without depending on a paid cricket API.

## API Endpoints
- GET /api/match/live - current live match and score
- GET /api/matches/upcoming - list of upcoming matches
- POST /api/predict - save a user prediction

## Run Locally
Backend:
cd backend
npm install
npm start

Frontend:
cd frontend
npm install
npm start
