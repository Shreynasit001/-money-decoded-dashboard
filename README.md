# Money Decoded — AI Control Center

A mobile-first static dashboard prototype for planning the USA personal-finance YouTube production workflow.

## Open the dashboard
After GitHub Pages is enabled, open: https://shreynasit001.github.io/-money-decoded-dashboard/

## Current capability
- Responsive navigation: Overview, Agent roster, Production workflow, Security and Setup.
- Search/filter for 11 planned specialist roles.
- Local release checklist (selections reset on reload).
- AI-generated output library using browser IndexedDB, with multi-select, preview, download, Select All, Delete Selected and Delete All. The phone Gallery picker has been removed. A generator bridge accepts completed video Blobs from a future backend. Deletion requires confirmation and is never automatic. The page requests persistent browser storage where supported and displays an approximate usage/quota estimate.
- No API calls, telemetry, credential fields, agent execution or publishing access.

## Important limitations
This is a user-interface prototype, not an AI agent backend. LTX-2.5 is the selected video engine. The dashboard now links to the official Hugging Face LTX-2.5 demo, which runs separately on a shared GPU queue. That demo is not connected to this dashboard: the Generate button remains disabled, and generated outputs do not automatically enter this library. The library bridge is prepared to receive completed video output from a future backend. It does not connect directly to LTX-2.5, Pocket TTS, YouTube Studio or analytics, and it cannot yet run generation jobs or upload content. Browser storage is device-local and may be cleared by the browser or operating system; maintain separate backups of important files. A secure backend, verified service integrations, permission boundaries, tests and explicit human approval are still required.

## Security
This repository is public. Anyone can read its files and commit history. Never commit passwords, API keys, tokens, recovery codes or private personal data. No browser-only dashboard can guarantee absolute security.

## Hosting
In repository Settings → Pages, choose **Deploy from a branch**, select **main** and **/(root)**, then Save. Wait for the Pages deployment to finish.

<!-- Pages refresh: Gallery Storage page added. -->


## LTX-2.5 status

The dashboard provides an external link to the official Lightricks Space. Hugging Face documents ZeroGPU quota limits (Free account: 5 minutes/day; unauthenticated: 2 minutes/day), and shared capacity can be unavailable. This is for limited testing, not a guaranteed production schedule. Model access requires accepting the model license. See the [LTX-2.5 model card](https://huggingface.co/Lightricks/LTX-2.5) and [Hugging Face Space API/quota documentation](https://huggingface.co/docs/hub/en/spaces-api-endpoints).
