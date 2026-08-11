# Repository instructions

These instructions apply to the entire repository.

## Safety and source control

- Preserve all existing local changes. Never reset, replace, delete, or reformat unrelated work.
- Inspect `git status` before and after making changes.
- Do not commit, push, merge, rebase, create a pull request, or deploy unless the user explicitly requests that exact action.
- Treat pushes to `main` as potentially triggering a Vercel production deployment.
- Do not modify the live Google Apps Script deployment as part of an ordinary code change.

## Secrets and external services

- Never read out, print, copy into logs, or disclose values from `.env` files.
- Never edit an existing `.env` file without explicit user approval.
- Use `.env.example` files to document variable names and safe placeholders only.
- Remember that `VITE_*` variables are embedded in the public browser bundle and cannot hold secrets.
- Do not submit the contact or audit-guide forms during testing unless the target endpoint is confirmed to be a safe test deployment. A submission may write personal data to Google Sheets and send real emails.
- Do not contact Auth0, Google Apps Script, Gmail, Vercel, GitHub, or another external service without authorization when the task can be completed locally.

## Architecture

- `client` is the current React/Vite public website.
- The client uses Auth0 for login and registration.
- The client sends leads directly to Google Apps Script through `VITE_GOOGLE_SCRIPT_URL`.
- `server` is a separate Express/Prisma/JWT implementation retained in the repository. The current client does not use it for authentication or lead capture.
- `google-apps-script/Code.gs` is deployed and versioned separately from the website.
- Before changing authentication or lead handling, confirm which architecture the user wants to keep.

## Local development

- Install locked dependencies from the repository root with `npm ci`.
- Run only the frontend with `npm run dev -w client`.
- Run the complete local stack with `docker compose up -d`, `npm run db:migrate`, and `npm run dev` only after confirming that `DATABASE_URL` targets a disposable local database.
- Do not start Docker services or apply database migrations merely to perform a static review.

## Verification

- Run `npm run lint` for lint checks.
- Run `npm test` for the isolated frontend test suite. Keep external requests mocked.
- Run `npm run build` when build artifacts and Prisma client generation are acceptable for the task.
- For a read-only audit, prefer TypeScript `--noEmit` checks and direct temporary build output outside the repository.
- Report warnings separately from errors.

## Documentation

- Keep `README.md` aligned with the architecture actually used by the frontend.
- Document deployment procedures without assuming access to Vercel, Google Apps Script, Auth0, or the production database.
- Avoid placing operational endpoint URLs, personal test payloads, or credentials in documentation or tracked configuration.
