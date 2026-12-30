# Steam-Style Portfolio (Static)

Steam-inspired portfolio for Marcus Vahtra, served by GitHub Pages.

https://galiffa.github.io/CV/

## Edit the CV

All personal content is in [`docs/profile.js`](docs/profile.js): bio, stats, skills, jobs, projects, and links. Change that file and refresh. There is no build step.

Link-preview tags in `docs/index.html` do not run JavaScript. If you change the name, title, or short description, update the matching tags in `<head>` as well.

`age` is a plain number. `experienceSince` (`YYYY-MM`) drives the years-of-experience count, the level badge, and the XP bar. Role playtime is computed from each role’s `start` and `end`. Blog and newsletter stay hidden until their `enabled` flag is true. Placeholder projects can stay in `projects` with a `status` badge until source is public.

After editing profile content, rebuild the resume:

```
python3 scripts/generate_resume.py
```

That writes `docs/resume.pdf`. The generator needs Node and the Python `reportlab` package.

## Deploy (GitHub Pages)

1. Push to GitHub.
2. Repo Settings → Pages.
3. Source: Deploy from a branch.
4. Branch: `main`, Folder: `/docs`.

GitHub Pages serves the site over HTTPS. No separate server is required.

## Custom domain later

The site currently uses the GitHub Pages URL. When DNS is ready:

1. Point the domain at GitHub Pages with the DNS records GitHub documents for Pages.
2. Add a `docs/CNAME` file that contains only the domain name.
3. In the repo Pages settings, set the custom domain and turn on Enforce HTTPS.
4. Update the canonical URL and Open Graph URLs in `docs/index.html`, plus `canonicalUrl` in `docs/profile.js`.

Do not add the `CNAME` file until DNS is in place.

## Project structure

```
CV/
├── docs/
│   ├── index.html
│   ├── profile.js
│   ├── resume.pdf
│   ├── css/style.css
│   ├── js/render.js
│   ├── favicon.svg
│   ├── favicon.ico
│   └── images/
└── scripts/
    └── generate_resume.py
```
