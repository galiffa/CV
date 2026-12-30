/*
 * PROFILE — edit this file to update the site.
 * It is the only place for personal content. Save it and refresh.
 * There is no build step.
 *
 * Link previews (Slack, iMessage, and similar) do not run this file.
 * If you change name, documentTitle, tagline, or description, also update
 * the matching <title> and meta tags in index.html.
 *
 * Leave a fact alone until you know the new value. Empty arrays hide
 * their section. Placeholder projects are allowed while source stays private.
 * Private repositories do not belong in projects.
 * Do not add private contact details.
 */
window.PROFILE = {
    name: "Marcus Vahtra",
    documentTitle: "Marcus Vahtra - Web Developer | Automation & Data Tools",
    tagline: "Web Developer | Automation & Data Tools",
    description: "Portfolio of Marcus Vahtra. I build tools that do the boring work, from karting lap timers to data bots that run overnight.",
    about: "I build tools that do the boring work, from karting lap timers to data bots that run overnight.",
    location: "Vilnius, Lithuania",
    status: "Available for Opportunities",
    canonicalUrl: "https://galiffa.github.io/CV/",
    githubUser: "galiffa",

    portrait: {
        src: "images/pfp.jpg",
        alt: "Marcus Vahtra"
    },

    // Same Steam profile artwork as the previous site, saved under docs/images
    // so the page does not depend on Steam's CDN. Set null to use the flat background.
    backgroundImage: "images/profile-bg.jpg",

    // Plain number. Not calculated.
    age: 25,

    // Dev work starts here. Years of experience, the level badge, and the XP bar
    // are computed from this month.
    experienceSince: "2023-11",

    // level is a relative rank from 1 to 5. Edit it freely.
    // 4 = fundamentals practiced since 2023. 3 = bootcamp stack. 2 = listed or newer tools.
    // category is Frontend, Backend, Data, Automation, or DevOps.
    skills: [
        { name: "HTML5", level: 4, category: "Frontend" },
        { name: "CSS3", level: 4, category: "Frontend" },
        { name: "JavaScript ES6", level: 4, category: "Frontend" },
        { name: "React.js", level: 3, category: "Frontend" },
        { name: "Flexbox & Grid", level: 3, category: "Frontend" },
        { name: "Web3 Development", level: 2, category: "Frontend" },
        { name: "Android (Java)", level: 2, category: "Frontend" },
        { name: "Node.js", level: 3, category: "Backend" },
        { name: "Express.js", level: 3, category: "Backend" },
        { name: "Electron", level: 2, category: "Backend" },
        { name: "PostgreSQL", level: 3, category: "Backend" },
        { name: "SQLite", level: 2, category: "Backend" },
        { name: "REST APIs", level: 3, category: "Backend" },
        { name: "Authentication", level: 3, category: "Backend" },
        { name: "SQL", level: 3, category: "Data" },
        { name: "Google BigQuery", level: 2, category: "Data" },
        { name: "Google Sheets & Apps Script", level: 2, category: "Data" },
        { name: "Data Quality & Validation", level: 2, category: "Data" },
        { name: "Python", level: 2, category: "Automation" },
        { name: "PyQt6", level: 2, category: "Automation" },
        { name: "Web Scraping & Automation", level: 2, category: "Automation" },
        { name: "Process Automation", level: 2, category: "Automation" },
        { name: "FFmpeg", level: 2, category: "Automation" },
        { name: "Telegram Bot API", level: 2, category: "Automation" },
        { name: "Gemini API", level: 2, category: "Automation" },
        { name: "Git & GitHub", level: 3, category: "DevOps" },
        { name: "Linux & VPS hosting", level: 2, category: "DevOps" },
        { name: "systemd & Caddy", level: 2, category: "DevOps" }
    ],

    // start and end are YYYY-MM. end: null means Present and keeps growing.
    // Playtime is the inclusive month span, never a year guessed from somewhere else.
    experience: [
        {
            title: "Automation & Data Tools",
            company: "International retail company",
            type: "Full-time",
            start: "2026-04",
            end: null,
            impact: "Automated repetitive data entry so batches that took a person most of a day now run in the background.",
            description: "Build internal automation and data tools that cut manual work and catch errors early.",
            achievements: [
                "Python automation (desktop bots, scrapers)",
                "BigQuery + Google Sheets / Apps Script data pipelines and reporting"
            ]
        },
        {
            title: "Full-Stack Web Developer",
            company: "Freelance",
            start: "2023-11",
            end: "2026-04",
            achievements: [
                "Built responsive websites and web apps with HTML, CSS, JavaScript, React, Node.js/Express, and PostgreSQL.",
                "Built REST APIs with authentication."
            ]
        },
        {
            title: "Karting Operations Specialist & Website Manager",
            company: "Karting centre, Estonia",
            type: "Seasonal",
            start: "2017-04",
            end: "2025-10",
            achievements: [
                "Ran day-to-day karting track operations and customer service.",
                "Managed the track website."
            ]
        },
        {
            title: "Computer & IT Support Technician (Internship)",
            company: "Government ministry (internship)",
            type: "Internship",
            start: "2019-10",
            end: "2020-01",
            achievements: [
                "Hardware and software support and troubleshooting for staff."
            ]
        }
    ],

    education: [
        {
            title: "Web Developer",
            company: "Complete Web Development Bootcamp",
            period: "2024 – 2026",
            impact: "Turned the course into hands-on full-stack projects.",
            description: "Completed a full-stack web development bootcamp covering frontend, backend, databases, and deployment. Built 32+ course projects, including REST APIs and React applications.",
            achievements: [
                "Built 32+ course projects across the stack",
                "Developed React applications using Hooks and modern patterns",
                "Created full-stack applications with Node.js, Express, and PostgreSQL",
                "Implemented REST APIs with authentication",
                "Explored Web3 development and blockchain concepts",
                "Deployed projects using GitHub Pages and other platforms"
            ]
        },
        {
            title: "Self-Taught Developer",
            company: "Independent Study",
            period: "2023 – 2026",
            impact: "Built a foundation in HTML, CSS, and JavaScript.",
            description: "Learned web development fundamentals through self-study, focusing on HTML, CSS, and JavaScript. Built responsive websites and completed coding challenges to strengthen those skills.",
            achievements: [
                "Solid HTML5 and CSS3 fundamentals",
                "Working knowledge of JavaScript ES6",
                "Built responsive layouts using Flexbox and Grid",
                "Completed coding challenges to reinforce the basics"
            ]
        }
    ],

    // Placeholder projects are allowed. An empty list hides the Projects section and its nav link.
    // status is the badge text. art picks the capsule style: timing, clips, dashboard, toolkit.
    projects: [
        {
            name: "Karting Lap Timing System",
            summary: "Desktop timing app with a React UI, an Android companion, and a race-timing controller that talks to timing hardware over TCP. Live lap times, sessions, and exports.",
            status: "Source going public soon",
            tags: ["Electron", "Node.js", "Express", "SQLite", "React", "Java", "TCP"],
            art: "timing"
        },
        {
            name: "Automated Clip Pipeline",
            summary: "Finds highlights in long streams and turns them into short vertical clips with transcription. A Telegram bot handles control. Runs around the clock on a Linux VPS.",
            status: "Coming soon",
            tags: ["Python", "FFmpeg", "Telegram", "Linux VPS"],
            art: "clips"
        },
        {
            name: "Self-hosted Dashboard",
            summary: "Private web HQ on a VPS to monitor and control services, with Gemini API features.",
            status: "Coming soon",
            tags: ["Python", "Caddy", "systemd", "Gemini API"],
            art: "dashboard"
        },
        {
            name: "Automation Toolkit",
            summary: "Desktop auto-clicker with presets and a failsafe, a price-tracker scraper, and a Google Sheets backup script.",
            status: "Source going public soon",
            tags: ["PyQt6", "Python", "Google Sheets"],
            art: "toolkit"
        }
    ],

    // unlocked is a year, or omit it.
    showcase: [
        { icon: "code", title: "Hello, World", description: "Wrote my first Python.", unlocked: 2017 },
        { icon: "flag", title: "Pit Crew", description: "8 seasons in karting operations, 2017–2025.", unlocked: 2025 },
        { icon: "case", title: "Freelancer", description: "First freelance web client.", unlocked: 2023 },
        { icon: "study", title: "Bootcamp Grinder", description: "Completed a full-stack course.", unlocked: 2024 },
        { icon: "bot", title: "First Bot Shipped", description: "Shipped a desktop automation bot.", unlocked: 2026 },
        { icon: "data", title: "Data Wrangler", description: "Built BigQuery data pipelines.", unlocked: 2026 },
        { icon: "web", title: "Web Crawler", description: "Shipped a web scraper.", unlocked: 2026 },
        { icon: "shield", title: "Safety Net", description: "Added automated error checks.", unlocked: 2026 },
        { icon: "save", title: "Backup Hero", description: "Automated spreadsheet backups.", unlocked: 2026 }
    ],

    // Set enabled to true to show this section again.
    activity: {
        enabled: false
    },

    // Set enabled to true to show this section again.
    blog: {
        enabled: false,
        empty: "Coming soon! Check back for updates on my projects and thoughts."
    },

    // Set enabled to true to show this section again.
    newsletter: {
        enabled: false,
        message: "Newsletter signup is disabled on the static site."
    },

    contact: [
        { label: "Location", text: "Vilnius, Lithuania", href: null },
        { label: "GitHub", text: "View Profile", href: "https://github.com/galiffa" },
        { label: "LinkedIn", text: "View Profile", href: "https://www.linkedin.com/in/marcus-vahtra-697629393/" }
    ],

    resume: {
        label: "Resume",
        href: "resume.pdf"
    },

    nav: [
        { label: "Home", href: "#top" },
        { label: "Projects", href: "#projects" },
        { label: "Skills", href: "#skills" },
        { label: "Experience", href: "#experience" },
        { label: "Achievements", href: "#achievements" },
        { label: "Education", href: "#education" },
        { label: "Blog", href: "#blog" },
        { label: "Contact", href: "#contact" }
    ],

    headings: {
        activity: "Recent Activity",
        skills: "Skills",
        experience: "Experience",
        education: "Education",
        showcase: "Achievements",
        projects: "Projects",
        blog: "Blog & Journal",
        newsletter: "Stay Updated",
        contact: "Contact",
        achievements: "Achievements:"
    }
};
