# ZYT Architecture Decision Records

## ADR-001: Monorepo

- **Status:** Accepted
- **Context:** ZYT needs a web app, API, worker, shared types and infrastructure with one developer workflow.
- **Decision:** Use npm workspaces with `apps/*` and `packages/*`.
- **Consequences:** Shared code is linkable, CI is centralized, and package boundaries remain explicit.

## ADR-002: Next.js Web Frontend

- **Status:** Accepted
- **Context:** ZYT needs a responsive, SEO-capable interactive web application.
- **Decision:** Use Next.js App Router, React and TypeScript.
- **Consequences:** Route and layout conventions follow Next.js and require local docs verification after upgrades.

## ADR-003: Hono API Scaffold

- **Status:** Accepted for Phase 0
- **Context:** A fast, typed Node.js API scaffold is required before identity modules.
- **Decision:** Use Hono for health and root service routes initially.
- **Consequences:** Revisit NestJS or a larger framework if domain complexity warrants it in Phase 1.

## ADR-004: PostgreSQL and S3

- **Status:** Accepted
- **Context:** ZYT needs relational tenancy/data and unreliable-connection file uploads.
- **Decision:** PostgreSQL is the primary database; S3-compatible object storage is the file authority.
- **Consequences:** Signed multipart upload metadata must be transactional and tenant scoped.

## ADR-005: Dark by Default

- **Status:** Accepted
- **Context:** The product brief specifies a red and black brand experience.
- **Decision:** Use black, charcoal and neutral surfaces with red accents; preserve light theme tokens.
- **Consequences:** All future UI states require WCAG contrast review.

## ADR-006: Phase 1 Seed Identity and Authorization

- **Status:** Accepted for Phase 1 foundation
- **Context:** A runnable role-scoped foundation is required before a production identity provider and database are introduced.
- **Decision:** Use typed workspace membership seed data and explicit API authorization helpers in the Hono service. Persisted Prisma/PostgreSQL users, sessions and invitations remain adapter work for the identity provider phase.
- **Consequences:** Permission tests run deterministically; later database and session middleware must preserve membership and project-scoping checks.

## ADR-007: Phase 2 Seed CRM and Project Domain

- **Status:** Accepted for Phase 2 foundation
- **Context:** Client and project workflows need deterministic seed data before Prisma migrations and interactive forms.
- **Decision:** Represent clients, projects, tasks, deliverables and stage history in typed in-memory domain modules. Manager and owner roles manage CRM and pipeline data; clients receive project-safe projections with budget and owner fields removed.
- **Consequences:** Phase 3 database work must preserve the same workspace and project scoping boundaries.

## ADR-008: Resumable Project File Sharing

- **Status:** Accepted for Phase 3 foundation
- **Context:** ZYT must support reliable file exchange across unstable connections while keeping data tenant scoped.
- **Decision:** Use short-lived multipart upload sessions, checksum metadata, scan states, version records and protected share records. S3-compatible storage and an external antivirus/transcoding worker remain adapter boundaries.
- **Consequences:** Production upload progress, retry and proxy generation require object storage credentials and worker infrastructure.
