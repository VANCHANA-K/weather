# Weather AI System

Weather application built in phased increments, now running as a small full-stack system with:

- vanilla JS frontend
- Node/Express backend
- backend-side weather caching
- request tracing and structured logs
- project-root lint, test, coverage, Docker, and CI pipeline

## Current Status

Completed phases:

- Phase 1: feature layer
- Phase 2: caching
- Phase 3: testing
- Phase 4: frontend UX and error handling
- Phase 5: backend layer
- Phase 6: observability
- Phase 7: CI pipeline
- Phase 7.5: coverage, Docker, env config, deploy scaffold

## Architecture

Current request flow:

```text
Frontend -> Backend -> Cache -> Open-Meteo APIs
```

Backend observability flow:

```text
Request -> traceId -> request logger -> route -> service -> error handler
```

Delivery flow:

```text
Git push -> GitHub Actions -> lint -> test coverage -> build -> Docker build -> deploy scaffold
```

## Main Features

- Single city current weather with 5-day forecast
- Additional weather variables:
  - humidity
  - wind speed
  - precipitation
- Multi-city comparison via comma-separated input
- Friendly loading and error states
- Backend weather cache with 1-hour TTL
- Trace IDs on backend responses and logs
- Jest coverage threshold above 70%
- Dockerized backend with `docker compose`
- Environment config via `.env`

## Project Layout

```text
/Users/viic/Desktop/weather/
├── docs/
└── weather-ai-system/
    ├── .github/workflows/ci.yml
    ├── tests/
    ├── package.json
    ├── jest.config.js
    ├── docker-compose.yml
    ├── .env
    ├── .env.example
    ├── frontend/
    ├── backend/
    ├── components/
    ├── services/
    └── utils/
```

## Quick Start

Install dependencies:

```bash
cd /Users/viic/Desktop/weather/weather-ai-system
npm install
```

The root install covers Jest and lint tooling. Backend runtime dependencies are installed from the backend package when needed locally or inside Docker.

Start the backend:

```bash
cd /Users/viic/Desktop/weather/weather-ai-system
npm start
```

Serve the frontend:

```bash
cd /Users/viic/Desktop/weather/weather-ai-system
python3 -m http.server 8000
```

Open:

```text
http://127.0.0.1:8000/frontend/
```

Run the backend in Docker instead:

```bash
cd /Users/viic/Desktop/weather/weather-ai-system
docker compose up --build
```

## Backend Endpoints

- Health: `GET http://localhost:3001/health`
- Weather: `GET http://localhost:3001/api/weather?city=Bangkok`

## Local Quality Checks

From the project root:

```bash
npm run lint
npm test
npm run test:coverage
npm run build
```

## CI

GitHub Actions workflow:

- [ci.yml](/Users/viic/Desktop/weather/weather-ai-system/.github/workflows/ci.yml)

Pipeline steps:

- install root dependencies
- install backend dependencies
- run lint
- run tests with coverage
- run build check
- build Docker image
- run deploy scaffold on `main` push

## Docs

- Runbook: [docs/runbook.md](/Users/viic/Desktop/weather/docs/runbook.md)
- Master plan: [docs/master-plan.md](/Users/viic/Desktop/weather/docs/master-plan.md)
- Phase 1: [docs/phase-01.md](/Users/viic/Desktop/weather/docs/phase-01.md)
- Phase 2: [docs/phase-02.md](/Users/viic/Desktop/weather/docs/phase-02.md)
- Phase 3: [docs/phase-03.md](/Users/viic/Desktop/weather/docs/phase-03.md)

## Notes

- Uses Open-Meteo Geocoding API and Forecast API
- Uses ES modules throughout
- CI is configured at the `weather-ai-system` root
- Detailed operational steps live in the outer `docs/` runbook
- Backend reads `PORT` and `NODE_ENV` from `.env`
