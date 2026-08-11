# LEANOVEX Consulting

Multilingual consulting website for LEANOVEX, with a React marketing frontend, Auth0 authentication screens, lead capture through Google Apps Script, and a separate Express/PostgreSQL backend retained in the repository.

## Current architecture

### Public website (`client`)

- React 18, TypeScript, Vite, and Tailwind CSS
- English, French, and German routes with React Router
- Marketing pages, portfolio, testimonials, contact form, and supplier audit guide
- Auth0 for the login and registration screens
- Google Apps Script for the contact and guide-request forms

The public forms currently submit directly to the URL configured in `VITE_GOOGLE_SCRIPT_URL`. They do not call the Express lead routes.

### API (`server`)

- Express and TypeScript
- PostgreSQL through Prisma
- JWT access tokens and rotating refresh tokens
- User, authentication, and lead routes
- Gmail delivery through Nodemailer

This API remains functional code, but the current frontend uses Auth0 for authentication and Google Apps Script for lead capture. Confirm the intended long-term architecture before extending either implementation.

### Google Apps Script (`google-apps-script`)

`google-apps-script/Code.gs` contains the separately deployed Web App used by the public forms. It writes leads to a Google Sheet and sends acknowledgement and notification emails.

Updating this file in Git does not update the deployed script. Google Apps Script must be versioned and deployed separately.

The German supplier-audit PDF and sitemap can be regenerated from the repository root:

```bash
python3 scripts/generate_german_guide.py
node scripts/generate_sitemap.mjs
```

## Prerequisites

- Node.js 20.19 or newer
- npm
- Docker, when running the PostgreSQL backend locally
- Local environment files based on the tracked `.env.example` files

## Installation

From the repository root:

```bash
npm ci
```

Use `npm install` instead when intentionally changing dependencies or updating `package-lock.json`.

Create local environment files only if they do not already exist:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Never commit `.env` files. Values prefixed with `VITE_` are embedded in the browser bundle and must not be treated as secrets.

## Running the public website

To run only the React site:

```bash
npm run dev -w client
```

The site is available at <http://localhost:5173>.

The login and registration screens require valid Auth0 settings. Form submissions use the configured Google Apps Script endpoint and can create real lead records and send emails, so avoid submitting test data against a production endpoint.

## Running the full stack locally

Start PostgreSQL:

```bash
docker compose up -d
```

Before applying migrations, confirm that `DATABASE_URL` points to a disposable local development database. Then run:

```bash
npm run db:migrate
npm run dev
```

Local services:

- API: <http://localhost:4000>
- API health check: <http://localhost:4000/api/health>
- Website: <http://localhost:5173>

The Vite configuration does not currently proxy `/api` to the backend. The public frontend also does not currently depend on the Express API.

## Project structure

```text
consulting-saas/
├── client/               React/Vite public website
│   ├── public/           Static images, sitemap, robots.txt, and PDF guides
│   └── src/              Pages, components, translations, Auth0, and lead client
├── server/               Express/Prisma API
│   ├── prisma/           PostgreSQL schema and migrations
│   └── src/              Routes, controllers, services, and middleware
├── google-apps-script/   Separately deployed lead-capture Web App
├── docker-compose.yml    Local PostgreSQL 16 service
└── AGENTS.md             Repository working and safety instructions
```

## Quality checks

```bash
npm run lint
npm test
npm run build
```

The frontend tests run with Vitest, Testing Library, and jsdom. TypeScript validation is included in the builds. The server build also runs `prisma generate`.

## Database commands

| Command | Purpose |
| --- | --- |
| `npm run db:migrate` | Apply or create migrations in development with `prisma migrate dev` |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:deploy -w server` | Apply existing migrations in production or CI |

Do not run migration commands until the target database has been verified.

## Deployment

### Frontend

`client/vercel.json` configures a Vercel static deployment:

- install command: `npm install`
- build command: `npm run build`
- output directory: `dist`
- SPA rewrites to `index.html`

The Vercel project should use `client` as its root directory. The repository does not record which branch or domain is connected, so treat pushes to the production branch—especially `main`—as potentially deployable.

### Google Apps Script

Deploy `google-apps-script/Code.gs` manually from the Google Sheet's Apps Script project. Editing the repository alone has no effect on the live Web App.

### Express API

No production hosting or continuous-deployment configuration for the Express server is currently stored in this repository.

## Security notes

- Never commit or print `.env` values, credentials, tokens, or private keys.
- Auth0 SPA identifiers and all `VITE_*` values are visible to browser users.
- Do not submit forms during routine local checks if they point to the production Apps Script deployment.
- Do not run Prisma migrations against an unverified database.
- Do not commit or push without checking whether the target branch triggers Vercel.
- Local `.claude/settings.local.json` is ignored and may contain machine-specific command history; keep it local.
