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
 * their section. Private repositories do not belong in projects.
 * Do not add private contact details.
 */
window.PROFILE = {
    name: "Marcus Vahtra",
    documentTitle: "Marcus Vahtra - Web Developer | Automation & Data Tools",
    tagline: "Web Developer | Automation & Data Tools",
    description: "Portfolio of Marcus Vahtra, a web developer who also builds automation and data tools.",
    about: "I build web projects and work on automation and data tooling alongside them.",
    location: "Vilnius, Lithuania",
    status: "Available for Opportunities",
    canonicalUrl: "https://galiffa.github.io/CV/",

    portrait: {
        src: "images/pfp.jpg",
        alt: "Marcus Vahtra"
    },

    // Same Steam profile artwork as the previous site, saved under docs/images
    // so the page does not depend on Steam's CDN. Set null to use the flat background.
    backgroundImage: "images/profile-bg.jpg",

    // Plain number. Not calculated.
    age: 25,

    // Dev work starts here. The years-of-experience stat is computed from this month.
    experienceSince: "2023-11",

    // level is a relative rank from 1 to 5. Edit it freely.
    // 4 = fundamentals practiced since 2023. 3 = bootcamp stack. 2 = listed or newer tools.
    skills: [
        { name: "HTML5", level: 4 },
        { name: "CSS3", level: 4 },
        { name: "JavaScript ES6", level: 4 },
        { name: "React.js", level: 3 },
        { name: "Node.js", level: 3 },
        { name: "Express.js", level: 3 },
        { name: "EJS", level: 2 },
        { name: "PostgreSQL", level: 3 },
        { name: "REST APIs", level: 3 },
        { name: "Git & GitHub", level: 3 },
        { name: "Bootstrap 5", level: 2 },
        { name: "Flexbox & Grid", level: 3 },
        { name: "jQuery", level: 2 },
        { name: "Web3 Development", level: 2 },
        { name: "Authentication", level: 3 },
        { name: "Python", level: 2 },
        { name: "PyQt6", level: 2 },
        { name: "Web Scraping & Automation", level: 2 },
        { name: "Google BigQuery", level: 2 },
        { name: "SQL", level: 3 },
        { name: "Google Sheets & Apps Script", level: 2 },
        { name: "Data Quality & Validation", level: 2 },
        { name: "Process Automation", level: 2 }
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
            company: "KARDIKESKUS OÜ, Estonia",
            type: "Seasonal",
            start: "2017-04",
            end: "2025-10",
            achievements: [
                "Ran day-to-day karting track operations and customer service.",
                "Managed the company website."
            ]
        },
        {
            title: "Computer & IT Support Technician (Internship)",
            company: "Estonian Ministry of the Interior",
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
            description: "Completed comprehensive full-stack web development bootcamp covering modern web technologies. Built 32+ projects including full-stack applications, REST APIs, and React applications. Gained hands-on experience with frontend, backend, databases, and deployment.",
            achievements: [
                "Built 32+ portfolio projects demonstrating various technologies",
                "Developed React applications using Hooks and modern patterns",
                "Created full-stack applications with Node.js, Express, and PostgreSQL",
                "Implemented REST APIs with authentication and database integration",
                "Explored Web3 development and blockchain concepts",
                "Deployed projects using GitHub Pages and other platforms"
            ]
        },
        {
            title: "Self-Taught Developer",
            company: "Independent Study",
            period: "2023 – 2026",
            impact: "Built a foundation in HTML, CSS, and JavaScript.",
            description: "Learned web development fundamentals through self-study, focusing on HTML, CSS, and JavaScript. Built responsive websites and completed coding challenges to strengthen foundational skills.",
            achievements: [
                "Mastered HTML5 and CSS3 fundamentals",
                "Developed proficiency in JavaScript ES6",
                "Built responsive layouts using Flexbox and Grid",
                "Completed numerous coding challenges and exercises"
            ]
        }
    ],

    // Public projects only. An empty list hides the Projects section and its nav link.
    projects: [],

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

    // docs/resume.pdf is not in the repo (the old link 404s). Set href to "resume.pdf" after adding the file.
    resume: {
        label: "Resume",
        href: null
    },

    nav: [
        { label: "Home", href: "#top" },
        { label: "Skills", href: "#skills" },
        { label: "Experience", href: "#experience" },
        { label: "Education", href: "#education" },
        { label: "Achievements", href: "#achievements" },
        { label: "Projects", href: "#projects" },
        { label: "Blog", href: "#blog" },
        { label: "Contact", href: "#contact" }
    ],

    headings: {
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
