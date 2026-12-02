# Listicle site (Astro)

Static affiliate listicle site. Each page is a markdown file in `src/content/listicles/`.

## Add a page
1. Copy a `sample-*.md` file, rename it. The filename becomes the URL: `best/<filename>/`.
2. Edit the frontmatter (title, description, products, faq). Remove `noindex: true`.
3. Only fill `pricing` and claims you verified on the vendor's own site.
4. Commit. Vercel redeploys automatically.

## Before launch
- Set your domain in `astro.config.mjs` and `public/robots.txt` (both say example.com).
- Rename the site in `src/config.ts`.
- Finalize `src/pages/disclosure.astro`.

## Local / deploy
`npm install && npm run dev` locally. On Vercel, import the repo; framework is auto-detected as Astro.
