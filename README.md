# portfolio-site

Dark portfolio and blog site. Built with Astro, hosted on GitHub Pages.

Step-by-step help (editing, posts, tags, publishing): `HELP.txt`.

## Run it

    npm install
    npm run dev      # http://localhost:4321, drafts visible
    npm run build    # static site in dist/, drafts hidden

## Edit it

| What | Where |
| --- | --- |
| Name, role, footer links | `src/site.ts` |
| About page | `src/pages/about.md` |
| Projects | `src/data/projects.ts` |
| Blog posts | `src/content/blog/*.md` |
| Colours and layout | `src/styles/global.css` |

New post: copy `src/content/blog/post-template.md`, rename it, and set `draft: false` when it is ready.

## Deploy

1. Create a public GitHub repo and push `main`.
2. In the repo: Settings > Pages > Source > **GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site.

Name the repo `<username>.github.io` for a site at the root URL. Any other name publishes at `<username>.github.io/<repo>`. The workflow handles both.
