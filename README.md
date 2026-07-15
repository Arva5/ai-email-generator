# AI Email Generator

A full-stack email-writing app built with React, Express, and the Gemini API.

## Run locally

1. Add `GEMINI_API_KEY=your_key` to `backend/.env`.
2. Start the API with `npm start` in `backend`.
3. Start the frontend with `npm start` in `frontend`.

## Deploy on Render

The included `render.yaml` builds the React frontend and serves it from the Express app. Set `GEMINI_API_KEY` as a secret environment variable in Render before deploying.
