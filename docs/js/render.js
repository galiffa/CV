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
        content.replaceChildren(renderProfile(data), renderActivity(data), renderProjects(data), renderSkills(data), renderExperience(data), renderShowcase(data), renderEducation(data), renderBlog(data), renderNewsletter(data), renderContact(data));
        if (footer) footer.replaceChildren(renderFooter(data));
        wirePrint();
        wireSkillsMarquee();
        wireActivity(data);
        wireAchievementToasts();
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

        var portrait = el("div", "avatar-wrap");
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
        portrait.append(photo);
        var rank = steamRank(data);
        if (rank) portrait.append(levelBadge(rank));

        var copy = el("div", "profile_header_content");
        var name = el("div", "profile_name");
        name.append(el("h1", null, data.name));
        if (data.tagline) name.append(el("p", "tagline", data.tagline));
        if (data.location) {
            var location = el("p", "profile_location");
            location.append(flagIcon());
            location.append(document.createTextNode(data.location));
            name.append(location);
        }
        if (data.about) name.append(el("p", "about", data.about));
        copy.append(name);

        var stats = el("dl", "profile_stats");
        if (data.age != null && data.age !== "") stats.append(stat("Age", String(data.age)));
        var years = displayedYears(data);
        if (years !== null) stats.append(stat("Years Experience", String(years)));
        var projectCount = (data.projects || []).length;
        if (projectCount) stats.append(stat("Projects", String(projectCount)));
        var achievementCount = (data.showcase || []).length;
        if (achievementCount) stats.append(stat("Achievements", String(achievementCount)));
        if (stats.childNodes.length) copy.append(stats);

        if (rank) copy.append(xpMeter(rank));

        section.append(portrait, copy);

        var side = profileSide(data);
        if (side) section.append(side);
        return section;
    }

    function profileSide(data) {
        var side = el("div", "profile_header_side");
        if (data.status) {
            var status = el("p", "status");
            var dot = el("span", "status-dot");
            dot.setAttribute("aria-hidden", "true");
            status.append(dot);
            status.append(document.createTextNode(data.status));
            side.append(status);
        }

        var actions = el("div", "profile_actions");
        if (data.resume && safeUrl(data.resume.href)) {
            var resume = link(data.resume.href, "Resume PDF", "profile_action is-primary");
            resume.setAttribute("download", "");
            actions.append(resume);
        }
        ["GitHub", "LinkedIn"].forEach(function (label) {
            var item = (data.contact || []).find(function (entry) {
                return entry && entry.label === label && safeUrl(entry.href);
            });
            if (item) actions.append(link(item.href, label, "profile_action"));
        });
        if (actions.childNodes.length) side.append(actions);
        return side.childNodes.length ? side : null;
    }

    function flagIcon() {
        var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 18 12");
        svg.setAttribute("class", "profile_flag");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        [["#c8a83c", 0], ["#3f7d4e", 4], ["#a8443c", 8]].forEach(function (stripe) {
            var rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute("x", "0");
            rect.setAttribute("y", String(stripe[1]));
            rect.setAttribute("width", "18");
            rect.setAttribute("height", "4");
            rect.setAttribute("fill", stripe[0]);
            svg.appendChild(rect);
        });
        return svg;
    }

    function steamRank(data) {
        var start = parseMonth(data.experienceSince);
        var today = currentMonth();
        if (!start) return null;
        var months = monthIndex(today) - monthIndex(start) + 1;
        if (months < 1) return null;
        var perLevel = 4;
        var level = Math.floor((months - 1) / perLevel) + 1;
        var into = (months - 1) % perLevel;
        return {
            level: level,
            progress: into / perLevel,
            label: "Level " + level
        };
    }

    function levelBadge(rank) {
        var badge = el("div", "level_badge");
        badge.setAttribute("aria-label", rank.label);
        badge.append(el("span", "level_badge_value", String(rank.level)));
        return badge;
    }

    function xpMeter(rank) {
        var wrap = el("div", "xp_meter");
        var caption = el("p", "xp_meter_label");
        caption.append(el("span", null, rank.label));
        caption.append(el("span", null, Math.round(rank.progress * 100) + "% XP"));
        var bar = el("span", "xp_meter_bar");
        bar.setAttribute("aria-hidden", "true");
        var fill = el("span", "xp_meter_fill");
        fill.style.setProperty("width", Math.round(rank.progress * 100) + "%");
        bar.append(fill);
        wrap.append(caption, bar);
        return wrap;
    }

    function renderActivity(data) {
        if (!sectionOn(data.activity) || !githubUser(data)) return document.createDocumentFragment();
        var section = el("section", "main_section panel activity_panel");
        section.id = "activity";
        section.hidden = true;
        section.append(el("h2", "section_header", data.headings.activity || "Recent Activity"));
        var playing = el("p", "activity_playing");
        playing.hidden = true;
        section.append(playing);
        var list = el("ol", "activity_list");
        section.append(list);
        return section;
    }

    function renderSkills(data) {
        var skills = namedSkills(data.skills);
        if (!skills.length) return document.createDocumentFragment();

        var section = el("section", "main_section panel skills_panel");
        section.id = "skills";
        section.setAttribute("aria-label", data.headings.skills);

        var toolbar = el("div", "skills_toolbar");
        toolbar.append(el("h2", "section_header", data.headings.skills));
        var pause = el("button", "marquee-pause", "Pause");
        pause.type = "button";
        pause.setAttribute("aria-pressed", "false");
        pause.setAttribute("aria-controls", "skills-marquee");
        toolbar.append(pause);
        section.append(toolbar);
        section.append(skillLegend(skills));

        var marquee = el("div", "skills_marquee");
        marquee.id = "skills-marquee";
        skillRows(skills).forEach(function (rowSkills, index) {
            marquee.append(skillRow(rowSkills, index));
        });
        section.append(marquee);

        pause.addEventListener("click", function () {
            var paused = marquee.classList.toggle("is-paused");
            pause.setAttribute("aria-pressed", paused ? "true" : "false");
            pause.textContent = paused ? "Play" : "Pause";
        });
        return section;
    }

    function namedSkills(skills) {
        return (skills || []).filter(function (skill) {
            return !!skillName(skill);
        });
    }

    function skillRows(skills) {
        if (skills.length < 6) return [skills];
        var rows = [[], []];
        skills.forEach(function (skill, index) {
            rows[index % 2].push(skill);
        });
        return rows;
    }

    function skillRow(skills, index) {
        var row = el("div", "marquee_row");
        row.setAttribute("data-row", String(index));
        var track = el("div", "marquee_track");
        track.append(skillList(skills, false));
        track.append(skillList(skills, true));
        row.append(track);
        return row;
    }

    function skillList(skills, hidden) {
        var list = el("ul", "skill_list");
        if (hidden) list.setAttribute("aria-hidden", "true");
        skills.forEach(function (skill) {
            list.append(skillChip(skill));
        });
        return list;
    }

    function skillChip(skill) {
        var name = skillName(skill);
        var level = skillLevel(skill);
        var chip = el("li", "skill_badge");
        var category = skillCategory(skill);
        if (category) chip.setAttribute("data-category", category);
        chip.append(el("span", "skill_badge_name", name));
        if (level) chip.append(el("span", "skill_level", "Lv. " + level));
        return chip;
    }

    function skillCategory(skill) {
        if (!skill || typeof skill === "string") return "";
        return typeof skill.category === "string" ? skill.category : "";
    }

    function skillLegend(skills) {
        var seen = {};
        var list = el("ul", "skill_legend");
        skills.forEach(function (skill) {
            var category = skillCategory(skill);
            if (!category || seen[category]) return;
            seen[category] = true;
            var item = el("li", "skill_legend_item", category);
            item.setAttribute("data-category", category);
            list.append(item);
        });
        return list;
    }

    function wireSkillsMarquee() {
        var marquee = document.getElementById("skills-marquee");
        if (!marquee) return;

        function fill() {
            marquee.querySelectorAll(".marquee_row").forEach(fillMarqueeRow);
        }

        fill();
        window.addEventListener("resize", fill);
        if (window.matchMedia) {
            var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
            if (motion.addEventListener) motion.addEventListener("change", fill);
            else if (motion.addListener) motion.addListener(fill);
        }
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(fill).catch(function () {});
        }
    }

    function fillMarqueeRow(row) {
        var track = row.querySelector(".marquee_track");
        var lists = track ? track.querySelectorAll(".skill_list") : [];
        if (!track || lists.length < 2) return;

        var source = lists[0];
        var clone = lists[1];
        if (!source._skillNodes) {
            source._skillNodes = Array.prototype.map.call(source.children, function (node) {
                return node.cloneNode(true);
            });
        }

        var originals = source._skillNodes;
        if (!originals.length) return;

        replaceSkillNodes(source, originals);
        if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            var guard = 0;
            while (source.scrollWidth < row.clientWidth && guard < 8) {
                originals.forEach(function (node) {
                    source.append(node.cloneNode(true));
                });
                guard += 1;
            }
        }

        replaceSkillNodes(clone, Array.prototype.map.call(source.children, function (node) {
            return node.cloneNode(true);
        }));
    }

    function replaceSkillNodes(list, nodes) {
        list.replaceChildren();
        nodes.forEach(function (node) {
            list.append(node.cloneNode(true));
        });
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
            card.append(projectArt(project));
            var body = el("div", "project_body");
            var title = el("h3", null, project.name);
            body.append(title);
            if (project.year) body.append(el("p", "project_year", project.year));
            if (project.summary) body.append(el("p", "project_summary", project.summary));
            if (project.tags && project.tags.length) {
                var tags = el("ul", "tag-list");
                project.tags.forEach(function (tag) {
                    tags.append(el("li", null, tag));
                });
                body.append(tags);
            }
            if (project.status) body.append(el("p", "project_status", project.status));
            else if (project.links && project.links.length) {
                var row = el("div", "project_links");
                project.links.forEach(function (item, index) {
                    row.append(link(item.href, item.label, index === 0 ? "button" : "button-secondary"));
                });
                body.append(row);
            }
            card.append(body);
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
        var nav = (data.nav || []).slice();
        if (sectionOn(data.activity) && !nav.some(function (item) { return item.href === "#activity"; })) {
            nav.splice(Math.min(1, nav.length), 0, { label: "Activity", href: "#activity" });
        }
        return nav.filter(function (item) {
            if (item.href === "#projects" && !(data.projects || []).length) return false;
            if (item.href === "#activity" && (!sectionOn(data.activity) || !githubUser(data))) return false;
            if (item.href === "#achievements" && !(data.showcase || []).length) return false;
            if (item.href === "#skills" && !(data.skills || []).length) return false;
            if (item.href === "#experience" && !(data.experience || []).length) return false;
            if (item.href === "#education" && !(data.education || []).length) return false;
            if (item.href === "#blog" && !sectionOn(data.blog)) return false;
            if (item.href === "#contact" && !(data.contact || []).length) return false;
            return true;
        });
    }

    function githubUser(data) {
        var value = data && data.githubUser;
        if (typeof value !== "string") return "";
        var user = value.trim();
        return /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(user) ? user : "";
    }

    function projectArt(project) {
        var art = el("div", "project_art");
        var kind = typeof project.art === "string" ? project.art : "toolkit";
        art.setAttribute("data-art", kind);
        art.setAttribute("aria-hidden", "true");
        art.append(projectIcon(kind));
        return art;
    }

    function projectIcon(kind) {
        var paths = {
            timing: "M12 5 A7 7 0 1 0 12.01 5 M12 8 V12 L15 14 M8 3 H16",
            clips: "M5 7 H15 V17 H5 Z M15 10 L20 7 V17 L15 14",
            dashboard: "M4 5 H20 V19 H4 Z M4 9 H20 M8 13 H11 M8 16 H14",
            toolkit: "M14 6 L18 10 L10 18 H6 V14 Z M13 7 L17 11"
        };
        var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("class", "project_art_icon");
        var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", paths[kind] || paths.toolkit);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "currentColor");
        path.setAttribute("stroke-width", "1.7");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        svg.appendChild(path);
        return svg;
    }

    function wireActivity(data) {
        var user = githubUser(data);
        var section = document.getElementById("activity");
        if (!sectionOn(data.activity)) return;
        if (!user || !section) return;

        var cacheKey = "cv-activity-" + user;
        setActivityNav(false);
        var cached = readActivityCache(cacheKey);
        if (cached) {
            paintActivity(section, cached);
            return;
        }

        fetch("https://api.github.com/users/" + encodeURIComponent(user) + "/events/public?per_page=10", {
            headers: { Accept: "application/vnd.github+json" }
        }).then(function (response) {
            if (!response.ok) throw new Error("activity");
            return response.json();
        }).then(function (payload) {
            var items = summarizeEvents(payload);
            writeActivityCache(cacheKey, items);
            paintActivity(section, items);
        }).catch(function () {
            hideActivity(section);
        });
    }

    function readActivityCache(key) {
        try {
            var raw = sessionStorage.getItem(key);
            if (!raw) return null;
            var parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : null;
        } catch (error) {
            return null;
        }
    }

    function writeActivityCache(key, items) {
        try {
            sessionStorage.setItem(key, JSON.stringify(items));
        } catch (error) {}
    }

    function summarizeEvents(payload) {
        if (!Array.isArray(payload)) return [];
        var items = [];
        payload.forEach(function (event) {
            if (!event || !event.repo || typeof event.repo.name !== "string") return;
            var repo = event.repo.name.split("/").pop();
            if (!repo) return;
            items.push({
                repo: repo,
                type: eventLabel(event.type),
                at: event.created_at || ""
            });
        });
        return items.slice(0, 6);
    }

    function eventLabel(type) {
        var labels = {
            PushEvent: "Pushed commits",
            CreateEvent: "Created a repository",
            PullRequestEvent: "Updated a pull request",
            IssuesEvent: "Updated an issue",
            WatchEvent: "Starred a repository",
            ForkEvent: "Forked a repository",
            ReleaseEvent: "Published a release",
            PublicEvent: "Made a repository public",
            DeleteEvent: "Deleted a branch or tag"
        };
        return labels[type] || "Updated a repository";
    }

    function paintActivity(section, items) {
        if (!items.length) {
            hideActivity(section);
            return;
        }
        var playing = section.querySelector(".activity_playing");
        var list = section.querySelector(".activity_list");
        if (!playing || !list) return;
        playing.hidden = false;
        playing.textContent = "Currently playing: " + items[0].repo;
        list.replaceChildren();
        items.forEach(function (item) {
            var row = el("li", "activity_item");
            row.append(el("span", "activity_repo", item.repo));
            row.append(el("span", "activity_type", item.type));
            row.append(el("span", "activity_time", relativeTime(item.at)));
            list.append(row);
        });
        section.hidden = false;
        setActivityNav(true);
    }

    function hideActivity(section) {
        section.hidden = true;
        setActivityNav(false);
    }

    function setActivityNav(visible) {
        document.querySelectorAll("a[href='#activity']").forEach(function (link) {
            var item = link.closest("li");
            if (item) item.hidden = !visible;
        });
    }

    function relativeTime(value) {
        var then = Date.parse(value);
        if (!then) return "";
        var delta = Math.max(0, Date.now() - then);
        var minutes = Math.round(delta / 60000);
        if (minutes < 1) return "just now";
        if (minutes < 60) return minutes + (minutes === 1 ? " min ago" : " mins ago");
        var hours = Math.round(minutes / 60);
        if (hours < 24) return hours + (hours === 1 ? " hour ago" : " hours ago");
        var days = Math.round(hours / 24);
        if (days < 30) return days + (days === 1 ? " day ago" : " days ago");
        var months = Math.round(days / 30);
        return months + (months === 1 ? " month ago" : " months ago");
    }

    function wireAchievementToasts() {
        var tiles = document.querySelectorAll("#achievements .ach_tile");
        if (!tiles.length) return;
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || !("IntersectionObserver" in window)) {
            tiles.forEach(function (tile) { tile.classList.add("is-unlocked"); });
            return;
        }

        var stack = el("div", "toast_stack");
        stack.setAttribute("aria-live", "polite");
        document.body.append(stack);
        var queue = [];
        var busy = false;
        var section = document.getElementById("achievements");

        function sectionInView() {
            if (!section) return false;
            var rect = section.getBoundingClientRect();
            return rect.bottom > 90 && rect.top < window.innerHeight - 40;
        }

        function showNext() {
            if (busy || !queue.length) return;
            if (!sectionInView()) {
                queue.length = 0;
                return;
            }
            busy = true;
            var tile = queue.shift();
            var title = tile.querySelector(".ach_title");
            var toast = el("div", "unlock_toast");
            toast.append(el("p", "unlock_toast_kicker", "Achievement unlocked"));
            toast.append(el("p", "unlock_toast_title", title ? title.textContent : "Achievement"));
            stack.append(toast);
            window.setTimeout(function () {
                toast.classList.add("is-leaving");
                window.setTimeout(function () {
                    toast.remove();
                    busy = false;
                    showNext();
                }, 280);
            }, 2600);
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var tile = entry.target;
                if (tile.classList.contains("is-unlocked")) return;
                tile.classList.add("is-unlocked");
                observer.unobserve(tile);
                queue.push(tile);
                showNext();
            });
        }, { threshold: 0.45 });

        tiles.forEach(function (tile) { observer.observe(tile); });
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
        item.append(el("dt", "stat-label", label));
        item.append(el("dd", "stat-value", value));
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
        var resolved;
        try {
            resolved = new URL(value, document.baseURI).href;
        } catch (error) {
            return;
        }
        if (!/^https?:/i.test(resolved)) return;
        page.style.setProperty("--profile-bg", "url(\"" + resolved + "\")");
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
