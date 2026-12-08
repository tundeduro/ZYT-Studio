# ZYT workspace instructions

- Project: ZYT, a multi-tenant creative studio operations platform.
- Monorepo: apps/web, apps/api, apps/worker, packages/ui, packages/shared, packages/config, infra, docs, e2e.
- Package manager: npm workspaces.
- Web stack: Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide React.
- API stack: Hono + Node.js in TypeScript; future database work uses PostgreSQL and Prisma or Drizzle.
- Brand: dark mode by default, with red accents and a clean black/neutral palette.
- Accessibility: semantic HTML, keyboard navigation, visible focus, and WCAG 2.1 AA contrast.
- Internationalization: UTC storage, America/Toronto, America/Vancouver, Africa/Lagos display support, CAD and NGN.
- Security: workspace and project tenant isolation is mandatory in all future modules.
- Documentation: update docs/ASSUMPTIONS.md and docs/DECISIONS.md for every architecture choice.
- Before finishing each phase, run lint, typecheck, tests and a production build.
