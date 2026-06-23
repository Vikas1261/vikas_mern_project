# TiruppurApp Fullstack

This repository includes both a React frontend and an Express backend.

## Fullstack run

From the repository root, install dependencies and start both apps:

```bash
npm install
cd project/backend && npm install
cd ../frontend && npm install
cd ../..\nnpm run dev
```

Then open the frontend at:

- `http://localhost:3000`

The backend API runs at:

- `http://localhost:5000`

## Project structure

- `project/backend` — Express backend with MongoDB connection and admin auth routes.
- `project/frontend` — React frontend UI wired to backend endpoints.

## Scripts

### Root

- `npm run dev` — runs both backend and frontend concurrently.
- `npm run start:backend` — starts only the backend.
- `npm run start:frontend` — starts only the frontend.

### Backend

```bash
cd project/backend
npm start
```

### Frontend

```bash
cd project/frontend
npm start
```

## API Endpoints

- `POST /admin/register`
- `POST /admin/login`

## Notes

- Use `Content-Type: application/json` for API requests.
- If port `3000` is busy, React will prompt to use a different port.

## Learn More

This app was initially based on Create React App for the frontend.
