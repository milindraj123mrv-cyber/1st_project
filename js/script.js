/* ==========================================================================
   NIT Patna Portfolio — Interactive JavaScript
   Features:
   - Hydrates profile, socials, about, periodic skills, projects, and timeline
     from window.PORTFOLIO_DATA (js/data.js)
   - Persistent dark/light theme toggle
   - Interactive molecular lattice canvas background
   - Typing phrase cycler
   - Periodic skill filter + live element inspector
   - Project filter + accessible detail modal
   - Scroll-spy navigation, mobile menu drawer & scroll reveals
   - Contact form validation, copy-email button & toast feedback
   ========================================================================== */

(function () {
  "use strict";

  // Enable progressive reveal animations only when JS runs
  document.documentElement.classList.add("js-enabled");

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const STORAGE_THEME_KEY = "nitp-portfolio-theme";
  const STORAGE_EFFECTS_KEY = "nitp-portfolio-effects";
  const REDUCED_MOTION_MQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  function areEffectsEnabled() {
    if (REDUCED_MOTION_MQ.matches) return false;
    return document.documentElement.getAttribute("data-effects") !== "off";
  }

  /* ------------------------------------------------------------------------
     SVG Icons helper
     ------------------------------------------------------------------------ */
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34v-8H5.67v8h2.67zM7 9.19a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9.15v-4.38c0-2.34-1.25-3.43-2.92-3.43a2.52 2.52 0 0 0-2.28 1.26h-.03v-1.08h-2.56v8h2.67v-4.01c0-1.06.2-2.08 1.51-2.08 1.29 0 1.31 1.21 1.31 2.15v3.94h2.3z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>'
  };

  /* Helper to safely escape text when building HTML strings */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Profile & Sections from data.js
     ------------------------------------------------------------------------ */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  }

  function hydrateProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.department} | ${p.institute}`;

    setText("brand-symbol", p.symbol.toUpperCase());
    setText("nav-name", p.name);
    setText("hero-status", p.statusText);
    setText("hero-name", p.name);
    setText("hero-subtitle", p.heroSubtitle);
    setText("card-symbol", p.symbol);
    setText("card-name", p.name);
    const avatarEl = document.getElementById("card-avatar");
    if (avatarEl && p.avatar) {
      avatarEl.src = p.avatar;
      avatarEl.alt = p.name;
    }
    setText("card-role", `${p.club}`);
    setText("card-batch", p.batch);
    setText("card-dept", p.department);
    setText("card-year", p.year);
    setText("card-location", p.location);
    setText("footer-name", p.name);
    setText("current-year", String(new Date().getFullYear()));

    // Contact email links
    const emailEl = document.getElementById("contact-email");
    const mailtoBtn = document.getElementById("mailto-btn");
    if (emailEl) {
      emailEl.textContent = p.email;
      emailEl.href = `mailto:${p.email}`;
    }
    if (mailtoBtn) {
      mailtoBtn.href = `mailto:${p.email}`;
    }

    // Hero social pills
    const heroSocials = document.getElementById("hero-socials");
    if (heroSocials) {
      heroSocials.innerHTML = data.socials
        .map((s) => {
          const isMail = s.url.startsWith("mailto:");
          const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
          return `<a class="social-pill" href="${escapeHTML(s.url)}"${attrs}>${ICONS[s.icon] || ICONS.external}<span>${escapeHTML(s.label)}</span></a>`;
        })
        .join("");
    }

    // Contact social list
    const contactSocials = document.getElementById("contact-socials");
    if (contactSocials) {
      contactSocials.innerHTML = data.socials
        .map((s) => {
          const isMail = s.url.startsWith("mailto:");
          const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
          return `
            <a class="social-item" href="${escapeHTML(s.url)}"${attrs}>
              <span class="social-item-left">${ICONS[s.icon] || ICONS.external}<span>${escapeHTML(s.label)}</span></span>
              <span class="social-handle">${escapeHTML(s.handle)}</span>
            </a>
          `;
        })
        .join("");
    }
  }

  function hydrateAbout() {
    const copyEl = document.getElementById("about-copy");
    if (copyEl) {
      const paras = data.about.paragraphs.map((p) => `<p>${p}</p>`).join("");
      const quote = data.about.quote
        ? `<blockquote class="about-quote">&ldquo;${escapeHTML(data.about.quote)}&rdquo;</blockquote>`
        : "";
      copyEl.innerHTML = paras + quote;
    }

    const factsEl = document.getElementById("about-facts");
    if (factsEl) {
      factsEl.innerHTML = data.about.facts
        .map((f) => {
          if (f.logo) {
            return `
              <div class="fact-card">
                <div class="fact-card-inner">
                  <div>
                    <p class="fact-label">${escapeHTML(f.label)}</p>
                    <p class="fact-value">${escapeHTML(f.value)}</p>
                    <p class="fact-sub">${escapeHTML(f.sub)}</p>
                  </div>
                  <img src="${escapeHTML(f.logo)}" alt="${escapeHTML(f.logoAlt || f.value)}" class="fact-logo${f.logoRound ? " round" : ""}" loading="lazy" />
                </div>
              </div>
            `;
          }
          return `
            <div class="fact-card">
              <p class="fact-label">${escapeHTML(f.label)}</p>
              <p class="fact-value">${escapeHTML(f.value)}</p>
              <p class="fact-sub">${escapeHTML(f.sub)}</p>
            </div>
          `;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     2. Periodic Skills Grid + Inspector
     ------------------------------------------------------------------------ */
  let activeSkillNum = data.skills[0] ? data.skills[0].num : null;

  function updateSkillInspector(skill) {
    if (!skill) return;
    activeSkillNum = skill.num;
    setText("insp-num", skill.num);
    setText("insp-sym", skill.symbol);
    setText("insp-name", skill.name);
    setText("insp-cat", skill.categoryLabel);
    setText("insp-level", skill.level);
    setText("insp-desc", skill.description);

    document.querySelectorAll(".skill-tile").forEach((tile) => {
      tile.classList.toggle("active", tile.dataset.num === skill.num);
      tile.setAttribute("aria-pressed", tile.dataset.num === skill.num ? "true" : "false");
    });
  }

  function renderSkills(filter) {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? data.skills
        : data.skills.filter((s) => s.category === filter);

    grid.innerHTML = list
      .map(
        (s) => `
          <button
            type="button"
            class="skill-tile${s.num === activeSkillNum ? " active" : ""}"
            data-num="${escapeHTML(s.num)}"
            data-category="${escapeHTML(s.category)}"
            aria-pressed="${s.num === activeSkillNum ? "true" : "false"}"
          >
            <span class="tile-top">
              <span class="tile-num">${escapeHTML(s.num)}</span>
              <span>${escapeHTML(s.categoryLabel)}</span>
            </span>
            <span class="tile-sym">${escapeHTML(s.symbol)}</span>
            <span>
              <span class="tile-name" style="display:block">${escapeHTML(s.name)}</span>
              <span class="tile-level" style="display:block">${escapeHTML(s.level)}</span>
            </span>
          </button>
        `
      )
      .join("");

    // Select first visible skill if current active isn't in filtered view
    const visibleActive = list.find((s) => s.num === activeSkillNum) || list[0];
    if (visibleActive) updateSkillInspector(visibleActive);

    grid.querySelectorAll(".skill-tile").forEach((tile) => {
      const skill = data.skills.find((s) => s.num === tile.dataset.num);
      tile.addEventListener("click", () => updateSkillInspector(skill));
    });
  }

  function setupSkillFilters() {
    const container = document.getElementById("skill-filters");
    if (!container) return;

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderSkills(btn.dataset.filter);
      });
    });

    renderSkills("all");
  }

  /* ------------------------------------------------------------------------
     3. Projects Grid + Accessible Modal
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function renderProjects(filter) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = list
      .map((p) => {
        const isLocalLive = p.liveUrl && !p.liveUrl.startsWith("http") && !p.liveUrl.startsWith("#");
        const previewInner = `
          <div class="preview-grid" aria-hidden="true"></div>
          <span class="preview-chip">${escapeHTML(p.previewChip)}</span>
          <span class="project-preview-label">${escapeHTML(p.previewLabel)}</span>
          ${p.openOnPreviewClick ? `<span class="preview-run-hint">${escapeHTML(p.liveLabel || "Run Online")} &rarr;</span>` : ""}
        `;
        const previewHTML = p.openOnPreviewClick
          ? `<a href="${escapeHTML(p.liveUrl)}" class="project-preview ${escapeHTML(p.previewTheme)}" aria-label="Run ${escapeHTML(p.title)} online">${previewInner}</a>`
          : `<div class="project-preview ${escapeHTML(p.previewTheme)}">${previewInner}</div>`;
        const runBtnHTML = isLocalLive
          ? `<a class="btn btn-primary btn-sm" href="${escapeHTML(p.liveUrl)}">${escapeHTML(p.liveLabel || "Run Online")}</a>`
          : "";
        const detailsBtnClass = isLocalLive ? "btn btn-secondary btn-sm" : "btn btn-primary btn-sm";

        return `
          <article class="project-card">
            ${previewHTML}
            <div class="project-body">
              <div class="project-meta">
                <span class="project-category">${escapeHTML(p.categoryLabel)}</span>
                <span class="project-year">${escapeHTML(p.year)}</span>
              </div>
              <h3 class="project-title">${
                p.openOnPreviewClick
                  ? `<a href="${escapeHTML(p.liveUrl)}">${escapeHTML(p.title)}</a>`
                  : escapeHTML(p.title)
              }</h3>
              <p class="project-desc">${escapeHTML(p.shortDesc)}</p>
              <div class="tag-list">
                ${p.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
              </div>
              <div class="project-actions">
                ${runBtnHTML}
                <button type="button" class="${detailsBtnClass}" data-open-project="${escapeHTML(p.id)}">
                  View Details
                </button>
                <a class="btn btn-ghost btn-sm" href="${escapeHTML(p.codeUrl)}" target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = data.projects.find((p) => p.id === btn.dataset.openProject);
        if (proj) openProjectModal(proj, btn);
      });
    });
  }

  function setupProjectFilters() {
    const container = document.getElementById("project-filters");
    if (!container) return;

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderProjects(btn.dataset.filter);
      });
    });

    renderProjects("all");
  }

  function openProjectModal(proj, triggerEl) {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    lastFocusedEl = triggerEl || document.activeElement;

    setText("modal-category", `${proj.categoryLabel} · ${proj.year}`);
    setText("modal-title", proj.title);
    setText("modal-summary", proj.summary);

    const preview = document.getElementById("modal-preview");
    if (preview) {
      preview.className = `modal-preview ${proj.previewTheme}`;
      preview.innerHTML = `
        <div class="preview-grid" aria-hidden="true"></div>
        <span class="preview-chip">${escapeHTML(proj.previewChip)}</span>
        <span class="project-preview-label">${escapeHTML(proj.previewLabel)}</span>
      `;
    }

    const listEl = document.getElementById("modal-highlights");
    if (listEl) {
      listEl.innerHTML = proj.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("");
    }

    const schemaWrap = document.getElementById("modal-schema-wrap");
    const schemaTitle = document.getElementById("modal-schema-title");
    const schemaEl = document.getElementById("modal-schema");
    if (schemaWrap && schemaEl) {
      if (proj.schema) {
        if (schemaTitle && proj.schemaTitle) schemaTitle.textContent = proj.schemaTitle;
        schemaEl.textContent = proj.schema;
        schemaWrap.hidden = false;
      } else {
        schemaEl.textContent = "";
        schemaWrap.hidden = true;
      }
    }

    const tagsEl = document.getElementById("modal-tags");
    if (tagsEl) {
      tagsEl.innerHTML = proj.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("");
    }

    const liveBtn = document.getElementById("modal-live");
    const codeBtn = document.getElementById("modal-code");
    if (liveBtn) {
      liveBtn.href = proj.liveUrl;
      liveBtn.textContent = proj.liveLabel || "Live Demo";
      if (proj.liveUrl.startsWith("#") || !proj.liveUrl.startsWith("http")) {
        liveBtn.removeAttribute("target");
      } else {
        liveBtn.setAttribute("target", "_blank");
      }
    }
    if (codeBtn) {
      codeBtn.href = proj.codeUrl;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function setupModalEvents() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    const liveBtn = document.getElementById("modal-live");
    if (liveBtn) {
      liveBtn.addEventListener("click", () => {
        if (liveBtn.getAttribute("href").startsWith("#")) {
          closeProjectModal();
        }
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* ------------------------------------------------------------------------
     4. Journey Timeline
     ------------------------------------------------------------------------ */
  function hydrateTimeline() {
    const timeline = document.getElementById("timeline");
    if (!timeline) return;

    timeline.innerHTML = data.timeline
      .map((item) => {
        const mediaHTML =
          item.images && item.images.length
            ? `
              <div class="timeline-media${item.images.length > 1 ? " cols-2" : ""}">
                ${item.images
                  .map(
                    (img) => `
                      <figure class="timeline-figure">
                        <button
                          type="button"
                          class="timeline-img-btn"
                          data-lightbox-src="${escapeHTML(img.src)}"
                          data-lightbox-alt="${escapeHTML(img.alt)}"
                          data-lightbox-caption="${escapeHTML(img.caption)}"
                          aria-label="View full photo: ${escapeHTML(img.caption)}"
                        >
                          <img
                            src="${escapeHTML(img.src)}"
                            alt="${escapeHTML(img.alt)}"
                            class="timeline-img${img.contain ? " contain" : ""}${img.logo ? " logo" : ""}${img.round ? " round" : ""}"
                            loading="lazy"
                          />
                        </button>
                        <figcaption class="timeline-caption">
                          <span>${escapeHTML(img.caption)}</span>
                          ${
                            img.videoUrl
                              ? `<a href="${escapeHTML(img.videoUrl)}" class="timeline-video-link" target="_blank" rel="noopener noreferrer" aria-label="Watch ${escapeHTML(img.caption)} on YouTube">&#9654; ${escapeHTML(img.videoLabel || "Watch Tour")}</a>`
                              : ""
                          }
                        </figcaption>
                      </figure>
                    `
                  )
                  .join("")}
              </div>
            `
            : "";

        const certPamphletHTML = item.certificateGroup
          ? `
              <button
                type="button"
                class="cert-pamphlet"
                data-open-certs="${escapeHTML(item.certificateGroup.id)}"
                aria-label="Open certificates from ${escapeHTML(item.certificateGroup.school)}"
              >
                <span class="cert-pamphlet-left">
                  <span class="cert-pamphlet-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="8" r="5"></circle>
                      <path d="M8.5 12.5 7 21l5-3 5 3-1.5-8.5"></path>
                    </svg>
                  </span>
                  <span>
                    <span class="cert-pamphlet-title">${escapeHTML(item.certificateGroup.buttonTitle || "Certificates & Achievements")}</span>
                    <span class="cert-pamphlet-meta">${escapeHTML(item.certificateGroup.pill)}</span>
                  </span>
                </span>
                <span class="cert-pamphlet-cta">View All &rarr;</span>
              </button>
            `
          : "";

        return `
          <li class="timeline-item${item.upcoming ? " upcoming" : ""}">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="timeline-card">
              <div class="timeline-top">
                <span class="timeline-date">${escapeHTML(item.date)}</span>
                <span class="timeline-badge">${escapeHTML(item.badge)}</span>
              </div>
              <h3 class="timeline-title">${escapeHTML(item.title)}</h3>
              <p class="timeline-org">${escapeHTML(item.org)}</p>
              <p class="timeline-desc">${escapeHTML(item.description)}</p>
              ${mediaHTML}
              ${certPamphletHTML}
            </div>
          </li>
        `;
      })
      .join("");

    timeline.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(
          btn.dataset.lightboxSrc,
          btn.dataset.lightboxAlt,
          btn.dataset.lightboxCaption,
          btn
        );
      });
    });

    timeline.querySelectorAll("[data-open-certs]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const groupItem = data.timeline.find(
          (t) => t.certificateGroup && t.certificateGroup.id === btn.dataset.openCerts
        );
        if (groupItem && groupItem.certificateGroup) {
          openCertsModal(groupItem.certificateGroup, btn);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     School Certificates Viewer Modal (Grouped Class-Wise)
     ------------------------------------------------------------------------ */
  let lastCertsTrigger = null;

  function renderCertGroups(group, activeClass) {
    const bodyEl = document.getElementById("certs-modal-body");
    if (!bodyEl) return;

    const filtered =
      activeClass === "all"
        ? group.items
        : group.items.filter((c) => c.classLabel === activeClass);

    // Group in preserved class order
    const grouped = new Map();
    filtered.forEach((cert) => {
      if (!grouped.has(cert.classLabel)) grouped.set(cert.classLabel, []);
      grouped.get(cert.classLabel).push(cert);
    });

    bodyEl.innerHTML = Array.from(grouped.entries())
      .map(
        ([cls, items]) => `
          <section class="certs-class-group">
            <h4 class="certs-class-heading">
              <span>${escapeHTML(cls)} &middot; ${escapeHTML(items[0].session)}</span>
              <span>${items.length} ${escapeHTML(items.length === 1 ? (group.unitSingular || "Certificate") : (group.unitPlural || "Certificates"))}</span>
            </h4>
            <div class="certs-grid">
              ${items
                .map(
                  (c) => `
                    <article class="cert-card">
                      <button
                        type="button"
                        class="cert-thumb-btn"
                        data-cert-zoom="${escapeHTML(c.src)}"
                        data-cert-caption="${escapeHTML(`${c.title} — ${c.award} (${c.classLabel}, ${c.date})`)}"
                        aria-label="View full image: ${escapeHTML(c.title)}"
                      >
                        <img src="${escapeHTML(c.src)}" alt="${escapeHTML(c.title)}" class="cert-thumb${c.contain ? " contain" : ""}" loading="lazy" />
                      </button>
                      <div class="cert-card-body">
                        <span class="cert-award">${escapeHTML(c.award)}</span>
                        <h5 class="cert-title">${escapeHTML(c.title)}</h5>
                        <p class="cert-meta">${escapeHTML(c.issuer)} &middot; ${escapeHTML(c.date)}</p>
                      </div>
                    </article>
                  `
                )
                .join("")}
            </div>
          </section>
        `
      )
      .join("");

    bodyEl.querySelectorAll("[data-cert-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(
          btn.dataset.certZoom,
          btn.dataset.certCaption,
          btn.dataset.certCaption,
          btn,
          false
        );
      });
    });
  }

  function openCertsModal(group, triggerEl) {
    const modal = document.getElementById("certs-modal");
    const filterBar = document.getElementById("certs-filter-bar");
    const closeBtn = document.getElementById("certs-modal-close");
    if (!modal || !filterBar) return;

    lastCertsTrigger = triggerEl || document.activeElement;
    setText("certs-modal-kicker", group.kicker || `${group.items.length} Certificates · Class-Wise`);
    setText("certs-modal-title", group.school);
    setText("certs-modal-sub", group.subtitle);

    const classes = Array.from(new Set(group.items.map((c) => c.classLabel)));
    filterBar.innerHTML = [
      `<button type="button" class="filter-btn active" role="tab" aria-selected="true" data-cert-filter="all">All (${group.items.length})</button>`,
      ...classes.map((cls) => {
        const count = group.items.filter((c) => c.classLabel === cls).length;
        return `<button type="button" class="filter-btn" role="tab" aria-selected="false" data-cert-filter="${escapeHTML(cls)}">${escapeHTML(cls)} (${count})</button>`;
      })
    ].join("");

    filterBar.querySelectorAll("[data-cert-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBar.querySelectorAll("[data-cert-filter]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderCertGroups(group, btn.dataset.certFilter);
      });
    });

    renderCertGroups(group, "all");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeCertsModal() {
    const modal = document.getElementById("certs-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastCertsTrigger && typeof lastCertsTrigger.focus === "function") {
      lastCertsTrigger.focus();
    }
  }

  function setupCertsModal() {
    const modal = document.getElementById("certs-modal");
    const closeBtn = document.getElementById("certs-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeCertsModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeCertsModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        // If lightbox is open on top of certificates modal, close lightbox first!
        const lb = document.getElementById("image-lightbox");
        if (lb && !lb.hidden) return;
        closeCertsModal();
      }
    });
  }

  let lastLightboxTrigger = null;
  let exprTimers = [];

  function clearExpressionTimers() {
    exprTimers.forEach((id) => clearTimeout(id));
    exprTimers = [];
  }

  function resetExpressionLayers() {
    clearExpressionTimers();
    const blinkEl = document.getElementById("lightbox-blink");
    if (blinkEl) {
      blinkEl.classList.remove("show");
      blinkEl.hidden = true;
    }
  }

  function playProfileExpression() {
    const blinkEl = document.getElementById("lightbox-blink");
    if (!blinkEl) return;
    if (!areEffectsEnabled()) return;

    clearExpressionTimers();
    blinkEl.classList.remove("show");
    blinkEl.hidden = false;

    // Natural quick eye blink (close → open)
    exprTimers.push(
      setTimeout(() => {
        blinkEl.classList.add("show");
      }, 420),
      setTimeout(() => {
        blinkEl.classList.remove("show");
      }, 640)
    );
  }

  function openLightbox(src, alt, caption, triggerEl, animateExpression) {
    const lb = document.getElementById("image-lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const replayBtn = document.getElementById("lightbox-replay-btn");
    if (!lb || !img || !cap) return;

    resetExpressionLayers();
    lastLightboxTrigger = triggerEl || document.activeElement;
    img.src = src;
    img.alt = alt || caption || "";
    cap.textContent = caption || "";
    if (replayBtn) replayBtn.hidden = !animateExpression || !areEffectsEnabled();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();

    if (animateExpression) {
      playProfileExpression();
    }
  }

  function closeLightbox() {
    const lb = document.getElementById("image-lightbox");
    if (!lb || lb.hidden) return;
    resetExpressionLayers();
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
      lastLightboxTrigger.focus();
    }
    // Keep body scroll locked if certificates modal is still open underneath
    const certsModal = document.getElementById("certs-modal");
    if (certsModal && !certsModal.hidden) {
      document.body.style.overflow = "hidden";
    }
  }

  function setupLightbox() {
    const lb = document.getElementById("image-lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    const replayBtn = document.getElementById("lightbox-replay-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (replayBtn) replayBtn.addEventListener("click", playProfileExpression);
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }
    const avatarBtn = document.getElementById("card-avatar-btn");
    if (avatarBtn) {
      avatarBtn.addEventListener("click", () => {
        const p = data.profile;
        openLightbox(
          p.avatar || "assets/profile.jpg",
          p.name,
          `${p.name} — ${p.institute} · ${p.department}`,
          avatarBtn,
          true
        );
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     5. Theme Toggle (Dark / Light)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  let isReacting = false;

  function drawHexagon(ctx, x, y, r, angle) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = angle + (i * Math.PI) / 3;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }

  function runChemicalThemeTransition(nextTheme, originBtn) {
    const overlay = document.getElementById("reaction-overlay");
    const wave = document.getElementById("reaction-wave");
    const canvas = document.getElementById("reaction-canvas");
    const badge = document.getElementById("reaction-badge");
    const prefersReduced = !areEffectsEnabled();

    const persistTheme = (theme) => {
      applyTheme(theme);
      try {
        localStorage.setItem(STORAGE_THEME_KEY, theme);
      } catch (_) {
        // Ignore storage errors in restricted environments
      }
    };

    if (!overlay || !wave || !canvas || prefersReduced) {
      persistTheme(nextTheme);
      return;
    }

    if (isReacting) return;
    isReacting = true;

    const rect = originBtn.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxRadius = Math.hypot(Math.max(ox, vw - ox), Math.max(oy, vh - oy)) + 40;

    // Configure overlay direction & reaction equation badge
    const isToLight = nextTheme === "light";
    overlay.classList.remove("to-light", "to-dark", "fading", "active");
    overlay.classList.add(isToLight ? "to-light" : "to-dark");
    overlay.style.setProperty("--rx", `${ox}px`);
    overlay.style.setProperty("--ry", `${oy}px`);
    if (badge) {
      badge.textContent = isToLight
        ? "ΔH < 0  ·  Exothermic Glow  →  Light Mode"
        : "ΔH > 0  ·  Endothermic Shift  →  Dark Mode";
    }

    // Prepare canvas for effervescent bubbles & hexagonal rings
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = isToLight
      ? ["245, 158, 11", "217, 119, 6", "13, 148, 136", "251, 191, 36"]
      : ["45, 212, 191", "20, 184, 166", "56, 189, 248", "94, 234, 212"];

    const particles = [];
    // Radial reagent bubbles & sparks bursting from the toggle button
    for (let i = 0; i < 42; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.6 + Math.random() * 8.5;
      particles.push({
        type: i % 5 === 0 ? "hex" : "bubble",
        x: ox + (Math.random() - 0.5) * 20,
        y: oy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isToLight ? 1.2 : 0.4),
        r: i % 5 === 0 ? 10 + Math.random() * 14 : 3 + Math.random() * 9,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.08,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.012 + Math.random() * 0.012
      });
    }
    // Floating ambient bubbles rising across the viewport
    for (let i = 0; i < 24; i++) {
      particles.push({
        type: i % 4 === 0 ? "hex" : "bubble",
        x: Math.random() * vw,
        y: vh * (0.25 + Math.random() * 0.8),
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(1.8 + Math.random() * 3.4),
        r: i % 4 === 0 ? 9 + Math.random() * 16 : 3 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.05,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.014 + Math.random() * 0.012
      });
    }

    // Start clip-path expansion from toggle button
    wave.style.transition = "none";
    wave.style.clipPath = `circle(0px at ${ox}px ${oy}px)`;
    wave.style.opacity = "0.94";
    overlay.hidden = false;

    // Force reflow so browser animates from 0px
    void wave.offsetWidth;
    wave.style.transition = "clip-path 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease";
    wave.style.clipPath = `circle(${maxRadius}px at ${ox}px ${oy}px)`;
    overlay.classList.add("active");

    // Flip actual theme midway through the reaction wave
    setTimeout(() => {
      persistTheme(nextTheme);
    }, 310);

    // Animate particles
    const startTime = performance.now();
    const duration = 960;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      ctx.clearRect(0, 0, vw, vh);

      // Subtle concentric reagent shock ring
      if (progress < 0.72) {
        const ringR = maxRadius * (progress / 0.72) * 0.92;
        const ringAlpha = (1 - progress / 0.72) * 0.42;
        ctx.strokeStyle = isToLight
          ? `rgba(245, 158, 11, ${ringAlpha.toFixed(3)})`
          : `rgba(45, 212, 191, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ox, oy, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Update & draw effervescent bubbles and hexagonal rings
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy *= 0.985;
        p.rot += p.vrot;
        p.life -= p.decay;
        if (p.life <= 0) continue;

        if (p.type === "hex") {
          ctx.strokeStyle = `rgba(${p.color}, ${(p.life * 0.78).toFixed(3)})`;
          ctx.lineWidth = 1.8;
          drawHexagon(ctx, p.x, p.y, p.r * (1.15 - p.life * 0.25), p.rot);
        } else {
          ctx.fillStyle = `rgba(${p.color}, ${(p.life * 0.34).toFixed(3)})`;
          ctx.strokeStyle = `rgba(${p.color}, ${(p.life * 0.85).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      if (elapsed < duration) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        overlay.hidden = true;
        overlay.classList.remove("active", "fading", "to-light", "to-dark");
        wave.style.clipPath = "";
        isReacting = false;
      }
    }

    requestAnimationFrame(step);

    // Begin smooth fade-out as wave finishes
    setTimeout(() => {
      overlay.classList.add("fading");
    }, 640);
  }

  function setupThemeToggle() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY);
    } catch (_) {
      saved = null;
    }

    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    applyTheme(initial);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        runChemicalThemeTransition(next, btn);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Summary Template -> Arrow Launch Transition
     ------------------------------------------------------------------------ */
  let isLaunchingSummary = false;

  function launchSummaryArrowTransition(href, triggerEl) {
    const overlay = document.getElementById("arrow-overlay");
    const canvas = document.getElementById("arrow-canvas");
    const prefersReduced = !areEffectsEnabled();
    if (!overlay || !canvas || prefersReduced) {
      window.location.href = href;
      return;
    }
    if (isLaunchingSummary) return;
    isLaunchingSummary = true;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = triggerEl ? triggerEl.getBoundingClientRect() : null;
    const ax = rect ? rect.left + rect.width / 2 : vw * 0.5;
    const ay = rect ? rect.top + rect.height / 2 : vh * 0.5;

    overlay.style.setProperty("--ax", `${ax}px`);
    overlay.style.setProperty("--ay", `${ay}px`);
    overlay.classList.remove("visible", "morph", "launch", "impact");
    overlay.hidden = false;
    void overlay.offsetWidth;
    overlay.classList.add("visible");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pre-generate screen crack lines & sparks for the impact moment
    const cx = vw / 2;
    const cy = vh / 2;
    const cracks = Array.from({ length: 12 }, (_, i) => {
      const baseAngle = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const pts = [{ x: cx, y: cy }];
      let r = 0;
      for (let s = 0; s < 5; s++) {
        r += 45 + Math.random() * 68;
        const jitter = (Math.random() - 0.5) * 0.18;
        pts.push({
          x: cx + Math.cos(baseAngle + jitter) * r,
          y: cy + Math.sin(baseAngle + jitter) * r
        });
      }
      return pts;
    });

    const sparks = Array.from({ length: 42 }, () => {
      const a = Math.random() * Math.PI * 2;
      const spd = 6 + Math.random() * 14;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 2 + Math.random() * 3.8,
        color: Math.random() > 0.35 ? "94, 234, 212" : "255, 255, 255",
        life: 1
      };
    });

    // Step 1: Fold summary template card into glowing arrow
    setTimeout(() => {
      overlay.classList.add("morph");
    }, 140);

    // Step 2: Pull back and fire straight into the screen
    setTimeout(() => {
      overlay.classList.add("launch");
    }, 380);

    // Step 3: Screen impact (cracks + shockwave ring + sparks + flash)
    setTimeout(() => {
      overlay.classList.add("impact");
      const impactStart = performance.now();

      function drawImpact(now) {
        const t = Math.min((now - impactStart) / 340, 1);
        ctx.clearRect(0, 0, vw, vh);

        // Shockwave ring expanding from center
        const ringR = 20 + t * Math.hypot(vw, vh) * 0.48;
        ctx.strokeStyle = `rgba(94, 234, 212, ${(1 - t).toFixed(3)})`;
        ctx.lineWidth = Math.max(2, 10 * (1 - t));
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Glass crack rays shooting outward
        const crackAlpha = Math.max(0, 0.9 - t * 0.5);
        ctx.strokeStyle = `rgba(248, 250, 252, ${crackAlpha.toFixed(3)})`;
        ctx.lineWidth = 2.1;
        cracks.forEach((pts) => {
          ctx.beginPath();
          const maxIdx = Math.max(1, Math.floor(t * pts.length));
          pts.slice(0, maxIdx + 1).forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();
        });

        // Radial spark burst
        sparks.forEach((sp) => {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.life -= 0.045;
          if (sp.life <= 0) return;
          ctx.fillStyle = `rgba(${sp.color}, ${(sp.life * 0.95).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
        });

        if (t < 1) {
          requestAnimationFrame(drawImpact);
        } else {
          window.location.href = href;
        }
      }

      requestAnimationFrame(drawImpact);
    }, 760);

    // Fallback safety redirect
    setTimeout(() => {
      window.location.href = href;
    }, 1250);
  }

  function setupSummaryLinks() {
    document.querySelectorAll('a[href="summary.html"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        launchSummaryArrowTransition(link.getAttribute("href"), link);
      });
    });

    // Reset overlay cleanly if user returns via browser Back button (bfcache)
    window.addEventListener("pageshow", () => {
      isLaunchingSummary = false;
      const overlay = document.getElementById("arrow-overlay");
      const canvas = document.getElementById("arrow-canvas");
      if (overlay) {
        overlay.hidden = true;
        overlay.classList.remove("visible", "morph", "launch", "impact");
      }
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Boundary Weather: Flood (Bottom) & Sun Shining (Top)
     ------------------------------------------------------------------------ */
  let isFlooding = false;
  let isSunShining = false;

  function triggerFloodTransition() {
    const canvas = document.getElementById("flood-canvas");
    if (!canvas || isFlooding) return;
    if (!areEffectsEnabled()) return;
    isFlooding = true;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.hidden = false;

    // Realistic horizontal spray droplets bursting ahead of the left-to-right surge
    const sprays = [];
    const streaks = Array.from({ length: 34 }, () => ({
      offsetX: Math.random() * vw,
      yRatio: Math.random(),
      len: 40 + Math.random() * 110,
      alpha: 0.08 + Math.random() * 0.16,
      thick: 1 + Math.random() * 2.2
    }));

    const startTime = performance.now();
    const duration = 2600;

    function buildWaveSurface(frontX, baseWaterTop, elapsed, layerOffset, volume) {
      const pts = [];
      const tailX = frontX - vw * 1.18;
      const startX = Math.max(-40, tailX);
      const step = 18;
      for (let x = startX; x <= frontX; x += step) {
        const distFromFront = frontX - x;
        // Steep surging front wall that gradually loses height as total water decreases
        const surgeBoost =
          distFromFront < 180
            ? Math.sin((1 - distFromFront / 180) * (Math.PI / 2)) * 95 * volume
            : distFromFront < 460
            ? (1 - (distFromFront - 180) / 280) * 95 * 0.38 * volume
            : 0;
        // Also taper the trailing tail shallower across the viewport
        const tailFade =
          x < tailX + 260 ? Math.max(0, (x - tailX) / 260) : 1;
        const localDepth = Math.max(0.18, 1 - (distFromFront / (vw * 1.35)) * 0.55);
        const chop =
          (Math.sin(x * 0.017 - elapsed * 0.011 + layerOffset) * 14 +
            Math.cos(x * 0.036 - elapsed * 0.016 + layerOffset * 1.5) * 6) *
          volume;
        const y = vh - (vh - baseWaterTop + surgeBoost + chop) * tailFade * localDepth;
        pts.push({ x, y });
      }
      return { pts, startX };
    }

    function drawSurgeLayer(frontX, baseTop, elapsed, layerOffset, fillStyle, foamAlpha, volume) {
      const { pts, startX } = buildWaveSurface(frontX, baseTop, elapsed, layerOffset, volume);
      if (pts.length < 2) return pts;

      const tip = pts[pts.length - 1];
      ctx.beginPath();
      ctx.moveTo(startX, vh);
      pts.forEach((pt) => ctx.lineTo(pt.x, pt.y));
      // Curling leading tongue moving rightward (scales down as water recedes)
      const curl = 0.3 + 0.7 * volume;
      ctx.bezierCurveTo(
        tip.x + 68 * curl,
        tip.y + 18 * curl,
        tip.x + 92 * curl,
        vh - (vh - tip.y) * 0.38,
        tip.x + 112 * curl,
        vh
      );
      ctx.lineTo(startX, vh);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      // White rushing foam crest along top & curling front
      if (foamAlpha > 0) {
        ctx.beginPath();
        pts.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.quadraticCurveTo(tip.x + 56 * curl, tip.y + 16 * curl, tip.x + 76 * curl, Math.min(vh, tip.y + 82 * curl));
        ctx.strokeStyle = `rgba(240, 249, 255, ${foamAlpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1.5, 4.2 * volume);
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.strokeStyle = `rgba(186, 230, 253, ${(foamAlpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = Math.max(3, 10 * volume);
        ctx.stroke();
      }

      return pts;
    }

    function frame(now) {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      ctx.clearRect(0, 0, vw, vh);

      // Wave wall sweeps continuously from left edge off the right edge
      const frontX = -160 + (vw * 2.38 + 320) * p;
      // Amount of water steadily decreases as the flood travels left -> right
      const volume = Math.max(0.08, 1 - Math.pow(p, 0.92) * 0.88);
      const waterDepth = vh * 0.54 * volume;
      const waterTop = vh - waterDepth;
      const exitFade = p > 0.84 ? Math.max(0, (1 - p) / 0.16) : 1;

      // Back turbulent river layer
      drawSurgeLayer(
        frontX - 65,
        waterTop - 16 * volume,
        elapsed,
        0.9,
        `rgba(14, 116, 144, ${(0.42 * exitFade * (0.4 + 0.6 * volume)).toFixed(3)})`,
        0.48 * exitFade * volume,
        volume
      );

      // Main deep murky floodwater body
      const bodyGrad = ctx.createLinearGradient(0, waterTop - 90 * volume, 0, vh);
      bodyGrad.addColorStop(0, `rgba(12, 133, 153, ${(0.72 * exitFade).toFixed(3)})`);
      bodyGrad.addColorStop(0.28, `rgba(11, 79, 108, ${(0.82 * exitFade).toFixed(3)})`);
      bodyGrad.addColorStop(0.7, `rgba(8, 47, 73, ${(0.88 * exitFade).toFixed(3)})`);
      bodyGrad.addColorStop(1, `rgba(4, 24, 38, ${(0.92 * exitFade).toFixed(3)})`);
      const mainPts = drawSurgeLayer(frontX, waterTop, elapsed, 0, bodyGrad, 0.82 * exitFade * (0.35 + 0.65 * volume), volume);

      // Subtle underwater horizontal current streaks rushing left -> right
      const tailX = frontX - vw * 1.18;
      for (const s of streaks) {
        const sx = frontX - s.offsetX - (elapsed * 0.12) % 90;
        if (sx < tailX + 80 || sx > frontX + 40) continue;
        const sy = waterTop + 20 * volume + s.yRatio * Math.max(12, vh - waterTop - 24 * volume);
        if (sy > vh - 4) continue;
        ctx.strokeStyle = `rgba(224, 242, 254, ${(s.alpha * exitFade * volume).toFixed(3)})`;
        ctx.lineWidth = s.thick;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + s.len, sy + Math.sin(elapsed * 0.01 + s.offsetX) * 4);
        ctx.stroke();
      }

      // Emit foam spray droplets tapering down as water volume drops
      const sprayCount = Math.round(6 * volume);
      if (mainPts.length > 0 && sprayCount > 0 && frontX > -40 && frontX < vw + 120) {
        const tip = mainPts[mainPts.length - 1];
        for (let i = 0; i < sprayCount; i++) {
          sprays.push({
            x: tip.x + Math.random() * 58 * volume,
            y: tip.y + Math.random() * 48 * volume,
            vx: (4 + Math.random() * 9) * (0.45 + 0.55 * volume),
            vy: -(2.5 + Math.random() * 7.5) * (0.4 + 0.6 * volume),
            r: (1.5 + Math.random() * 6) * (0.45 + 0.55 * volume),
            life: 1,
            decay: 0.02 + Math.random() * 0.022
          });
        }
      }

      // Update & draw spray droplets
      for (let i = sprays.length - 1; i >= 0; i--) {
        const sp = sprays[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.32;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sprays.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 249, 255, ${(sp.life * 0.78 * exitFade).toFixed(3)})`;
        ctx.fill();
      }

      // Foreground low foaming surge sweeping along bottom edge
      drawSurgeLayer(
        frontX + 40,
        vh - 125 * volume,
        elapsed * 1.15,
        2.3,
        `rgba(56, 189, 248, ${(0.34 * exitFade).toFixed(3)})`,
        0.58 * exitFade * volume,
        volume
      );

      if (elapsed < duration) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        canvas.hidden = true;
        isFlooding = false;
      }
    }

    requestAnimationFrame(frame);
  }

  function triggerSunShineTransition() {
    const overlay = document.getElementById("sun-overlay");
    const canvas = document.getElementById("sun-canvas");
    if (!overlay || !canvas || isSunShining) return;
    if (!areEffectsEnabled()) return;
    isSunShining = true;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    overlay.classList.remove("fading", "active");
    overlay.hidden = false;
    void overlay.offsetWidth;
    overlay.classList.add("active");

    const motes = Array.from({ length: 36 }, () => ({
      x: vw * 0.5 + (Math.random() - 0.5) * vw * 0.75,
      y: Math.random() * vh * 0.6,
      r: 2 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 1.1,
      vy: 0.4 + Math.random() * 1.2,
      life: 1,
      decay: 0.008 + Math.random() * 0.008
    }));

    const startTime = performance.now();
    const duration = 2000;

    function frame(now) {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      ctx.clearRect(0, 0, vw, vh);

      const env = p < 0.2 ? p / 0.2 : p > 0.68 ? (1 - p) / 0.32 : 1;

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;
        if (m.life <= 0) continue;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 240, 138, ${(m.life * env * 0.72).toFixed(3)})`;
        ctx.fill();
      }

      if (elapsed < duration) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        overlay.hidden = true;
        overlay.classList.remove("active", "fading");
        isSunShining = false;
      }
    }

    requestAnimationFrame(frame);

    setTimeout(() => {
      overlay.classList.add("fading");
    }, 1480);
  }

  function setupScrollBoundaryWeather() {
    let hasScrolledDown = false;
    let bottomArmed = true;
    let topArmed = false;

    const getDocHeight = () =>
      Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );

    const checkBoundaries = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const docH = getDocHeight();

      if (y > 320) {
        hasScrolledDown = true;
        topArmed = true;
      }

      // Re-arm flood once user scrolls back away from the very bottom
      if (Math.ceil(y + vh) < docH - 180) {
        bottomArmed = true;
      }

      // Very end of portfolio (footer fully reached) -> Flood transition
      if (bottomArmed && docH > vh + 200 && Math.ceil(y + vh) >= docH - 8) {
        bottomArmed = false;
        triggerFloodTransition();
      }

      // Returned to top -> Sun shining transition
      if (hasScrolledDown && topArmed && y <= 24) {
        topArmed = false;
        triggerSunShineTransition();
      }
    };

    window.addEventListener("scroll", checkBoundaries, { passive: true });
    window.addEventListener("resize", checkBoundaries, { passive: true });

    // Backup observer on footer so reaching the very end always fires reliably
    const footer = document.querySelector(".site-footer");
    if (footer && "IntersectionObserver" in window) {
      const footerObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.92) {
              const docH = getDocHeight();
              if (bottomArmed && docH > window.innerHeight + 200) {
                bottomArmed = false;
                triggerFloodTransition();
              }
            }
          });
        },
        { threshold: [0.92] }
      );
      footerObs.observe(footer);
    }
  }

  /* ------------------------------------------------------------------------
     Section Transition Rain Shower
     ------------------------------------------------------------------------ */
  const SECTION_RAIN_COLORS = {
    dark: {
      home: "45, 212, 191",
      about: "96, 165, 250",
      skills: "245, 158, 11",
      projects: "167, 139, 250",
      journey: "52, 211, 153",
      contact: "251, 113, 133"
    },
    light: {
      home: "13, 148, 136",
      about: "37, 99, 235",
      skills: "217, 119, 6",
      projects: "124, 58, 237",
      journey: "5, 150, 105",
      contact: "225, 29, 72"
    }
  };

  let rainDrops = [];
  let rainRipples = [];
  let rainEndTime = 0;
  let rainStartTime = 0;
  let rainRafId = null;
  let rainColorRGB = "45, 212, 191";

  function triggerSectionRain(sectionId) {
    const canvas = document.getElementById("section-rain-canvas");
    if (!canvas) return;
    if (!areEffectsEnabled()) return;

    const theme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    rainColorRGB = (SECTION_RAIN_COLORS[theme] && SECTION_RAIN_COLORS[theme][sectionId]) || "45, 212, 191";

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.floor(vw * dpr) || canvas.height !== Math.floor(vh * dpr)) {
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const now = performance.now();
    // Smoothly extend the shower if already raining, otherwise start fresh
    if (!rainRafId) {
      rainStartTime = now;
      rainDrops = Array.from({ length: 85 }, () => ({
        x: Math.random() * (vw + 160) - 80,
        y: Math.random() * vh - vh * 0.4,
        len: 14 + Math.random() * 20,
        vx: -(2.6 + Math.random() * 2.2),
        vy: 14 + Math.random() * 11,
        alpha: 0.22 + Math.random() * 0.36
      }));
      rainRipples = [];
    }
    rainEndTime = now + 1850;

    if (rainRafId) return;

    function rainFrame(ts) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const remaining = rainEndTime - ts;
      const elapsed = ts - rainStartTime;
      const fadeIn = Math.min(elapsed / 260, 1);
      const fadeOut = remaining < 650 ? Math.max(remaining / 650, 0) : 1;
      const env = fadeIn * fadeOut;

      if (remaining <= 0) {
        ctx.clearRect(0, 0, w, h);
        rainRafId = null;
        return;
      }

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const baseBoost = isLight ? 0.85 : 1;

      ctx.lineWidth = 1.25;
      for (const d of rainDrops) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y > h) {
          if (Math.random() < 0.32 && rainRipples.length < 28) {
            rainRipples.push({ x: d.x, y: h - 6 - Math.random() * 26, r: 2, life: 1 });
          }
          d.y = -30 - Math.random() * 60;
          d.x = Math.random() * (w + 180) - 40;
        }
        const a = d.alpha * env * baseBoost;
        ctx.strokeStyle = `rgba(${rainColorRGB}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.vx * (d.len / d.vy), d.y + d.len);
        ctx.stroke();
      }

      // Soft bottom splash ripples
      ctx.lineWidth = 1;
      for (let i = rainRipples.length - 1; i >= 0; i--) {
        const rp = rainRipples[i];
        rp.r += 0.85;
        rp.life -= 0.045;
        if (rp.life <= 0) {
          rainRipples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${rainColorRGB}, ${(rp.life * 0.38 * env).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r * 1.9, rp.r * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      rainRafId = requestAnimationFrame(rainFrame);
    }

    rainRafId = requestAnimationFrame(rainFrame);
  }

  /* ------------------------------------------------------------------------
     6. Header Scroll State, Mobile Nav & Scroll-Spy
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const links = Array.from(document.querySelectorAll(".nav-link"));

    const onScroll = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation menu" : "Open navigation menu"
        );
      });

      links.forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
      });
    }

    // Active section highlight + per-section color shift + rain shower on transition
    const allSections = Array.from(document.querySelectorAll("main > section[id]"));
    let currentSectionId = "home";
    let observerInitialized = false;
    document.documentElement.setAttribute("data-active-section", "home");

    if ("IntersectionObserver" in window && allSections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              if (observerInitialized && id && id !== currentSectionId) {
                triggerSectionRain(id);
              }
              currentSectionId = id;
              document.documentElement.setAttribute("data-active-section", id);
              links.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
          observerInitialized = true;
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      allSections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function setupScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Hero Typing Cycler
     ------------------------------------------------------------------------ */
  function setupTypedText() {
    const el = document.getElementById("typed-word");
    const items = data.profile.typedItems;
    if (!el || !items || !items.length) return;

    const prefersReduced = !areEffectsEnabled();
    if (prefersReduced) {
      el.textContent = items[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = items[0].length;
    let deleting = true;

    function tick() {
      if (!areEffectsEnabled()) {
        el.textContent = items[0];
        setTimeout(tick, 900);
        return;
      }
      const phrase = items[phraseIndex];
      if (deleting) {
        charIndex--;
        el.textContent = phrase.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % items.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      } else {
        charIndex++;
        el.textContent = phrase.slice(0, charIndex);
        if (charIndex === phrase.length) {
          deleting = true;
          setTimeout(tick, 2000);
          return;
        }
        setTimeout(tick, 58);
      }
    }

    setTimeout(tick, 1800);
  }

  let isStorming = false;

  function buildBoltPoints(startX, startY, endX, endY, segments) {
    const pts = [{ x: startX, y: startY }];
    for (let i = 1; i < segments; i++) {
      const t = i / segments;
      const spread = (1 - Math.abs(t - 0.5) * 1.4) * 58;
      pts.push({
        x: startX + (endX - startX) * t + (Math.random() - 0.5) * spread,
        y: startY + (endY - startY) * t + (Math.random() - 0.5) * 14
      });
    }
    pts.push({ x: endX, y: endY });
    return pts;
  }

  function triggerStormTransition(originEl) {
    const overlay = document.getElementById("storm-overlay");
    const flash = document.getElementById("storm-flash");
    const canvas = document.getElementById("storm-canvas");
    const stage = originEl ? originEl.closest(".card-stage") : null;
    if (!overlay || !flash || !canvas) return;
    if (!areEffectsEnabled()) return;
    if (isStorming) return;
    isStorming = true;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = originEl ? originEl.getBoundingClientRect() : null;
    const strikeX = rect ? rect.left + rect.width * 0.5 : vw * 0.72;
    const strikeY = rect ? rect.top + rect.height * 0.45 : vh * 0.42;

    overlay.style.setProperty("--sx", `${(strikeX / vw) * 100}%`);
    overlay.style.setProperty("--sy", `${(strikeY / vh) * 100}%`);
    overlay.classList.remove("fading");
    overlay.hidden = false;

    // Trigger electric sky flash & gentle wind shake on card stage
    flash.classList.remove("strike");
    void flash.offsetWidth;
    flash.classList.add("strike");

    if (stage) {
      stage.classList.remove("storm-shake");
      void stage.offsetWidth;
      stage.classList.add("storm-shake");
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Main branching lightning bolt near the card
    const mainBolt = buildBoltPoints(
      strikeX + (Math.random() - 0.5) * 140,
      0,
      strikeX + (Math.random() - 0.5) * 60,
      Math.min(vh, strikeY + 260),
      11
    );
    const branchStart = mainBolt[Math.floor(mainBolt.length * 0.45)];
    const branchBolt = buildBoltPoints(
      branchStart.x,
      branchStart.y,
      branchStart.x + (Math.random() > 0.5 ? 110 : -110),
      branchStart.y + 160,
      5
    );

    // Slanted wind-driven rain streaks
    const raindrops = Array.from({ length: 120 }, () => ({
      x: Math.random() * (vw + 240) - 120,
      y: Math.random() * vh - 120,
      len: 18 + Math.random() * 26,
      vx: -(9 + Math.random() * 7),
      vy: 20 + Math.random() * 14,
      alpha: 0.25 + Math.random() * 0.45
    }));

    // Swirling wind gust streaks sweeping across
    const gusts = Array.from({ length: 10 }, () => ({
      x: vw + Math.random() * 320,
      y: Math.random() * vh,
      w: 140 + Math.random() * 220,
      speed: 22 + Math.random() * 16,
      alpha: 0.14 + Math.random() * 0.2
    }));

    function drawBolt(points, width, alpha) {
      ctx.save();
      ctx.beginPath();
      points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = `rgba(125, 211, 252, ${(alpha * 0.55).toFixed(3)})`;
      ctx.lineWidth = width * 3.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      ctx.strokeStyle = `rgba(240, 249, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.restore();
    }

    const startTime = performance.now();
    const duration = 960;

    function frame(now) {
      const elapsed = now - startTime;
      const p = Math.min(elapsed / duration, 1);
      ctx.clearRect(0, 0, vw, vh);

      // Fade storm streaks cleanly in & out
      const env = p < 0.15 ? p / 0.15 : p > 0.72 ? (1 - p) / 0.28 : 1;

      // Rain
      ctx.lineWidth = 1.3;
      for (const r of raindrops) {
        r.x += r.vx;
        r.y += r.vy;
        if (r.y > vh + 40) {
          r.y = -40;
          r.x = Math.random() * (vw + 260);
        }
        ctx.strokeStyle = `rgba(186, 230, 253, ${(r.alpha * env).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x + r.vx * (r.len / r.vy), r.y + r.len);
        ctx.stroke();
      }

      // Wind gusts
      ctx.lineWidth = 2;
      for (const g of gusts) {
        g.x -= g.speed;
        ctx.strokeStyle = `rgba(224, 242, 254, ${(g.alpha * env).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(g.x, g.y);
        ctx.quadraticCurveTo(g.x + g.w * 0.5, g.y - 12, g.x + g.w, g.y + 4);
        ctx.stroke();
      }

      // Lightning bolt pulse (primary strike + brief secondary flicker)
      if (p < 0.42) {
        const boltAlpha = p < 0.16 ? 1 - p * 3 : p < 0.28 ? 0.2 : 0.85 * (1 - (p - 0.28) / 0.14);
        if (boltAlpha > 0.05) {
          drawBolt(mainBolt, 2.8, Math.min(1, boltAlpha));
          drawBolt(branchBolt, 1.5, Math.min(1, boltAlpha * 0.78));
        }
      }

      if (elapsed < duration) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        overlay.hidden = true;
        overlay.classList.remove("fading");
        flash.classList.remove("strike");
        if (stage) stage.classList.remove("storm-shake");
        isStorming = false;
      }
    }

    requestAnimationFrame(frame);

    setTimeout(() => {
      overlay.classList.add("fading");
    }, 660);
  }

  /* ------------------------------------------------------------------------
     9. Rotatable 3D Hero Profile Card (Drag to spin 360° + Flip / Reset)
     ------------------------------------------------------------------------ */
  function setupCardTilt() {
    const card = document.getElementById("hero-element-card");
    const flipBtn = document.getElementById("card-flip-btn");
    const resetBtn = document.getElementById("card-reset-btn");
    if (!card) return;

    let rotX = 0;
    let rotY = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;

    function applyRotation() {
      card.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    }

    card.addEventListener("pointerdown", (e) => {
      // Only primary mouse button or touch
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      originX = rotX;
      originY = rotY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        card.classList.add("dragging");
      }
      if (!moved) return;
      rotY = originY + dx * 0.65;
      rotX = Math.max(-65, Math.min(65, originX - dy * 0.45));
      applyRotation();
    });

    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("dragging");
    });

    window.addEventListener("pointercancel", () => {
      dragging = false;
      card.classList.remove("dragging");
    });

    // Prevent accidental photo enlarge / summary navigation right after dragging
    card.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      },
      true
    );

    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        // Flip smoothly to opposite face (0 <-> 180) with storm transition
        triggerStormTransition(card);
        const normalized = ((rotY % 360) + 360) % 360;
        const isShowingBack = normalized > 90 && normalized < 270;
        rotX = 0;
        rotY = isShowingBack ? rotY + (360 - normalized) : rotY + (180 - normalized);
        applyRotation();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        rotX = 0;
        rotY = 0;
        applyRotation();
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Interactive Molecular Lattice Canvas (Hero Background)
     ------------------------------------------------------------------------ */
  function setupMolecularCanvas() {
    const canvas = document.getElementById("molecular-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;

    function createNodes() {
      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1.4
      }));
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
      if (prefersReduced) drawFrame();
    }

    function drawFrame() {
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      const nodeColor = isDark ? "rgba(45, 212, 191, 0.52)" : "rgba(13, 148, 136, 0.38)";
      const lineRGB = isDark ? "45, 212, 191" : "13, 148, 136";
      const amberRGB = isDark ? "245, 158, 11" : "217, 119, 6";
      const maxDist = 148;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReduced && areEffectsEnabled()) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        // Draw molecular bond lines between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.16);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle highlight bonds to cursor
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 175) {
          const alpha = (1 - md / 175) * 0.36;
          ctx.strokeStyle = `rgba(${amberRGB}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Draw atom dot
        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", () => {
      if (rafId) cancelAnimationFrame(rafId);
      resize();
      if (!prefersReduced) rafId = requestAnimationFrame(drawFrame);
    });

    resize();
    if (!prefersReduced) rafId = requestAnimationFrame(drawFrame);
  }

  /* ------------------------------------------------------------------------
     11. Contact Form Validation, Copy Email & Toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function setupContact() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = data.profile.email;
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied ${email}`);
        } catch (_) {
          // Fallback for file:// or older browsers
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
          showToast(`Copied ${email}`);
        }
      });
    }

    const form = document.getElementById("contact-form");
    if (!form) return;

    const fields = {
      name: document.getElementById("name-input"),
      email: document.getElementById("email-input"),
      subject: document.getElementById("subject-input"),
      message: document.getElementById("message-input")
    };
    const errors = {
      name: document.getElementById("name-error"),
      email: document.getElementById("email-error"),
      subject: document.getElementById("subject-error"),
      message: document.getElementById("message-error")
    };
    const charCount = document.getElementById("char-count");
    const successBox = document.getElementById("form-success");

    if (fields.message && charCount) {
      fields.message.addEventListener("input", () => {
        charCount.textContent = `${fields.message.value.length} / 500`;
      });
    }

    function setError(key, msg) {
      if (errors[key]) errors[key].textContent = msg;
      if (fields[key]) fields[key].classList.toggle("invalid", Boolean(msg));
    }

    function validateField(key) {
      const val = fields[key].value.trim();
      if (key === "name") {
        if (val.length < 2) {
          setError(key, "Please enter your name (at least 2 characters).");
          return false;
        }
      } else if (key === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setError(key, "Please enter a valid email address.");
          return false;
        }
      } else if (key === "subject") {
        if (val.length < 3) {
          setError(key, "Please add a short subject.");
          return false;
        }
      } else if (key === "message") {
        if (val.length < 10) {
          setError(key, "Please write at least 10 characters.");
          return false;
        }
      }
      setError(key, "");
      return true;
    }

    Object.keys(fields).forEach((key) => {
      if (fields[key]) {
        fields[key].addEventListener("blur", () => validateField(key));
        fields[key].addEventListener("input", () => {
          if (fields[key].classList.contains("invalid")) validateField(key);
        });
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Ignore automated spam bots filling the hidden honeypot field
      const honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) return;

      const allValid = Object.keys(fields).map(validateField).every(Boolean);
      if (!allValid) {
        showToast("Please check the highlighted fields.");
        return;
      }

      const senderName = fields.name.value.trim();
      const senderEmail = fields.email.value.trim();
      const senderSubject = fields.subject.value.trim();
      const senderMessage = fields.message.value.trim();
      const recipientEmail = data.profile.email;

      const submitBtn = document.getElementById("contact-submit-btn");
      const submitLabel = document.getElementById("contact-submit-label");
      const statusText = document.getElementById("form-status-text");

      const mailtoHref =
        `mailto:${encodeURIComponent(recipientEmail)}` +
        `?subject=${encodeURIComponent(`[Portfolio] ${senderSubject}`)}` +
        `&body=${encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\n${senderMessage}`)}`;

      const showStatus = (html, isError) => {
        if (!successBox || !statusText) return;
        statusText.innerHTML = html;
        successBox.classList.toggle("is-error", Boolean(isError));
        successBox.hidden = false;
      };

      // FormSubmit requires HTTP/HTTPS origin (GitHub Pages / Netlify / Live Server)
      if (window.location.protocol === "file:") {
        showStatus(
          `Opened your email app to send to <strong>${escapeHTML(recipientEmail)}</strong>. ` +
            `When hosted online (e.g., GitHub Pages or Live Server), this form sends directly without opening a mail app. ` +
            `<a href="${mailtoHref}">Click here if it didn't open</a>.`,
          false
        );
        window.location.href = mailtoHref;
        showToast("Opening email app with your message...");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending...";

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            _replyto: senderEmail,
            subject: senderSubject,
            _subject: `Portfolio Message: ${senderSubject}`,
            message: senderMessage,
            _template: "table",
            _captcha: "false",
            _url: window.location.href
          })
        });

        const result = await res.json().catch(() => ({}));
        const succeeded =
          res.ok && (result.success === true || result.success === "true");

        if (succeeded) {
          showStatus(
            `<strong>Message sent!</strong> Thank you, ${escapeHTML(senderName.split(" ")[0])}. Your message has been delivered to <strong>${escapeHTML(recipientEmail)}</strong>.`,
            false
          );
          form.reset();
          if (charCount) charCount.textContent = "0 / 500";
          showToast("Message sent successfully!");
        } else {
          const msg = result.message || "First-time setup may need activation.";
          showStatus(
            `<strong>Almost there!</strong> ${escapeHTML(msg)} ` +
              `If this is your first submission, check <strong>${escapeHTML(recipientEmail)}</strong> for the FormSubmit activation email and click <strong>Activate Form</strong>. ` +
              `You can also <a href="${mailtoHref}">send via email app</a>.`,
            true
          );
          showToast("Check email for one-time activation.");
        }
      } catch (_) {
        showStatus(
          `<strong>Could not send right now.</strong> Check your internet connection or ` +
            `<a href="${mailtoHref}">click here to send via your email app</a>.`,
          true
        );
        showToast("Network error — try email app link.");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Send Message";
      }
    });
  }

  /* ------------------------------------------------------------------------
     Effects / Transitions ON-OFF Toggle (Top Navbar)
     ------------------------------------------------------------------------ */
  function clearActiveEffectOverlays() {
    if (rainRafId) {
      cancelAnimationFrame(rainRafId);
      rainRafId = null;
    }
    ["section-rain-canvas", "flood-canvas", "sun-canvas", "storm-canvas", "reaction-canvas", "arrow-canvas"].forEach((id) => {
      const c = document.getElementById(id);
      if (c) {
        const ctx = c.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, c.width, c.height);
      }
    });
    ["flood-canvas", "sun-overlay", "storm-overlay", "reaction-overlay", "arrow-overlay"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.hidden = true;
        el.classList.remove("active", "fading", "visible", "morph", "launch", "impact", "to-light", "to-dark");
      }
    });
    isFlooding = false;
    isSunShining = false;
    isStorming = false;
    isReacting = false;
    isLaunchingSummary = false;
  }

  function applyEffectsState(enabled) {
    const mode = enabled ? "on" : "off";
    document.documentElement.setAttribute("data-effects", mode);
    const btn = document.getElementById("effects-toggle");
    const label = document.getElementById("effects-label");
    if (btn) {
      btn.classList.toggle("active", enabled);
      btn.setAttribute("aria-pressed", String(enabled));
      btn.setAttribute("aria-label", enabled ? "Turn transitions off" : "Turn transitions on");
    }
    if (label) {
      label.textContent = enabled ? "FX ON" : "FX OFF";
    }
    if (!enabled) {
      clearActiveEffectOverlays();
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    }
  }

  function setupEffectsToggle() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_EFFECTS_KEY);
    } catch (_) {
      saved = null;
    }
    applyEffectsState(saved !== "off");

    const btn = document.getElementById("effects-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const nextEnabled = document.documentElement.getAttribute("data-effects") === "off";
        applyEffectsState(nextEnabled);
        try {
          localStorage.setItem(STORAGE_EFFECTS_KEY, nextEnabled ? "on" : "off");
        } catch (_) {}
        showToast(nextEnabled ? "Transitions turned ON" : "Transitions turned OFF");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Initialize Everything
     ------------------------------------------------------------------------ */
  hydrateProfile();
  hydrateAbout();
  setupSkillFilters();
  setupProjectFilters();
  setupModalEvents();
  hydrateTimeline();
  setupCertsModal();
  setupLightbox();
  setupEffectsToggle();
  setupThemeToggle();
  setupNavigation();
  setupSummaryLinks();
  setupScrollBoundaryWeather();
  setupScrollReveals();
  setupTypedText();
  setupCardTilt();
  setupMolecularCanvas();
  setupContact();
})();
