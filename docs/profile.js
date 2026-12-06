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
    age: 26,

    // Full calendar years before the current year, counted from self-taught study in 2023.
    experienceSinceYear: 2023,

    skills: [
        "HTML5",
        "CSS3",
        "JavaScript ES6",
        "React.js",
        "Node.js",
        "Express.js",
        "EJS",
        "PostgreSQL",
        "REST APIs",
        "Git & GitHub",
        "Bootstrap 5",
        "Flexbox & Grid",
        "jQuery",
        "Web3 Development",
        "Authentication",
        "Python",
        "PyQt6",
        "Web Scraping & Automation",
        "Google BigQuery",
        "SQL",
        "Google Sheets & Apps Script",
        "Data Quality & Validation",
        "Process Automation"
    ],

    experience: [
        {
            title: "Automation & Data Tools",
            company: "International retail company",
            period: "Present",
            description: "Build internal automation and data tools that cut manual work and catch errors early.",
            achievements: [
                "Python automation (desktop bots, scrapers)",
                "BigQuery + Google Sheets / Apps Script data pipelines and reporting"
            ]
        },
        {
            title: "Web Developer",
            company: "Complete Web Development Bootcamp",
            period: "2024 - 2026",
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
            period: "2023 - 2026",
            description: "Learned web development fundamentals through self-study, focusing on HTML, CSS, and JavaScript. Built responsive websites and completed coding challenges to strengthen foundational skills.",
            achievements: [
                "Mastered HTML5 and CSS3 fundamentals",
                "Developed proficiency in JavaScript ES6",
                "Built responsive layouts using Flexbox and Grid",
                "Completed numerous coding challenges and exercises"
            ]
        }
    ],

    // Public projects only. Copy a block to add another.
    // Valentine's summary is the description from that repo's README.
    projects: [
        {
            name: "Valentine",
            year: "2026",
            summary: "A playful, romantic one-page web card. It opens with a cheeky landing screen (the No button is shy), then reveals a love note, a few reasons, floating hearts, and a Valentine's Day countdown.",
            tags: ["HTML", "CSS", "JavaScript"],
            links: [
                { label: "Live site", href: "https://galiffa.github.io/Valentine/" },
                { label: "Source", href: "https://github.com/galiffa/Valentine" }
            ]
        }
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
        { label: "Projects", href: "#projects" },
        { label: "Blog", href: "#blog" },
        { label: "Contact", href: "#contact" }
    ],

    headings: {
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        blog: "Blog & Journal",
        newsletter: "Stay Updated",
        contact: "Contact",
        achievements: "Achievements:"
    }
};
