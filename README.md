# learn-temporal-nestjs

A minimal example project showing how to use Temporal with a NestJS application.

This repository contains a NestJS HTTP application and a Temporal worker demonstrating basic workflows and activities using the @temporalio libraries.

## Highlights

- NestJS application (API) in `src/`
- Temporal workflows & activities in `src/temporal/`
- Worker entrypoint: `src/worker.ts`
- Docker compose for running Temporal locally: `docker/temporal-docker-compose.yml`

## Prerequisites

- Node.js (v20+ recommended)
- pnpm (recommended since a `pnpm-lock.yaml` is present) or npm/yarn
- Docker & docker-compose (for running Temporal locally)

## Install

Using pnpm (recommended):

```bash
pnpm install
```

Or with npm:

```bash
npm install
```

## Run the app

Start the NestJS HTTP server (development, with watch):

```bash
pnpm run start:dev
# or
npm run start:dev
```

Start the Temporal worker (development) which loads `src/temporal` workflows & activities:

```bash
pnpm run start:worker:dev
# or
npm run start:worker:dev
```

To run the production worker (from built code):

```bash
pnpm run build
pnpm run start:worker
```

## Run Temporal locally (Docker)

This repo includes a docker compose file for Temporal in `docker/temporal-docker-compose.yml`.

Start Temporal and its dependencies:

```bash
docker compose -f docker/temporal-docker-compose.yml up -d
```

When finished, stop and remove containers:

```bash
docker compose -f docker/temporal-docker-compose.yml down
```

If your worker or app needs a custom Temporal host/port, set the appropriate environment variables or client options when creating the Temporal client in `src/`.

## Project layout

- src/
  - main.ts - NestJS bootstrap
  - app.module.ts - Application module
  - worker.ts - Temporal worker entrypoint
  - temporal/
    - workflows.ts - Workflow definitions
    - activities.ts - Activity implementations
    - temporal.module.ts - Temporal-related Nest module wiring
- docker/temporal-docker-compose.yml - Local Temporal stack
- test/ - E2E tests

## Troubleshooting

- If the worker fails to connect to Temporal, ensure the Temporal service is running and that the client is pointed at the correct address (check `docker/temporal-docker-compose.yml`).
- If TypeScript runtime errors appear when running `start:worker:dev`, run `pnpm run build` and inspect `dist/worker` to ensure compiled output is correct.

## References

- Temporal docs: https://docs.temporal.io/
- Temporal Node SDK: https://github.com/temporalio/sdk-node

---

If you'd like, I can also:

- add a short example curl request that triggers a workflow,
- add a small workflow README under `src/temporal/` explaining the examples in code, or
- add CI steps to run tests and/or a local Temporal service in CI.

## Start example workflow

```
curl http://localhost:3000/start-workflow
```

## Screenshots

- Terminal
  ![Terminal](./docs/assets/terminal.png)
- List workflows
  ![List workflows](./docs/assets/workflows.png)
- Example workflow
  ![Example workflow](./docs/assets/example-workflow.png)
