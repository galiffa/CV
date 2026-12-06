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
 */
window.PROFILE = {
    name: "Marcus Vahtra",
    documentTitle: "Marcus Vahtra - Web Developer | Full Stack Development",
    tagline: "Web Developer | Full Stack Development",
    description: "Portfolio of Marcus Vahtra, Web Developer | Full Stack Development. View my projects, skills, and experience.",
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

    // Age stays 25 until birthDate is set to "YYYY-MM-DD".
    // A year alone is not enough, because the birthday may not have happened yet.
    birthDate: null,
    age: 25,

    // Full calendar years before the current year.
    // The February 2026 site showed 2, which matches a 2024 start:
    // 2026 - 2024 = 2, and the number becomes 3 in 2027.
    // Use 2023 if this should count from the self-taught entry instead.
    experienceSinceYear: 2024,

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
        "Authentication"
    ],

    experience: [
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

    blog: {
        empty: "Coming soon! Check back for updates on my projects and thoughts."
    },

    // The old form always told people signup was disabled. It is a note until a real list exists.
    newsletter: {
        message: "Newsletter signup is disabled on the static site."
    },

    // href null renders plain text, so "Coming Soon" is not a dead link.
    // Email and phone are still the placeholders from the previous site.
    contact: [
        { label: "Email", text: "your.email@example.com", href: "mailto:your.email@example.com" },
        { label: "Location", text: "Vilnius, Lithuania", href: null },
        { label: "Phone", text: "+1 (555) 123-4567", href: "tel:+15551234567" },
        { label: "GitHub", text: "View Profile", href: "https://github.com/galiffa" },
        { label: "LinkedIn", text: "Coming Soon", href: null },
        { label: "Website", text: "Coming Soon", href: null }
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
