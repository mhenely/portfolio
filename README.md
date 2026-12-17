# Matt Henely: portfolio

Source for my portfolio site. I'm a D.C.-licensed attorney and a software
engineer working in AI governance.

Built with React, TypeScript and Vite, with CSS Modules for styling and Vitest
for tests.

## Run it

```sh
cd frontend
npm install
npm run dev
```

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm test`          | Runs the tests                    |
| `npm run lint`      | Checks the code with ESLint       |
| `npm run build`     | Type-checks and builds to `dist/` |

## Where things are

- `frontend/src/data/profile.ts`: projects, case studies, skills and resume
- `frontend/src/styles/theme.css`: colors, type and spacing
- `frontend/src/pages`: each page and its copy
- `frontend/src/components`: pieces shared between pages

## Deploy

Cloudflare Pages builds and publishes the site on every push to `main`. In the
Cloudflare build settings, the root directory is `frontend` and the build
command is `npm run build`. `frontend/wrangler.jsonc` sets the output folder.
The domains are set in the Cloudflare dashboard.

Cloudflare installs packages with npm 10, which needs entries in the lock file
that npm 11 leaves out. After changing packages, update it with
`npx npm@10.9.9 install --package-lock-only`.

Search engines are told not to index the site for now. To allow it, delete
`frontend/public/_headers`.
