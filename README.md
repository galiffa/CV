# Steam-Style Portfolio (Static)

Steam-inspired portfolio for Marcus Vahtra, served by GitHub Pages.

https://galiffa.github.io/CV/

## Edit the CV

All personal content is in [`docs/profile.js`](docs/profile.js): bio, stats, skills, jobs, projects, and links. Change that file and refresh. There is no build step.

Link-preview tags in `docs/index.html` do not run JavaScript. If you change the name, title, or short description, update the matching tags in `<head>` as well.

`birthDate` and `experienceSinceYear` drive the age and years-of-experience numbers. Leave `birthDate` empty until the real date is known. The resume link stays hidden until `resume.href` points at a PDF in `docs/`.

## Deploy (GitHub Pages)

1. Push to GitHub.
2. Repo Settings → Pages.
3. Source: Deploy from a branch.
4. Branch: `main`, Folder: `/docs`.

GitHub Pages serves the site over HTTPS. No separate server is required.

## Project structure

```
CV/
└── docs/
    ├── index.html
    ├── profile.js
    ├── css/style.css
    ├── js/render.js
    ├── favicon.svg
    ├── favicon.ico
    └── images/
```
