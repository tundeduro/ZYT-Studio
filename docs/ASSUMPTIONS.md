# ZYT Assumptions

## Planning Assumptions

| ID | Assumption | Reason | Reversible? |
| --- | --- | --- | --- |
| A-001 | Initial production target is a responsive web app, not native mobile apps. | The roadmap defines web first and React Native as post-MVP. | Yes |
| A-002 | Phase 0 uses Hono for the API scaffold. | Hono is lightweight, TypeScript-first and deployable on ECS or serverless runtimes. | Yes |
| A-003 | AWS is the proposed infrastructure provider. | The roadmap recommends AWS and the team needs staging/production separation. | Yes |
| A-004 | Phase 0 does not implement authentication or database migrations. | Those are Phase 1 and require identity provider decisions. | Yes |
| A-005 | Canada is the default locale; Nigeria is supported through timezone and currency display. | It avoids a locale rewrite and matches the stated markets. | Yes |
| A-006 | Default currencies are CAD and NGN. | They match the primary market and collaborator market. | Yes |
| A-007 | Dark mode is the default application theme. | It is an explicit product requirement. | Yes |
| A-008 | PostgreSQL remains the source of truth for structured data and full-text search MVP. | It matches the roadmap and minimizes infrastructure. | Yes |
| A-009 | The existing Zyt dashboard is treated as seed UI and wireframe, not final business behavior. | It demonstrates layout and navigation without implying implemented workflows. | Yes |
| A-010 | Initial concurrency target is 500 users but no load testing is part of Phase 0. | Load testing belongs to Phase 7. | Yes |
| A-011 | Phase 1 uses deterministic seed users and in-memory invitations. | It proves role boundaries and UI flows before the PostgreSQL provider is implemented. | Yes |
| A-012 | Email/password, magic links, Google sign-in and 2FA remain provider integrations rather than fake authenticated sessions. | External provider setup requires credentials and is a security-sensitive choice. | Yes |
| A-013 | Workspace membership grants role-based access, while project-level scoping becomes mandatory in later project modules. | The MVP role shell is complete before project entities exist. | No |
| A-014 | Phase 2 uses typed seed CRM and project records instead of database migrations. | It provides UI and API acceptance coverage before the persistence provider is selected. | Yes |
| A-015 | Approving a deliverable locks it in the seed workflow. | This matches the roadmap and prevents later edits after approval. | Yes |
| A-016 | Client projections omit budget and owner fields. | Clients must not see internal commercial or talent assignment information. | No |
| A-017 | Multipart upload sessions are resumable but stored in memory for the Phase 3 foundation. | It proves the API contract without introducing an external object store or queue. | Yes |
| A-018 | The maximum direct file size is 5 GB. | It matches the roadmap target and limits accidental API abuse. | Yes |
| A-019 | ZIP files are allowed for campaign asset packages in addition to image, PDF, audio and video MIME types. | ZIP is needed for realistic project delivery packages and can be quarantined/scanned. | Yes |
| A-020 | Production previews require transcoding and antivirus workers. | The UI and metadata contract are complete without pretending workers are running. | No |
