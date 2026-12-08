# ZYT Architecture

## System Boundary

ZYT is a multi-tenant studio operations platform composed of:

- `apps/web`: Next.js frontend and PWA shell
- `apps/api`: Hono REST and WebSocket API service
- `apps/worker`: asynchronous jobs for uploads, scanning, transcoding, email and notifications
- `packages/ui`: design tokens and reusable UI primitives
- `packages/shared`: role, currency, timezone and cross-service types
- `packages/config`: environment and application constants
- `infra`: Terraform and deployment assets
- `e2e`: Playwright journeys

## Runtime

```mermaid
flowchart LR
  U[Users] --> W[Next.js Web]
  W --> A[ZYT API]
  A --> P[(PostgreSQL)]
  A --> R[(Redis)]
  A --> S[(S3-compatible Storage)]
  A --> Q[Worker Queue]
  Q --> WJ[Transcoding / Scan / Email Worker]
  WJ --> S
  WJ --> P
```

## Tenant Isolation

Every tenant-scoped entity will carry a workspace identifier. API authorization is enforced in middleware and again in data-access helpers. Membership and project scopes determine role access. Clients cannot query cross-client data or internal talent fields.

## File Upload Design

The API issues short-lived multipart upload URLs. A manifest records checksum, MIME type and version. Uploads continue independently of browser sessions. Antivirus scanning moves suspicious files to quarantine. Only approved transcoding jobs publish previews.

## Realtime

Socket connections authenticate with rotating JWT sessions. Redis pub/sub broadcasts project conversations and notifications across API instances. Clients reconnect, sync missed events and retain a local unread state.

## Time and Currency

User timezone controls display. Canonical timestamps are UTC. Supported locales begin with English (Canada), with string structure prepared for French. CAD and NGN are display currencies and do not imply payment processing in MVP.

## Dark and Light Theme

The production theme is dark mode by default with red as the accent. A light theme remains available through theme tokens. Text, form controls and status colors must maintain WCAG 2.1 AA contrast.

## Deployment

Development and staging are separated. Production uses ECS Fargate or an equivalent managed container runtime behind HTTPS. PostgreSQL uses PITR; Redis, S3 and CloudFront provide runtime dependencies; GitHub Actions runs quality gates.

## Next Decisions

- Database ORM: Prisma or Drizzle, pending Phase 1 schema review
- Realtime: Socket.IO or native WebSockets, pending load-test assumptions
- Queue: SQS or Redis streams
- Primary file processing: AWS Lambda or ECS worker tasks
