# Easy Technologies Limited website

The company website at https://easytechlimited.com, built with React, TypeScript, Vite and Tailwind CSS.

## Work on it

```sh
npm install
npm run dev      # local site at http://localhost:5173
npm test         # page and link checks
npm run build    # production build in dist/
```

## Where things live

- `src/content/company.ts`: company name, email, phone and location, used on every page.
- `src/content/services.ts`: all service text, in one place.
- `src/routes.tsx`: every page with its own title and description for Google.
- `scripts/prerender.mjs`: writes a real HTML file per page at build time, plus `404.html` and `sitemap.xml`.

## Deploying

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
