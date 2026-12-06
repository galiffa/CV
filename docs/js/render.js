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
        setMeta("keywords", ["web developer", "full stack developer", "portfolio", data.name].concat(data.skills || []).join(", "));
        applyBackground(data.backgroundImage);

        var header = document.getElementById("global_header");
        var footer = document.getElementById("site_footer");
        if (header) header.replaceChildren(renderHeader(data));
        content.replaceChildren(renderProfile(data), renderSkills(data), renderExperience(data), renderProjects(data), renderBlog(data), renderNewsletter(data), renderContact(data));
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
        copy.append(name);

        var stats = el("div", "profile_stats");
        stats.append(stat("Age", String(displayedAge(data))));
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

        var section = el("section", "skills_panel panel");
        section.id = "skills";
        section.setAttribute("aria-label", data.headings.skills);

        var toolbar = el("div", "skills_toolbar");
        toolbar.append(el("h2", "section_header", data.headings.skills));
        var pause = el("button", "conveyor-pause", "Pause");
        pause.type = "button";
        pause.setAttribute("aria-pressed", "false");
        toolbar.append(pause);
        section.append(toolbar);

        var conveyor = el("div", "skills_conveyor");
        var track = el("div", "conveyor_track");
        track.append(skillList(skills, false));
        track.append(skillList(skills, true));
        conveyor.append(track);
        section.append(conveyor);

        pause.addEventListener("click", function () {
            var paused = conveyor.classList.toggle("is-paused");
            pause.setAttribute("aria-pressed", paused ? "true" : "false");
            pause.textContent = paused ? "Play" : "Pause";
        });
        return section;
    }

    function renderExperience(data) {
        var jobs = data.experience || [];
        if (!jobs.length) return document.createDocumentFragment();

        var section = el("section", "main_section panel");
        section.id = "experience";
        section.append(el("h2", "section_header", data.headings.experience));
        var timeline = el("div", "experience_timeline");

        jobs.forEach(function (job) {
            var item = el("details", "experience_item");
            var summary = el("summary", "exp_header");
            var heading = el("span", "exp_heading");
            heading.append(el("span", "exp_title", job.title));
            heading.append(el("span", "exp_company", job.company));
            heading.append(el("span", "exp_period", job.period));
            summary.append(heading);
            item.append(summary);

            var body = el("div", "exp_content");
            if (job.description) body.append(el("p", "exp_description", job.description));
            if (job.achievements && job.achievements.length) {
                var achievements = el("div", "exp_achievements");
                achievements.append(el("strong", null, data.headings.achievements));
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
        if (!data.blog) return document.createDocumentFragment();
        var section = el("section", "main_section panel");
        section.id = "blog";
        section.append(el("h2", "section_header", data.headings.blog));
        section.append(el("p", "notice", data.blog.empty));
        return section;
    }

    function renderNewsletter(data) {
        if (!data.newsletter || !data.newsletter.message) return document.createDocumentFragment();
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
            if (item.href === "#skills" && !(data.skills || []).length) return false;
            if (item.href === "#experience" && !(data.experience || []).length) return false;
            if (item.href === "#blog" && !data.blog) return false;
            if (item.href === "#contact" && !(data.contact || []).length) return false;
            return true;
        });
    }

    function skillList(skills, hidden) {
        var list = el("ul", "skill_list");
        if (hidden) list.setAttribute("aria-hidden", "true");
        skills.forEach(function (skill) {
            list.append(el("li", "skill_badge", skill));
        });
        return list;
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

    function displayedAge(data) {
        var manual = data.age;
        if (typeof data.birthDate !== "string") return manual;
        var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data.birthDate);
        if (!match) return manual;
        var year = Number(match[1]);
        var month = Number(match[2]);
        var day = Number(match[3]);
        var born = new Date(year, month - 1, day);
        if (born.getFullYear() !== year || born.getMonth() !== month - 1 || born.getDate() !== day) return manual;
        var today = new Date();
        var age = today.getFullYear() - year;
        var hadBirthday = today.getMonth() > born.getMonth() || (today.getMonth() === born.getMonth() && today.getDate() >= born.getDate());
        if (!hadBirthday) age -= 1;
        if (age < 0 || age > 120) return manual;
        return age;
    }

    function displayedYears(data) {
        var start = data.experienceSinceYear;
        var now = new Date().getFullYear();
        if (!Number.isInteger(start) || start < 1900 || start > now) return null;
        return now - start;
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
