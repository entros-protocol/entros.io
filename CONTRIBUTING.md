# Contributing to entros.io

This repository contains the Entros website, developer docs, and the maintained browser verifier.
Use the private reporting channels in [SECURITY.md](SECURITY.md) for security reports.

## Proposing a change

Discuss changes to a public API, route, or verification flow before editing.
Target `develop` when you open a pull request.
Describe the change and include its verification evidence.

## Checks

Use the Node.js version in [`.nvmrc`](.nvmrc). Install dependencies with `npm ci`.
Install Poppler for `pdftotext`, then run these checks.

```bash
node scripts/check-paper-sync.mjs
npm run lint -- --max-warnings 0
npm run typecheck
npm test
npm run build
```

Check changed pages on phone and desktop in both themes. Use loopback fixtures for verification flows.
Keep wallet and Pulse providers in the browser verification route group.
Preserve existing links and the published paper assets.
GitHub Actions runs on `develop`. The [Vercel configuration](vercel.json) skips automatic deployments from that branch.

## Licence

By contributing you agree that your contribution is licensed under the same terms as
this repository.
