# DevFolio · Samarth Patil

[Live portfolio](https://samarthpatil.com). A Next.js portfolio and blog with project case studies, a shortest-path playground and clearly labeled architecture simulations.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Before opening a pull request, run:

```sh
npm run lint
npm run build
npx tsc --noEmit
```

## Signal Archive design

The homepage, project gallery, blog index, and contact page use a print-inspired layout and three original vector illustrations in `public/signal`. The artwork is conceptual, not a screenshot or project output. Existing article URLs, contact tools, and editor workflows are preserved.

## Content and deployment

- **Project case studies:** Edit `src/lib/featured-projects.ts`. Link directly to source code, credit the team, and add individual contributions and measurements only when you can cite them.
- **Profile, blog and architecture concepts:** `src/data/site-content.json`. Public profile, blog and project index routes render from the checked-in data. Case-study pages and sitemap links are built from the case-study list. The concepts show scripted scenarios, not live systems.
- **CMS:** Configure `ADMIN_PASSCODE` through the environment before using the admin. For local edits, the CMS writes to the local JSON file. With a server-side `GITHUB_TOKEN` in production, it can commit changes to GitHub; the public site reads the deployed copy of the file, so publishing those edits requires a deployment for the updated commit. `GITHUB_REPO_OWNER`, `GITHUB_REPO_NAME` and `GITHUB_BRANCH` override the default repository target. Do not put credentials in git or exercise the CMS against production while testing a preview.
