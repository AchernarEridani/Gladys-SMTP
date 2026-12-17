# CLAUDE.md

Gladys Assistant external integration (Node 22+, ESM) sending emails over SMTP,
started from the official JavaScript template.

- `index.js`: startup only. `src/handlers.js`: SDK handlers. `src/mailer.js`: SMTP.
- Before pushing: `npm run format:check && npm run lint && npm test`.
- Never log the SMTP password. The container rootfs is read-only.
- Versions belong to the Release workflow; add changes under `## [Unreleased]`.
- Texts are bilingual (en, fr). Tests never leave localhost.
