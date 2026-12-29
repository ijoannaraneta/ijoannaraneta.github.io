# Idunah Araneta

My personal website, built with React, TypeScript and Vite: [ijoannaraneta.github.io](https://ijoannaraneta.github.io/)

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build to dist/
```

## Structure

- `src/data.ts`: all the words on the site. Edit this to update your intro, projects, skills and links.
- `src/types.ts`: the types for that content.
- `src/pages/`: one component per page. `src/router.tsx` is a small router.
- `src/components/`: reusable components, such as `Button`, `WorkCard`, `TagList` and `CopyButton`.
- `src/components/art/`: the illustration for each project.
- `public/files/`: the CV downloads. Replace the files and keep the names to update the CV.

## Adding a project

Add an item to `work` in `src/data.ts`. Its page is created from the `slug`, and `scripts/copy-routes.mjs` gives it a real address when the site is built.

## Deployment

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. In **Settings → Pages**, the source must be **GitHub Actions**.
