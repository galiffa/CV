(function () {
    "use strict";

    var profile = window.PROFILE;
    var content = document.getElementById("content");

    if (!profile || !content) {
        if (content) content.textContent = "Profile data failed to load. Check profile.js.";
        return;
    }

    try {
        render(profile);
    } catch (error) {
        content.textContent = "This page could not be rendered.";
        console.error(error);
    }

    function render(data) {
        document.title = data.documentTitle || data.name;
        setMeta("description", data.description);
        setMeta("author", data.name);
        setMeta("keywords", ["web developer", "portfolio", data.name].concat(skillNames(data.skills)).join(", "));
        applyBackground(data.backgroundImage);

        var header = document.getElementById("global_header");
        var footer = document.getElementById("site_footer");
        if (header) header.replaceChildren(renderHeader(data));
        content.replaceChildren(renderProfile(data), renderSkills(data), renderExperience(data), renderEducation(data), renderShowcase(data), renderProjects(data), renderBlog(data), renderNewsletter(data), renderContact(data));
        if (footer) footer.replaceChildren(renderFooter(data));
        wirePrint();
    }

    function renderHeader(data) {
        var bar = el("div", "header-bar");
        bar.append(link("#top", data.name, "brand"));

        var toggle = el("button", "nav-toggle", "Menu");
        toggle.type = "button";
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", "site-nav");
        bar.append(toggle);

        var nav = el("nav", "site-nav");
        nav.id = "site-nav";
        nav.setAttribute("aria-label", "Primary");
        var list = el("ul", "nav-list");
        visibleNav(data).forEach(function (item) {
            var li = el("li");
            li.append(link(item.href, item.label, "nav-link"));
            list.append(li);
        });
        if (data.resume && safeUrl(data.resume.href)) {
            var resumeItem = el("li");
            var resumeLink = link(data.resume.href, data.resume.label || "Resume", "nav-link");
            resumeLink.setAttribute("download", "");
            resumeItem.append(resumeLink);
            list.append(resumeItem);
        }
        nav.append(list);
        bar.append(nav);
        wireMenu(bar, toggle, nav);
        wireCurrent(nav);
        return bar;
    }

    function renderProfile(data) {
        var section = el("section", "profile_header panel");
        section.id = "top";

        var photo = el("button", "avatar-button");
        photo.type = "button";
        photo.setAttribute("aria-pressed", "false");
        photo.setAttribute("aria-label", "Toggle profile photo shape");
        var image = el("img");
        image.src = data.portrait.src;
        image.alt = data.portrait.alt || data.name;
        image.width = 150;
        image.height = 150;
        image.decoding = "async";
        image.setAttribute("fetchpriority", "high");
        photo.append(image);
        photo.addEventListener("click", function () {
            var square = photo.classList.toggle("is-square");
            photo.setAttribute("aria-pressed", square ? "true" : "false");
        });

        var copy = el("div", "profile_header_content");
        var name = el("div", "profile_name");
        name.append(el("h1", null, data.name));
        name.append(el("p", "tagline", data.tagline));
        if (data.about) name.append(el("p", "about", data.about));
        copy.append(name);

        var stats = el("div", "profile_stats");
        if (data.age != null && data.age !== "") stats.append(stat("Age", String(data.age)));
        var years = displayedYears(data);
        if (years !== null) stats.append(stat("Years Experience", String(years)));
        copy.append(stats);

        if (data.status) {
            var status = el("p", "status");
            var dot = el("span", "status-dot");
            dot.setAttribute("aria-hidden", "true");
            status.append(dot);
            status.append(document.createTextNode(data.status));
            copy.append(status);
        }

        section.append(photo, copy);
        return section;
    }

    function renderSkills(data) {
        var skills = data.skills || [];
        if (!skills.length) return document.createDocumentFragment();

        var section = el("section", "main_section panel");
        section.id = "skills";
        section.append(el("h2", "section_header", data.headings.skills));
        var grid = el("ul", "badge_grid");
        skills.forEach(function (skill) {
            var name = skillName(skill);
            if (!name) return;
            var level = skillLevel(skill);
            var card = el("li", "skill_badge");
            card.append(el("span", "skill_badge_name", name));
            if (level) {
                card.append(el("span", "skill_level", "Lv. " + level));
                var xp = el("span", "xp");
                xp.setAttribute("data-level", String(level));
                xp.setAttribute("aria-hidden", "true");
                xp.append(el("span", "xp_fill"));
                card.append(xp);
            }
            grid.append(card);
        });
        section.append(grid);
        return section;
    }

    function renderExperience(data) {
        return renderTimeline(data.experience || [], {
            id: "experience",
            heading: data.headings.experience,
            bulletLabel: data.headings.achievements,
            playtime: true
        });
    }

    function renderEducation(data) {
        return renderTimeline(data.education || [], {
            id: "education",
            heading: data.headings.education || "Education",
            bulletLabel: data.headings.achievements,
            playtime: false
        });
    }

    function renderTimeline(items, options) {
        if (!items.length) return document.createDocumentFragment();

        var section = el("section", "main_section panel");
        section.id = options.id;
        section.append(el("h2", "section_header", options.heading));
        var timeline = el("div", "experience_timeline");

        items.forEach(function (job) {
            var item = el("details", "experience_item");
            var summary = el("summary", "exp_header");
            var heading = el("span", "exp_heading");
            heading.append(el("span", "exp_title", job.title));
            if (job.company) heading.append(el("span", "exp_company", job.company));
            var meta = options.playtime ? playtimeLabel(job) : (job.period || "");
            if (meta) heading.append(el("span", "exp_playtime", meta));
            summary.append(heading);
            item.append(summary);

            var body = el("div", "exp_content");
            if (job.description) body.append(el("p", "exp_description", job.description));
            if (job.impact) {
                var impact = el("p", "exp_impact");
                impact.append(el("strong", null, "Impact"));
                impact.append(document.createTextNode(" " + job.impact));
                body.append(impact);
            }
            if (job.achievements && job.achievements.length) {
                var achievements = el("div", "exp_achievements");
                achievements.append(el("strong", null, options.bulletLabel));
                var list = el("ul");
                job.achievements.forEach(function (entry) {
                    list.append(el("li", null, entry));
                });
                achievements.append(list);
                body.append(achievements);
            }
            item.append(body);
            timeline.append(item);
        });

        section.append(timeline);
        return section;
    }

    function renderShowcase(data) {
        var items = data.showcase || [];
        if (!items.length) return document.createDocumentFragment();

        var section = el("section", "main_section panel");
        section.id = "achievements";
        var header = el("div", "showcase_header");
        header.append(el("h2", "section_header", data.headings.showcase || "Achievements"));
        header.append(el("p", "showcase_count", items.length + " unlocked"));
        section.append(header);

        var grid = el("ul", "ach_grid");
        items.forEach(function (item) {
            var tile = el("li", "ach_tile");
            var mark = el("span", "ach_mark");
            mark.append(iconSvg(item.icon));
            var copy = el("div", "ach_copy");
            copy.append(el("h3", "ach_title", item.title));
            if (item.description) copy.append(el("p", "ach_desc", item.description));
            copy.append(el("p", "ach_date", unlockLabel(item.unlocked)));
            tile.append(mark, copy);
            grid.append(tile);
        });
        section.append(grid);
        return section;
    }

    function renderProjects(data) {
        var projects = data.projects || [];
        if (!projects.length) return document.createDocumentFragment();

        var section = el("section", "main_section panel");
        section.id = "projects";
        section.append(el("h2", "section_header", data.headings.projects));
        var grid = el("div", "project_grid");

        projects.forEach(function (project) {
            var card = el("article", "project_card");
            var title = el("h3", null, project.name);
            card.append(title);
            if (project.year) card.append(el("p", "project_year", project.year));
            if (project.summary) card.append(el("p", "project_summary", project.summary));
            if (project.tags && project.tags.length) {
                var tags = el("ul", "tag-list");
                project.tags.forEach(function (tag) {
                    tags.append(el("li", null, tag));
                });
                card.append(tags);
            }
            if (project.links && project.links.length) {
                var row = el("div", "project_links");
                project.links.forEach(function (item, index) {
                    row.append(link(item.href, item.label, index === 0 ? "button" : "button-secondary"));
                });
                card.append(row);
            }
            grid.append(card);
        });

        section.append(grid);
        return section;
    }

    function renderBlog(data) {
        if (!sectionOn(data.blog)) return document.createDocumentFragment();
        var section = el("section", "main_section panel");
        section.id = "blog";
        section.append(el("h2", "section_header", data.headings.blog));
        section.append(el("p", "notice", data.blog.empty));
        return section;
    }

    function renderNewsletter(data) {
        if (!sectionOn(data.newsletter) || !data.newsletter.message) return document.createDocumentFragment();
        var section = el("section", "main_section panel");
        section.id = "newsletter";
        section.append(el("h2", "section_header", data.headings.newsletter));
        var note = el("p", "notice", data.newsletter.message);
        note.setAttribute("role", "status");
        section.append(note);
        return section;
    }

    function renderContact(data) {
        var people = data.contact || [];
        if (!people.length) return document.createDocumentFragment();
        var section = el("section", "main_section panel");
        section.id = "contact";
        section.append(el("h2", "section_header", data.headings.contact));
        var grid = el("div", "contact_grid");
        people.forEach(function (item) {
            var card = el("div", "contact_item");
            card.append(el("span", "contact_label", item.label));
            var href = safeUrl(item.href);
            if (href) card.append(link(href, item.text, "contact_value"));
            else card.append(el("span", "contact_value is-disabled", item.text));
            grid.append(card);
        });
        section.append(grid);
        return section;
    }

    function renderFooter(data) {
        var wrap = el("div", "footer_content");
        var year = new Date().getFullYear();
        wrap.append(el("p", "footer_copyright", "\u00A9 " + year + " " + data.name + ". All rights reserved."));
        var list = el("ul", "footer_links");
        visibleNav(data).forEach(function (item) {
            if (item.href === "#top") return;
            var li = el("li");
            li.append(link(item.href, item.label, "footer_link"));
            list.append(li);
        });
        var github = (data.contact || []).find(function (item) { return item.label === "GitHub" && safeUrl(item.href); });
        if (github) {
            var li = el("li");
            li.append(link(github.href, "GitHub", "footer_link"));
            list.append(li);
        }
        wrap.append(list);
        return wrap;
    }

    function visibleNav(data) {
        return (data.nav || []).filter(function (item) {
            if (item.href === "#projects" && !(data.projects || []).length) return false;
            if (item.href === "#achievements" && !(data.showcase || []).length) return false;
            if (item.href === "#skills" && !(data.skills || []).length) return false;
            if (item.href === "#experience" && !(data.experience || []).length) return false;
            if (item.href === "#education" && !(data.education || []).length) return false;
            if (item.href === "#blog" && !sectionOn(data.blog)) return false;
            if (item.href === "#contact" && !(data.contact || []).length) return false;
            return true;
        });
    }

    function skillNames(skills) {
        return (skills || []).map(skillName).filter(Boolean);
    }

    function skillName(skill) {
        if (typeof skill === "string") return skill;
        if (skill && typeof skill.name === "string") return skill.name;
        return "";
    }

    function skillLevel(skill) {
        if (!skill || typeof skill === "string") return null;
        var level = Number(skill.level);
        if (!Number.isInteger(level)) return null;
        if (level < 1) return 1;
        if (level > 5) return 5;
        return level;
    }

    function playtimeLabel(job) {
        var parts = [];
        if (job.type) parts.push(job.type);
        var range = rangeLabel(job);
        if (range) parts.push(range);
        var record = recordLabel(job);
        if (record) parts.push(record);
        return parts.join(" \u00b7 ");
    }

    function rangeLabel(job) {
        var start = parseMonth(job.start);
        if (!start) return job.period || "";
        var end = presentEnd(job) ? null : parseMonth(job.end);
        var endText = end ? monthName(end.month) + " " + end.year : "Present";
        return monthName(start.month) + " " + start.year + " \u2013 " + endText;
    }

    function recordLabel(job) {
        var months = spanMonths(job);
        if (!months) return "";
        return formatDuration(months) + " on record";
    }

    function spanMonths(job) {
        var start = parseMonth(job.start);
        var end = cappedEnd(job);
        if (!start || !end) return null;
        var months = monthIndex(end) - monthIndex(start) + 1;
        if (months < 1) return null;
        return months;
    }

    function cappedEnd(job) {
        var today = currentMonth();
        if (presentEnd(job)) return today;
        var end = parseMonth(job.end);
        if (!end) return null;
        return monthIndex(end) > monthIndex(today) ? today : end;
    }

    function presentEnd(job) {
        return job.end == null || /^present$/i.test(String(job.end));
    }

    function currentMonth() {
        var today = new Date();
        return { year: today.getFullYear(), month: today.getMonth() + 1 };
    }

    function parseMonth(value) {
        if (typeof value !== "string") return null;
        var match = /^(\d{4})-(\d{2})$/.exec(value.trim());
        if (!match) return null;
        var year = Number(match[1]);
        var month = Number(match[2]);
        if (year < 1900 || year > 2100 || month < 1 || month > 12) return null;
        return { year: year, month: month };
    }

    function monthIndex(part) {
        return part.year * 12 + part.month;
    }

    function monthName(month) {
        return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1];
    }

    function formatDuration(months) {
        if (months < 12) return months + (months === 1 ? " mo" : " mos");
        var years = Math.floor(months / 12);
        var rem = months % 12;
        if (rem === 0) return years + (years === 1 ? " yr" : " yrs");
        if (rem === 6) return years + ".5 yrs";
        return years + (years === 1 ? " yr " : " yrs ") + rem + (rem === 1 ? " mo" : " mos");
    }

    function unlockLabel(value) {
        var year = typeof value === "number" ? value : parseInt(value, 10);
        var now = new Date().getFullYear();
        if (Number.isInteger(year) && year >= 1900 && year <= now) return "Unlocked " + year;
        return "Unlocked";
    }

    function iconSvg(name) {
        var paths = {
            code: "M8 9 L5 12 L8 15 M16 9 L19 12 L16 15 M13 7 L11 17",
            flag: "M6 4 V20 M6 5 H16 L13 8.5 L16 12 H6",
            case: "M8 8 V6.5 H16 V8 M5 8 H19 V19 H5 Z M5 12 H19",
            study: "M4 8 L12 5 L20 8 L12 11 Z M7 9.5 V15 C9 16.4 15 16.4 17 15 V9.5",
            bot: "M9 10 H15 V16 H9 Z M12 10 V7 M10 7 H14 M10.5 13 H10.6 M13.5 13 H13.6",
            data: "M6 17 V12 M12 17 V7 M18 17 V10",
            web: "M12 5 A7 7 0 1 0 12.01 5 M5 12 H19 M12 5 C10 8 10 16 12 19 M12 5 C14 8 14 16 12 19",
            shield: "M12 4 L19 7 V12 C19 16 16 18.5 12 20 C8 18.5 5 16 5 12 V7 Z",
            save: "M6 4 H15 L19 8 V20 H6 Z M9 4 V9 H14 M9 20 V14 H16 V20"
        };
        var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("class", "ach_icon");
        var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", paths[name] || paths.code);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "currentColor");
        path.setAttribute("stroke-width", "1.7");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        svg.appendChild(path);
        return svg;
    }

    function stat(label, value) {
        var item = el("div", "stat-item");
        item.append(el("span", "stat-label", label));
        item.append(el("span", "stat-value", value));
        return item;
    }

    function link(href, text, className) {
        var safe = safeUrl(href);
        if (!safe) return el("span", className, text);
        var anchor = el("a", className, text);
        anchor.href = safe;
        if (/^https?:/i.test(safe)) {
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            anchor.append(el("span", "sr-only", " (opens in new tab)"));
        }
        return anchor;
    }

    function wireMenu(bar, toggle, nav) {
        function setOpen(open) {
            bar.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.textContent = open ? "Close" : "Menu";
        }

        toggle.addEventListener("click", function () {
            var open = toggle.getAttribute("aria-expanded") !== "true";
            setOpen(open);
            if (open) {
                var first = nav.querySelector("a");
                if (first) first.focus();
            }
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) setOpen(false);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && bar.classList.contains("is-open")) {
                setOpen(false);
                toggle.focus();
            }
        });

        document.addEventListener("click", function (event) {
            if (bar.classList.contains("is-open") && !bar.contains(event.target)) setOpen(false);
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth >= 960) setOpen(false);
        });
    }

    function wireCurrent(nav) {
        var links = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
        if (!links.length) return;

        function update() {
            var current = links[0];
            links.forEach(function (item) {
                var id = item.getAttribute("href").slice(1);
                var section = document.getElementById(id);
                if (!section) return;
                if (section.getBoundingClientRect().top - 90 <= 0) current = item;
            });
            links.forEach(function (item) { item.removeAttribute("aria-current"); });
            current.setAttribute("aria-current", "true");
        }

        update();
        window.addEventListener("scroll", update, { passive: true });
    }

    function wirePrint() {
        window.addEventListener("beforeprint", function () {
            document.querySelectorAll("details").forEach(function (item) { item.open = true; });
        });
    }

    function sectionOn(section) {
        return !!(section && section.enabled === true);
    }

    function displayedYears(data) {
        var start = parseMonth(data.experienceSince);
        var today = currentMonth();
        if (!start) return null;
        var months = monthIndex(today) - monthIndex(start) + 1;
        if (months < 1) return null;
        return formatDuration(months);
    }

    function applyBackground(path) {
        if (typeof path !== "string") return;
        var value = path.trim();
        var relative = /^images\/[a-z0-9._/-]+$/i.test(value);
        var remote = /^https:\/\/[^\s"'()\\]+$/i.test(value);
        if (!relative && !remote) return;
        var page = document.querySelector(".profile_page");
        if (!page) return;
        page.style.setProperty("--profile-bg", "url(\"" + value + "\")");
    }

    function setMeta(name, value) {
        if (!value) return;
        var node = document.querySelector("meta[name=\"" + name + "\"]");
        if (node) node.setAttribute("content", value);
    }

    function safeUrl(href) {
        if (typeof href !== "string") return null;
        var value = href.trim();
        if (!value) return null;
        var lower = value.toLowerCase();
        if (lower.indexOf("javascript:") === 0 || lower.indexOf("data:") === 0) return null;
        if (value.indexOf("#") === 0 || lower.indexOf("mailto:") === 0 || lower.indexOf("tel:") === 0) return value;
        if (/^(?:[a-z0-9._-]+\/)*[a-z0-9._-]+\.[a-z0-9]+$/i.test(value)) return value;
        try {
            var url = new URL(value);
            if (url.protocol === "https:" || url.protocol === "http:") return url.href;
        } catch (error) {
            return null;
        }
        return null;
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }
})();
