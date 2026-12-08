# ZYT

ZYT is a creative studio operations platform for projects, clients, files, chat, talent, timelines and delivery.

## Repository Structure

- `apps/web` — Next.js frontend
- `apps/api` — Hono API scaffold
- `apps/worker` — background job scaffold
- `packages/ui` — red and black design tokens
- `packages/shared` — workspace roles, currencies and timezones
- `packages/config` — application constants
- `infra` — infrastructure planning and deployment assets
- `docs` — architecture, assumptions, decisions and wireframes
- `e2e` — Playwright tests (added in later phases)

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Start the API scaffold separately:

```bash
npm run api:dev
```

The API health endpoint is `http://localhost:3001/health`.

## Validation

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Docker

```bash
docker compose up --build
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Assumptions](docs/ASSUMPTIONS.md)
- [Architecture Decisions](docs/DECISIONS.md)
- [Wireframes](docs/WIREFRAMES.md)

## Phase 0 Status

Phase 0 provides repository structure, CI quality gates, design tokens, service/container scaffolds, architecture documentation and wireframe specifications. Authentication and database implementation begin in Phase 1.

## Phase 1 Status

Phase 1 provides login, signup, profile, invite, audit, workspace role seed data, tenant membership checks, role-dashboard paths and permission tests. Production authentication, PostgreSQL persistence and external providers begin after the Phase 1 review.

## Phase 2 Status

Phase 2 provides typed client, project, stage, task and deliverable foundations; CRM and Kanban screens; a client portal projection; stage history; and approval locking. Phase 3 begins file sharing and resumable upload infrastructure.

## Phase 3 Status

Phase 3 provides typed file, version, share, upload-session and comment models; tenant-scoped file routes; resumable progress behavior; MIME and size validation; protected share links; and a project files interface. Production S3 multipart transfer, antivirus scanning and transcoding remain integration work.
