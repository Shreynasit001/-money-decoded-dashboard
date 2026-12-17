# Money Decoded — AI Control Center

A mobile-first static dashboard for the USA personal-finance YouTube production workflow.

## Open the dashboard
https://shreynasit001.github.io/-money-decoded-dashboard/

## Current capability
- Responsive premium dashboard with Overview, Agent roster, Production workflow, Security, Generated Videos and Setup.
- Search/filter for 11 specialist role specifications. These cards are role descriptions, not live AI agents.
- Local release checklist; selections reset on reload.
- Free browser motion-graphics renderer: creates short WebM typography/chart-style clips in Chrome. It is not a diffusion text-to-video model, does not generate narration and does not make photorealistic footage.
- Generated-video library uses browser IndexedDB with preview, download, Select All, Deselect All, Delete Selected and Delete All. Deletion requires confirmation and never deletes a downloaded phone copy.
- A Playwright mobile viewport test has passed for layout, IndexedDB save, Select All and Delete Selected.

## Verified production modules in the private repository
The separate private repository contains:
- Pocket TTS real WAV generation and a 21.8-second narrated MP4 smoke test.
- faster-whisper word-timestamped caption smoke test.
- Research evidence gate and source excerpt collector.
- Chart-aware branded scene renderer, per-scene motion and optional LTX insert mapping.
- Title candidate and thumbnail draft generator.
- LTX-2.5 local CUDA launcher and self-hosted GPU workflow.
- YouTube Studio CSV analytics review tool.

These tools are not launched from this static dashboard. The full production workflow must be run from the private repository's GitHub Actions.

## Important limitations
- The LTX-2.5 worker is not provisioned. It requires a compatible CUDA GPU and licensed model files; it cannot run on the user's Android phone or a standard GitHub-hosted CPU runner.
- The static dashboard has no secure backend. It cannot read private GitHub Actions artifacts or receive finished videos from a cloud worker automatically.
- A secure HTTPS ingestion backend, token stored only as a server-side secret and dashboard polling/download API are still required for automatic cross-device delivery.
- YouTube Analytics is not connected live. The private tool reviews YouTube Studio CSV exports.
- Physical Android Chrome testing on the user's phone remains outstanding. Playwright viewport emulation is not the same as testing a real handset.
- Browser IndexedDB is device-local and may be cleared by browser/OS storage management. Download important files separately.
- No automatic public YouTube publishing. Human review is required.

## Security
This repository is public. Anyone can read its files and commit history. Never commit passwords, API keys, tokens, recovery codes or private personal data. Never put a GitHub token or ingestion secret in dashboard JavaScript. A browser-only dashboard cannot guarantee absolute security.

## Hosting
GitHub Pages is deployed from the main branch root. Changes are published after the Pages deployment workflow succeeds.
