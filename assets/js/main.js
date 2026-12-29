/* ==========================================================================
   Jiahao Xu (徐嘉皓) - Academic Homepage Interactivity
   - Default language: zh (Chinese), instant toggle to en (English)
   - Clean inline underlined links (direct jump for single files, tabbed modal for multi-doc packs)
   - Email click-to-copy toast & scroll-spy navigation
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "jiahao-homepage-lang";
  let currentLang = detectInitialLang();
  let activeProofId = null;
  let activeProofIndex = 0;
  let toastTimer = null;

  const DOC_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;
  const EXT_ICON_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`;

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "zh" || urlLang === "en") return urlLang;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage access errors
    }
    return "zh";
  }

  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function getGalleryItems(gallery, lang) {
    if (!gallery) return [];
    if (gallery.itemsByLang) {
      const list = gallery.itemsByLang[lang] || gallery.itemsByLang.zh || [];
      return list.map((it) => ({ src: it.src, label: it.label }));
    }
    return (gallery.items || []).map((it) => ({
      src: it.src,
      label: typeof it.label === "string" ? it.label : it.label[lang] || it.label.zh
    }));
  }

  function renderEduBadge(b) {
    const cls = b.amber ? "edu-badge edu-badge--amber" : "edu-badge";
    if (b.href) {
      return `<a class="${cls}" href="${b.href}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.text)}</a>`;
    }
    if (b.proofId) {
      return `<button type="button" class="${cls}" data-proof-open="${b.proofId}">${escapeHtml(b.text)}</button>`;
    }
    return `<span class="${cls}">${escapeHtml(b.text)}</span>`;
  }

  function renderAll(lang) {
    const data = window.SITE_CONTENT[lang];
    if (!data) return;

    currentLang = lang;
    document.documentElement.lang = data.meta.htmlLang;
    document.title = data.meta.title;

    // Update language toggle state
    document.querySelectorAll(".lang-toggle__btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Brand & Navigation
    setText("nav-brand", data.meta.brand);
    const navHtml = data.nav
      .map((item) => `<li><a href="#${item.id}" data-section="${item.id}">${item.label}</a></li>`)
      .join("");
    const navEl = document.getElementById("nav-links");
    const mobileNavEl = document.getElementById("mobile-nav-links");
    if (navEl) navEl.innerHTML = navHtml;
    if (mobileNavEl) mobileNavEl.innerHTML = navHtml;

    // Sidebar
    setText("author-name", data.sidebar.name);
    setText("author-subname", data.sidebar.subname);
    setText("author-bio", data.sidebar.bio);
    setText("author-location", data.sidebar.location);
    setText("author-email-label", data.sidebar.emailLabel);
    setText("author-platform-label", data.sidebar.platformLabel);
    const emailBtn = document.getElementById("copy-email-btn");
    if (emailBtn) emailBtn.title = data.sidebar.emailTitle;

    // Section Headings
    setText("heading-about", data.headings.about);
    setText("heading-news", data.headings.news);
    setText("heading-publications", data.headings.publications);
    setText("heading-projects", data.headings.projects);
    setText("heading-internships", data.headings.internships);
    setText("heading-education", data.headings.education);
    setText("heading-honors", data.headings.honors);
    setText("proof-modal-open-text", data.meta.modalOpenNewTab);
    setText("proof-modal-privacy", data.meta.modalRedacted);

    // 1. About Me
    const aboutEl = document.getElementById("about-content");
    if (aboutEl) {
      aboutEl.innerHTML = data.aboutParagraphs.map((p) => `<p>${p}</p>`).join("");
    }

    // 2. News (clean inline underlined links — no trailing buttons)
    const newsEl = document.getElementById("news-list");
    if (newsEl) {
      newsEl.innerHTML = data.news
        .map(
          (item) => `
          <div class="news-item">
            <span class="news-date">${item.date}</span>
            <div class="news-text">${item.html}</div>
          </div>`
        )
        .join("");
    }

    // 3. Publications (DOI + direct View PDF + uniform 13px icons)
    const pubEl = document.getElementById("publication-list");
    if (pubEl) {
      pubEl.innerHTML = data.publications
        .map(
          (pub) => `
          <article class="publication-item">
            <div class="paper-thumb">
              <img src="${pub.image}" alt="${escapeHtml(pub.imageAlt)}" loading="lazy">
              <span class="paper-badge">${pub.badge}</span>
            </div>
            <div class="paper-body">
              <h3 class="paper-title">
                <a href="${pub.doi}" target="_blank" rel="noopener noreferrer">${pub.title}</a>
              </h3>
              <p class="paper-authors">${pub.authorsHtml}</p>
              <p class="paper-venue">${pub.venueHtml}</p>
              <p class="paper-summary">${pub.summary}</p>
              <div class="paper-actions">
                <a class="pill-btn pill-btn--paper" href="${pub.doi}" target="_blank" rel="noopener noreferrer">
                  ${EXT_ICON_SVG}
                  <span>${data.meta.paperBtn}</span>
                </a>
                ${
                  pub.pdfUrl
                    ? `<a class="pill-btn pill-btn--pdf" href="${pub.pdfUrl}" target="_blank" rel="noopener noreferrer">${DOC_ICON_SVG}<span>${data.meta.pdfBtn}</span></a>`
                    : ""
                }
                <span class="pill-btn pill-btn--tag">${pub.roleTag}</span>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    // 4. Projects
    const projEl = document.getElementById("project-grid");
    if (projEl) {
      projEl.innerHTML = data.projects
        .map((proj) => {
          const targetUrl = proj.titleUrl || proj.linkUrl || "";
          const bannerImg = `<img src="${proj.image}" alt="${escapeHtml(proj.title)}" loading="lazy">`;
          const bannerHtml = targetUrl
            ? `<a href="${targetUrl}" target="_blank" rel="noopener noreferrer">${bannerImg}</a>`
            : bannerImg;
          const titleHtml = proj.titleUrl
            ? `<a href="${proj.titleUrl}" target="_blank" rel="noopener noreferrer">${proj.title}</a>`
            : proj.title;
          const linkHtml = proj.linkUrl
            ? `<a class="project-card__link" href="${proj.linkUrl}" target="_blank" rel="noopener noreferrer">${proj.linkLabel} &rarr;</a>`
            : "";
          return `
          <article class="project-card ${proj.featured ? "project-card--featured" : ""}">
            <div class="project-card__banner">
              ${bannerHtml}
            </div>
            <div class="project-card__body">
              <div class="project-card__meta">
                <span class="project-card__category">${proj.category}</span>
                <span class="project-card__period">${proj.period}</span>
              </div>
              <h3 class="project-card__title">${titleHtml}</h3>
              ${proj.highlight ? `<div class="project-card__highlight">${proj.highlight}</div>` : ""}
              <p class="project-card__desc">${proj.desc}</p>
              <div class="project-card__footer">
                <div class="tag-row">
                  ${proj.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
                </div>
                ${linkHtml}
              </div>
            </div>
          </article>`;
        })
        .join("");
    }

    // 5. Internships
    const internEl = document.getElementById("internship-list");
    if (internEl) {
      internEl.innerHTML = data.internships
        .map(
          (item) => `
          <article class="internship-item">
            <div class="internship-item__header">
              <div class="internship-item__left">
                <h3 class="internship-item__org">${item.org}</h3>
                <span class="internship-item__role">${item.role}</span>
              </div>
              <span class="internship-item__meta">${item.meta}</span>
            </div>
            <ul class="internship-item__bullets">
              ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    // 6. Education (clean inline underlined links — no trailing buttons)
    const eduEl = document.getElementById("education-list");
    if (eduEl) {
      eduEl.innerHTML = data.education
        .map(
          (edu) => `
          <article class="edu-item">
            <div class="edu-item__logo">
              <img src="${edu.logo}" alt="${escapeHtml(edu.logoAlt)}">
            </div>
            <div class="edu-item__body">
              <div class="edu-item__top">
                <h3 class="edu-item__school">${edu.schoolHtml}</h3>
                <span class="edu-item__period">${edu.period}</span>
              </div>
              <p class="edu-item__degree">${edu.degreeHtml}</p>
              <div class="edu-item__badges">
                ${edu.badges.map(renderEduBadge).join("")}
              </div>
              <p class="edu-item__detail">${edu.detail}</p>
            </div>
          </article>`
        )
        .join("");
    }

    // 7. Honors & Skills (clean inline underlined links — no trailing buttons)
    const honorsEl = document.getElementById("honors-list");
    if (honorsEl) {
      honorsEl.innerHTML = data.honors
        .map(
          (h) => `
          <li class="honor-item">
            <span class="honor-item__date">${h.date}</span>
            <span class="honor-item__text">${h.text}<span class="honor-level">${h.level}</span></span>
          </li>`
        )
        .join("");
    }

    const skillsEl = document.getElementById("skills-card");
    if (skillsEl) {
      skillsEl.innerHTML = data.skills
        .map(
          (s) => `
          <div class="skills-row">
            <span class="skills-row__label">${s.label}</span>
            <span class="skills-row__value">${s.value}</span>
          </div>`
        )
        .join("");
    }

    // Bottom subtle metadata
    const metaEl = document.getElementById("page-meta");
    if (metaEl) {
      metaEl.innerHTML = `<span>${data.meta.footerLeft}</span><span>${data.meta.footerRight}</span>`;
    }

    if (activeProofId) {
      renderProofModal();
    }

    updateActiveNav();
  }

  function openProofModal(proofId, index) {
    const gallery = window.PROOF_GALLERIES && window.PROOF_GALLERIES[proofId];
    const items = getGalleryItems(gallery, currentLang);
    if (!gallery || !items.length) return;
    activeProofId = proofId;
    activeProofIndex = Math.max(0, Math.min(index || 0, items.length - 1));
    renderProofModal();
    const modal = document.getElementById("proof-modal");
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("modal-open");
    }
  }

  function closeProofModal() {
    const modal = document.getElementById("proof-modal");
    if (modal) modal.hidden = true;
    document.body.classList.remove("modal-open");
    activeProofId = null;
    activeProofIndex = 0;
  }

  function renderProofModal() {
    const gallery = window.PROOF_GALLERIES && window.PROOF_GALLERIES[activeProofId];
    const items = getGalleryItems(gallery, currentLang);
    if (!gallery || !items.length) return;

    if (activeProofIndex >= items.length) activeProofIndex = 0;
    const item = items[activeProofIndex];

    setText("proof-modal-title", gallery.title[currentLang] || gallery.title.zh);

    const privacyEl = document.getElementById("proof-modal-privacy");
    if (privacyEl) {
      privacyEl.hidden = !gallery.redacted;
      privacyEl.textContent = window.SITE_CONTENT[currentLang].meta.modalRedacted;
    }

    const imgEl = document.getElementById("proof-modal-img");
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.label;
    }

    const openLink = document.getElementById("proof-modal-open-link");
    if (openLink) {
      openLink.href = item.src;
    }

    const tabsEl = document.getElementById("proof-modal-tabs");
    if (tabsEl) {
      if (items.length > 1) {
        tabsEl.hidden = false;
        tabsEl.innerHTML = items
          .map(
            (it, idx) =>
              `<button type="button" class="proof-modal__tab ${idx === activeProofIndex ? "is-active" : ""}" data-proof-tab="${idx}">${escapeHtml(it.label)}</button>`
          )
          .join("");
      } else {
        tabsEl.hidden = true;
        tabsEl.innerHTML = "";
      }
    }
  }

  function setLanguage(lang) {
    if (lang !== "zh" && lang !== "en") return;
    if (lang === currentLang) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage access errors
    }
    renderAll(lang);
  }

  function updateActiveNav() {
    const sections = Array.from(document.querySelectorAll("main .section[id]"));
    if (!sections.length) return;

    const scrollPos = window.scrollY + 120;
    let activeId = sections[0].id;
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }

    document.querySelectorAll(".nav-links a[data-section]").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.section === activeId);
    });
  }

  function bindEvents() {
    document.querySelectorAll(".lang-toggle__btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const expanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!expanded));
        mobileNav.hidden = expanded;
      });
      mobileNav.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          menuBtn.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        }
      });
    }

    const emailBtn = document.getElementById("copy-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", async () => {
        const email = emailBtn.dataset.email;
        await copyToClipboard(email);
        showToast(window.SITE_CONTENT[currentLang].meta.copiedEmail);
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-modal-close]")) {
        closeProofModal();
        return;
      }

      const tabBtn = e.target.closest("[data-proof-tab]");
      if (tabBtn && activeProofId) {
        activeProofIndex = Number(tabBtn.dataset.proofTab) || 0;
        renderProofModal();
        return;
      }

      const openBtn = e.target.closest("[data-proof-open]");
      if (openBtn) {
        e.stopPropagation();
        openProofModal(openBtn.dataset.proofOpen, 0);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!activeProofId) return;
      if (e.key === "Escape") {
        closeProofModal();
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const gallery = window.PROOF_GALLERIES[activeProofId];
        const items = getGalleryItems(gallery, currentLang);
        if (items.length < 2) return;
        const delta = e.key === "ArrowRight" ? 1 : -1;
        activeProofIndex = (activeProofIndex + delta + items.length) % items.length;
        renderProofModal();
      }
    });

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateActiveNav();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll(currentLang);
    bindEvents();
  });
})();
