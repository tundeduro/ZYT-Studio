# ZYT Infrastructure

## Phase 0 Decision

AWS ECS Fargate is the proposed production runtime:

- `apps/web` — public Next.js service
- `apps/api` — Hono API service
- `apps/worker` — background job service
- PostgreSQL — RDS in staging and production
- Redis — ElastiCache for realtime/pub-sub and queues
- S3 — project files, exports, avatars, and backups
- CloudFront — secure file and static asset delivery

Separate dev, staging, and production environments are required. Terraform module implementation begins with AWS account setup and is intentionally scaffolded in Phase 0.
