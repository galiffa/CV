# CV

A Steam-inspired portfolio website for Marcus Vahtra. It is a static site built with HTML, CSS, and JavaScript, and it is published with GitHub Pages. All profile content lives in one file, [`docs/profile.js`](docs/profile.js), and the website itself needs no build step.

Live site: https://galiffa.github.io/CV/

## Features

- Steam-style profile header with portrait, introduction, availability, and links
- Level badge and XP bar calculated from the month development work started
- Project tiles with a summary, technology tags, and a status badge or links
- Scrolling skills marquee with categories, skill levels, and a pause button
- Experience and education timelines
- Achievements showcase with unlock pop-ups
- Downloadable resume PDF generated from the same profile data
- Optional Recent Activity section that shows public GitHub events (currently disabled)
- Responsive layout for desktop and mobile

## Requirements

To view and edit the site:

- Git
- Python 3, to run a local web server
- A web browser

To rebuild the resume PDF:

- Python 3 with pip and the `reportlab` package
- Node.js

## Run locally

1. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/galiffa/CV.git
   cd CV
   ```

2. Start a local web server in the `docs` folder:

   ```bash
   cd docs
   python3 -m http.server 8000
   ```

   On Windows, use `py -m http.server 8000` if `python3` is not available.

3. Open http://localhost:8000 in your browser.

4. To stop the server, return to the terminal and press `Ctrl+C`.

If port 8000 is already in use, choose another port, for example `python3 -m http.server 8001`, and open http://localhost:8001.

The remaining commands start from the root of the repository. If you are still in `docs`, run `cd ..` first.

## Edit the content

1. Open [`docs/profile.js`](docs/profile.js) in a text editor.
2. Change the values in the `window.PROFILE` object, or copy an existing entry to add a new one.
3. Save the file and refresh the browser.

`docs/profile.js` is JavaScript. Keep text inside quotes, separate entries with commas, and write arrays inside square brackets. If the page stops rendering, run `node --check docs/profile.js` to look for a syntax error, or check the browser console.

Setting a list to an empty array (`[]`) hides that section and its navigation link.

### Profile header

| Field | Description |
| --- | --- |
| `name` | Name shown in the header, navigation, and footer |
| `documentTitle` | Browser tab title |
| `tagline` | Short professional title under the name |
| `description` | Description used by search engines and link previews |
| `about` | Introduction text |
| `location` | Location shown in the header and footer |
| `status` | Availability message, such as `"Available for Opportunities"` |
| `portrait` | Avatar image: `src` (path relative to `docs/`) and `alt` (alternative text) |
| `backgroundImage` | Background image path relative to `docs/`. Set to `null` for a flat background |
| `age` | Age displayed in the stats row. This is a fixed number and does not update automatically |
| `experienceSince` | Month development work started, as `YYYY-MM`. Sets the years of experience, the level badge, and the XP bar. The level increases every four months |
| `contact` | Contact entries. The header shows the entries labeled `GitHub` and `LinkedIn` |
| `resume` | Label and path of the downloadable resume |
| `canonicalUrl` | Public address of the site |
| `githubUser` | GitHub username used by Recent Activity |

To change the portrait or background, replace the file in `docs/images/` or add a new image there and update the corresponding path.

### Skills

Add, edit, or remove entries in `skills`:

```js
{ name: "Python", level: 2, category: "Automation" },
```

- `name`: the skill shown in the marquee.
- `level`: a relative rank from 1 to 5, shown as `Lv. 1` through `Lv. 5`.
- `category`: one of `Frontend`, `Backend`, `Data`, `Automation`, or `DevOps`. Each category has its own color, and the legend is built from the categories in use.

Skills also appear in the resume PDF, grouped by category.

### Projects

Add an object to `projects`. Projects appear in the same order as in the file.

```js
{
    name: "Project Name",
    summary: "One or two sentences about what the project does.",
    status: "Coming soon",
    tags: ["JavaScript", "Node.js"],
    art: "toolkit"
},
```

| Field | Description |
| --- | --- |
| `name` | Project title |
| `summary` | Short description |
| `status` | Badge text. Use it for projects whose source is not public yet |
| `tags` | List of technologies |
| `art` | Tile artwork: `timing`, `clips`, `dashboard`, or `toolkit` |
| `year` | Optional year shown under the title |
| `links` | Optional links, each with a `label` and an `href` |

To show links, add `links` and remove `status`. When `status` is set, the card shows the badge instead of the links:

```js
links: [
    { label: "Live demo", href: "https://example.com" },
    { label: "Source", href: "https://github.com/galiffa/CV" }
]
```

### Achievements

Add entries to `showcase`:

```js
{ icon: "code", title: "Hello, World", description: "Wrote my first program.", unlocked: 2017 },
```

- `icon`: `code`, `flag`, `case`, `study`, `bot`, `data`, `web`, `shield`, or `save`. Any other value uses `code`.
- `title` and `description`: text on the achievement card.
- `unlocked`: optional year as a number, without quotes.

### Experience and education

Each entry in `experience` has:

- `title`: job title.
- `company`: organization name.
- `type`: optional, such as `"Full-time"`.
- `start` and `end`: dates as `YYYY-MM`. Set `end` to `null` for a current role.
- `impact`: optional main result, shown on the website.
- `description`: optional summary.
- `achievements`: optional list of contributions.

The duration of each role is calculated from its dates. Entries in `education` use `title`, `company` (the school or program), `period` (free text such as `"2024 – 2026"`), and the same optional `impact`, `description`, and `achievements` fields.

### Recent Activity and other optional sections

Recent Activity is disabled by default. To enable it, change this in `docs/profile.js`:

```js
activity: {
    enabled: true
},
```

The section then loads public events for the account in `githubUser` and adds an Activity link to the navigation. Set it back to `false` to hide it.

`blog` and `newsletter` use the same `enabled` flag and are also disabled. When enabled, they show the text in `blog.empty` and `newsletter.message`.

### Navigation, headings, and styling

- `nav` controls the links in the top navigation bar.
- `headings` controls section titles.
- `docs/css/style.css` contains the visual styling.

### Link previews

Apps such as Slack and iMessage do not run JavaScript when they create link previews. If you change `name`, `documentTitle`, `tagline`, or `description`, open `docs/index.html` and update the matching `<title>`, description, Open Graph (`og:`), and Twitter tags inside `<head>`. The JSON-LD block further down contains structured data for search engines.

The preview image is `docs/images/og.png` (1200×630). Replace that file to change the picture.

This is a public site. Do not add private contact details or links to private repositories.

## Rebuild the resume

The website reads `docs/profile.js` directly, but the PDF only changes when you rebuild it. Rebuild it after changing the profile header text, skills, experience, or education. The generated PDF is already included in the repository, so this step is not needed just to view the site.

1. From the root of the repository, create a virtual environment and install `reportlab` (first time only).

   Linux and macOS:

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   python -m pip install reportlab
   ```

   Windows (PowerShell):

   ```powershell
   py -m venv .venv
   .venv\Scripts\Activate.ps1
   python -m pip install reportlab
   ```

   In a new terminal, run only the activation command again.

2. Generate the PDF:

   ```bash
   python scripts/generate_resume.py
   ```

   This overwrites `docs/resume.pdf`.

3. Open `docs/resume.pdf` to check the result.

The PDF includes the name, title, location, GitHub and LinkedIn links, introduction, skills, experience, and education. If you adapt the site for a different person, also update the name in the footer function `draw_page` in `scripts/generate_resume.py`.

## Deploy with GitHub Pages

The site is already published from the `main` branch and the `/docs` folder.

### Publish changes

1. Preview the changes locally and rebuild the resume if needed.
2. Go to the root of the repository and check which files changed:

   ```bash
   git status
   ```

3. Commit the content and the resume, then push. Add any other changed files to `git add`:

   ```bash
   git add docs/profile.js docs/resume.pdf
   git commit -m "Update CV content"
   git push origin main
   ```

   Do not commit the `.venv` folder.

4. Open the repository's **Actions** tab to follow the Pages deployment. After a minute or two, refresh https://galiffa.github.io/CV/. If you still see the old version, do a hard refresh.

### Set up Pages for a copy of this repository

1. Fork this repository on GitHub, or create a new repository and push this code to its `main` branch. A public repository can use GitHub Pages on a free GitHub account.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and **Folder** to `/docs`, then click **Save**.
5. Wait for the deployment and open the URL shown on the Pages settings page. It usually looks like `https://YOUR-USERNAME.github.io/CV/`.
6. Turn on **Enforce HTTPS** in the same settings if it is not already enabled.
7. Update `canonicalUrl` in `docs/profile.js` and the site URLs in `docs/index.html` to the new address, then commit and push.

GitHub Pages serves the site over HTTPS. No separate server is required.

## Use a custom domain later

Skip this section to keep using the GitHub Pages address. To connect a domain:

1. From the root of the repository, create a file named `docs/CNAME` containing only the domain name, for example `cv.example.com`.
2. Commit and push that file:

   ```bash
   git add docs/CNAME
   git commit -m "Add custom domain"
   git push origin main
   ```

3. Open **Settings → Pages** on GitHub and check that the domain appears under **Custom domain**. If it does not, enter it and click **Save**.

4. At your DNS provider, add the records for the domain:

   | Domain type | Record type | Value |
   | --- | --- | --- |
   | Subdomain, such as `cv.example.com` | `CNAME` | `galiffa.github.io` |
   | Root domain, such as `example.com` | `A` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153` (one record per address) |

   Remove any conflicting records for the same host. See [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for details.

5. Wait until the Pages settings show that the DNS check succeeded, then enable **Enforce HTTPS**. Certificate availability can take up to 24 hours.
6. Update the site address in `docs/profile.js` and `docs/index.html`:
   - `canonicalUrl` in `docs/profile.js`
   - `<link rel="canonical">`, `og:url`, `og:image`, and `twitter:image` in `docs/index.html`
   - `url` in the JSON-LD block in `docs/index.html`
7. Rebuild the resume if any profile content changed, then commit and push the updated files.
8. Open the new domain and check the page and the resume download.

If you use a fork, replace `galiffa.github.io` in the DNS table with your own GitHub Pages host. Keep `CNAME` inside `docs/`, because `/docs` is the published folder.

## Project structure

```text
CV/
├── docs/                    Published website
│   ├── index.html           Page shell and link-preview metadata
│   ├── profile.js           All profile content
│   ├── resume.pdf           Downloadable resume
│   ├── css/
│   │   └── style.css        Styles and responsive layout
│   ├── js/
│   │   └── render.js        Builds the page from profile.js
│   ├── images/
│   │   ├── pfp.jpg          Profile portrait
│   │   ├── profile-bg.jpg   Background image
│   │   └── og.png           Link-preview image
│   ├── favicon.svg          Browser icon
│   └── favicon.ico          Fallback browser icon
├── scripts/
│   └── generate_resume.py   Generates docs/resume.pdf
├── HTTPS_SETUP.md           Note about HTTPS hosting
└── README.md
```
