# moatazeldebsy.github.io

Personal website of Moataz Eldebsy. React, Vite and Tailwind, hosted on GitHub Pages.

```bash
bun install
bun run dev      # local development
bun run test
bun run build    # output in dist/
```

Pushing to `main` deploys the site (`.github/workflows/deploy.yml`).

New routes must also be added to `scripts/copy-routes.mjs`, so that direct links work on GitHub Pages.
