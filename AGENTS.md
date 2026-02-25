# AGENTS.md

## Cursor Cloud specific instructions

This is a React + Three.js portfolio website (single-page application, no backend). All commands are defined in `package.json` scripts.

### Key commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` (Vite, port 5173) |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Preview build | `npm run preview` |

### Notes

- **Lint has pre-existing errors**: `npm run lint` exits with code 1 due to unused vars and unescaped entities in the existing codebase. These are not regressions.
- **No automated tests**: The project has no test framework or test suite configured.
- **EmailJS contact form**: The contact form uses EmailJS (browser-side SaaS). It works without local credentials but won't actually send emails without valid `VITE_APP_EMAILJS_*` env vars. This is optional and non-blocking for development.
- **3D assets**: Large GLB/GLTF model files live in `public/models/`. These are fetched at runtime by Three.js and may cause initial page load to take a few seconds.
