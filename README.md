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

On Vercel, set the project's root directory to `frontend`. `vercel.json` sends
every address to the app so that pages like `/resume` load directly.
