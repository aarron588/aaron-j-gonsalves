/**
 * ============================================================================
 *  AARON PORTFOLIO — INTERACTIVE RUNTIME
 * ============================================================================
 *  Reads content from window.PORTFOLIO_DATA (js/data.js) and wires up:
 *  - Dynamic section rendering
 *  - Category filtering & Grid/Index layout switching
 *  - Floating hover preview in Index view
 *  - Accessible Case Study modal with Escape/backdrop close
 *  - Live local clock, scroll progress, subtle cursor glow
 *  - Copy-to-clipboard email with toast feedback
 *  - Inquiry form validation & demo confirmation state
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Check js/data.js load order.");
    return;
  }

  const state = {
    activeFilter: "All",
    viewMode: "grid", // "grid" | "list"
    selectedFocus: "Full-Stack Project",
    lastFocusedEl: null
  };

  // Safe text/HTML escape helper
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     1. POPULATE STATIC PROFILE CONTENT
  ------------------------------------------------------------------------ */
  function hydrateProfile() {
    const p = data.profile;
    document.getElementById("brandName").textContent = p.brand;
    document.getElementById("heroAvailability").textContent = p.availability;
    document.getElementById("heroRoleBadge").textContent = p.roleBadge;
    document.getElementById("heroSummary").textContent = p.heroSummary;
    document.getElementById("portraitImage").src = p.portraitImage;
    document.getElementById("portraitImage").alt = p.portraitAlt;
    document.getElementById("portraitCaption").textContent = p.portraitCaption;
    document.getElementById("aboutHeading").textContent = p.aboutHeading;

    const emailLink = document.getElementById("directEmailLink");
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;

    const phoneLink = document.getElementById("directPhoneLink");
    phoneLink.textContent = p.phone;
    phoneLink.href = p.phoneHref;
    document.getElementById("contactLocation").textContent = p.location;

    document.getElementById("mobileEmailLabel").textContent = p.email;
    document.getElementById("mobilePhoneLabel").textContent = p.phone;
    document.getElementById("mobileLocationLabel").textContent = p.location;
    document.getElementById("footerName").textContent = p.fullName;
    document.getElementById("footerLocation").textContent = p.location;
    document.getElementById("currentYear").textContent = new Date().getFullYear();

    // Hero stats
    document.getElementById("heroStats").innerHTML = p.stats
      .map(
        (s) => `
        <div class="stat-item">
          <span class="stat-value">${esc(s.value)}</span>
          <span class="stat-label">${esc(s.label)}</span>
        </div>`
      )
      .join("");

    // About paragraphs
    document.getElementById("aboutParagraphs").innerHTML = p.aboutParagraphs
      .map((para) => `<p>${esc(para)}</p>`)
      .join("");

    // Principles
    document.getElementById("principlesGrid").innerHTML = p.principles
      .map(
        (pr) => `
        <div class="principle-card">
          <span class="principle-num mono">${esc(pr.number)}</span>
          <h3 class="principle-title">${esc(pr.title)}</h3>
          <p class="principle-desc">${esc(pr.description)}</p>
        </div>`
      )
      .join("");

    // Social links
    document.getElementById("socialLinks").innerHTML = p.socials
      .map((s) => {
        const isExternal = /^https?:\/\//i.test(s.url);
        return `
        <a href="${esc(s.url)}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ""} class="social-link">
          <span>${esc(s.label)}</span>
          <span aria-hidden="true">&#8599;</span>
        </a>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     2. CAPABILITIES, EDUCATION, STACK, COURSES & AWARDS
  ------------------------------------------------------------------------ */
  function hydrateSections() {
    document.getElementById("servicesList").innerHTML = data.services
      .map(
        (svc) => `
        <article class="service-item reveal">
          <div class="service-number mono">${esc(svc.number)}</div>
          <div class="service-left">
            <h3 class="service-title">${esc(svc.title)}</h3>
            <p class="service-tagline">${esc(svc.tagline)}</p>
          </div>
          <div class="service-right">
            <p class="service-description">${esc(svc.description)}</p>
            <div class="service-deliverables">
              ${svc.deliverables.map((d) => `<span class="tag-pill">${esc(d)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    document.getElementById("educationList").innerHTML = data.education
      .map(
        (edu) => `
        <div class="experience-item">
          <span class="experience-period mono">${esc(edu.period)}</span>
          <div>
            <h4 class="experience-role">${esc(edu.degree)}</h4>
            <p class="experience-company">${esc(edu.institution)}</p>
            <ul class="edu-highlights">
              ${edu.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>
          </div>
        </div>`
      )
      .join("");

    document.getElementById("stackGroups").innerHTML = data.techStack
      .map(
        (grp) => `
        <div class="stack-group">
          <h4 class="stack-group-title">${esc(grp.category)}</h4>
          <div class="stack-items">
            ${grp.items.map((item) => `<span class="tag-pill">${esc(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    document.getElementById("coursesGrid").innerHTML = data.courses
      .map(
        (c) => `
        <article class="course-card reveal">
          <div class="course-top mono">
            <span>${esc(c.date)}</span>
          </div>
          <h3 class="course-title">${esc(c.title)}</h3>
          <p class="course-provider mono">${esc(c.provider)}</p>
          <ul class="course-points">
            ${c.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    document.getElementById("awardsList").innerHTML = data.awards
      .map(
        (a, idx) => `
        <div class="award-row">
          <span class="award-index mono">${String(idx + 1).padStart(2, "0")}</span>
          <div class="award-body">
            <h4 class="award-title">${esc(a.title)}</h4>
            <p class="award-detail">${esc(a.detail)}</p>
          </div>
          <span class="award-date mono">${esc(a.date)}</span>
        </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. PROJECTS: FILTERS, GRID/INDEX RENDERING, HOVER PREVIEW
  ------------------------------------------------------------------------ */
  function renderFilters() {
    const bar = document.getElementById("filterBar");
    bar.innerHTML = data.filters
      .map((cat) => {
        const active = cat === state.activeFilter;
        return `<button type="button" role="tab" aria-selected="${active}" class="filter-btn${
          active ? " is-active" : ""
        }" data-filter="${esc(cat)}">${esc(cat)}</button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    if (state.activeFilter === "All") return data.projects;
    return data.projects.filter((p) => p.categories.includes(state.activeFilter));
  }

  function renderProjects() {
    const container = document.getElementById("projectsContainer");
    const projects = getFilteredProjects();
    hideIndexPreview();

    if (state.viewMode === "grid") {
      container.className = "projects-grid";
      container.innerHTML = projects
        .map(
          (p) => `
          <button type="button" class="project-card" data-project-id="${esc(p.id)}" aria-label="View case study: ${esc(p.title)}">
            <div class="project-media">
              <img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" />
              <span class="project-overlay-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4.5 11.5l7-7M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </div>
            <div class="project-meta mono">
              <span>${esc(p.index)} / ${esc(p.categories.join(" · "))}</span>
              <span>${esc(p.year)}</span>
            </div>
            <h3 class="project-title">${esc(p.title)}</h3>
            <p class="project-subtitle">${esc(p.subtitle)}</p>
            <div class="project-tags">
              ${p.stack.slice(0, 4).map((t) => `<span class="tag-pill">${esc(t)}</span>`).join("")}
            </div>
          </button>`
        )
        .join("");
    } else {
      container.className = "projects-list";
      container.innerHTML = projects
        .map(
          (p) => `
          <button type="button" class="project-row" data-project-id="${esc(p.id)}" data-preview-src="${esc(p.image)}" aria-label="View case study: ${esc(p.title)}">
            <span class="project-row-index mono">${esc(p.index)}</span>
            <span class="project-row-title-wrap">
              <span class="project-row-title">${esc(p.title)}</span>
              <span class="project-row-subtitle">${esc(p.subtitle)}</span>
            </span>
            <span class="project-row-cats">
              ${p.categories.map((c) => `<span class="tag-pill">${esc(c)}</span>`).join("")}
            </span>
            <span class="project-row-end mono">
              <span>${esc(p.year)}</span>
              <span class="project-row-arrow" aria-hidden="true">&#8599;</span>
            </span>
          </button>`
        )
        .join("");

      bindIndexHoverPreviews();
    }

    container.querySelectorAll("[data-project-id]").forEach((el) => {
      el.addEventListener("click", () => openProjectModal(el.dataset.projectId, el));
    });
  }

  function setupViewToggle() {
    const gridBtn = document.getElementById("viewGridBtn");
    const listBtn = document.getElementById("viewListBtn");

    function updateToggle(mode) {
      state.viewMode = mode;
      gridBtn.classList.toggle("is-active", mode === "grid");
      gridBtn.setAttribute("aria-pressed", String(mode === "grid"));
      listBtn.classList.toggle("is-active", mode === "list");
      listBtn.setAttribute("aria-pressed", String(mode === "list"));
      renderProjects();
    }

    gridBtn.addEventListener("click", () => updateToggle("grid"));
    listBtn.addEventListener("click", () => updateToggle("list"));
  }

  const indexPreview = document.getElementById("indexPreview");
  const indexPreviewImg = document.getElementById("indexPreviewImg");

  function hideIndexPreview() {
    indexPreview.classList.remove("is-visible");
  }

  function bindIndexHoverPreviews() {
    const isPointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isPointerFine) return;

    document.querySelectorAll(".project-row").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        indexPreviewImg.src = row.dataset.previewSrc;
        indexPreview.classList.add("is-visible");
      });
      row.addEventListener("mousemove", (e) => {
        const previewHalfW = 150;
        const previewHalfH = 94;
        let x = e.clientX + 190;
        if (x + previewHalfW > window.innerWidth - 20) {
          x = e.clientX - 190;
        }
        const y = Math.min(
          Math.max(e.clientY - 12, previewHalfH + 20),
          window.innerHeight - previewHalfH - 20
        );
        indexPreview.style.left = `${x}px`;
        indexPreview.style.top = `${y}px`;
      });
      row.addEventListener("mouseleave", hideIndexPreview);
    });
  }

  /* ------------------------------------------------------------------------
     4. CASE STUDY MODAL
  ------------------------------------------------------------------------ */
  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  function openProjectModal(projectId, triggerEl) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p) return;

    state.lastFocusedEl = triggerEl || document.activeElement;
    hideIndexPreview();

    document.getElementById("modalImage").src = p.image;
    document.getElementById("modalImage").alt = p.imageAlt;
    document.getElementById("modalIndex").textContent = `Case Study ${p.index}`;
    document.getElementById("modalYear").textContent = p.year;
    document.getElementById("modalCategories").textContent = p.categories.join(" · ");
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalSubtitle").textContent = p.subtitle;
    document.getElementById("modalClient").textContent = p.client;
    document.getElementById("modalRole").textContent = p.role;
    document.getElementById("modalYearDetail").textContent = p.year;
    document.getElementById("modalSummary").textContent = p.summary;
    document.getElementById("modalChallenge").textContent = p.challenge;
    document.getElementById("modalSolution").textContent = p.solution;

    document.getElementById("modalMetrics").innerHTML = p.metrics
      .map(
        (m) => `
        <div class="metric-box">
          <div class="metric-value">${esc(m.value)}</div>
          <div class="metric-label">${esc(m.label)}</div>
        </div>`
      )
      .join("");

    document.getElementById("modalStack").innerHTML = p.stack
      .map((s) => `<span class="tag-pill">${esc(s)}</span>`)
      .join("");

    const liveLink = document.getElementById("modalLiveLink");
    const repoLink = document.getElementById("modalRepoLink");
    const contactLink = document.getElementById("modalContactLink");
    liveLink.href = p.liveUrl || "#";
    liveLink.hidden = !p.liveUrl;
    repoLink.href = p.repoUrl || "#";
    repoLink.hidden = !p.repoUrl;
    contactLink.hidden = Boolean(p.liveUrl || p.repoUrl);
    contactLink.onclick = () => closeProjectModal();

    modal.hidden = false;
    modal.querySelector(".modal-panel").scrollTop = 0;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  modalCloseBtn.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeMobileDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     5. HEADER, MOBILE DRAWER, SCROLL PROGRESS & ACTIVE NAV
  ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function updateScrollUI() {
    const scrollY = window.scrollY;
    header.classList.toggle("is-scrolled", scrollY > 24);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min((scrollY / maxScroll) * 100, 100) : 0;
    scrollProgress.style.width = `${pct}%`;

    // Highlight active section nav link
    const sections = ["work", "services", "about", "credentials", "contact"];
    let current = "";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 180) {
        current = id;
      }
    }
    document.querySelectorAll(".site-nav .nav-link").forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  function closeMobileDrawer() {
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  }

  menuToggle.addEventListener("click", () => {
    const opening = !mobileDrawer.classList.contains("is-open");
    menuToggle.classList.toggle("is-open", opening);
    menuToggle.setAttribute("aria-expanded", String(opening));
    mobileDrawer.classList.toggle("is-open", opening);
    mobileDrawer.setAttribute("aria-hidden", String(!opening));
    document.body.classList.toggle("drawer-open", opening);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  /* ------------------------------------------------------------------------
     6. LIVE CLOCK & CURSOR GLOW
  ------------------------------------------------------------------------ */
  function updateClock() {
    const el = document.getElementById("liveTime");
    const tz = data.profile.timezone || "UTC";
    const tzLabel = data.profile.timezoneLabel || "";
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      el.textContent = `${formatted} ${tzLabel}`.trim();
    } catch {
      el.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let glowX = window.innerWidth / 2;
    let glowY = window.innerHeight / 2;
    let curX = glowX;
    let curY = glowY;
    let active = false;

    window.addEventListener(
      "pointermove",
      (e) => {
        glowX = e.clientX;
        glowY = e.clientY;
        if (!active) {
          active = true;
          cursorGlow.style.opacity = "1";
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      active = false;
      cursorGlow.style.opacity = "0";
    });

    function animateGlow() {
      curX += (glowX - curX) * 0.08;
      curY += (glowY - curY) * 0.08;
      cursorGlow.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    }
    requestAnimationFrame(animateGlow);
  }

  /* ------------------------------------------------------------------------
     7. SCROLL REVEAL OBSERVER (WITH FALLBACKS SO NOTHING STAYS HIDDEN)
  ------------------------------------------------------------------------ */
  function setupScrollReveal() {
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll(".reveal"));

    function revealAll() {
      targets.forEach((el) => el.classList.add("is-visible"));
    }

    if (prefersReduced || typeof window.IntersectionObserver !== "function") {
      revealAll();
      return;
    }

    function revealInViewport() {
      const cutoff = window.innerHeight + 80;
      targets.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < cutoff) {
          el.classList.add("is-visible");
        }
      });
    }

    // Mark above-the-fold and hero elements visible before activating opacity:0
    targets.forEach((el) => {
      if (el.closest(".hero")) {
        el.classList.add("is-visible");
      }
    });
    revealInViewport();
    document.documentElement.classList.add("js-reveal");

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    // Scroll fallback for fast scrolls or mobile browsers
    window.addEventListener("scroll", revealInViewport, { passive: true });
    window.addEventListener("resize", revealInViewport, { passive: true });
    // Safety net: guarantee all content is visible even if observer never fires
    setTimeout(revealAll, 1500);
  }

  /* ------------------------------------------------------------------------
     8. COPY EMAIL & TOAST
  ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  document.getElementById("copyEmailBtn").addEventListener("click", async () => {
    const email = data.profile.email;
    const textEl = document.getElementById("copyBtnText");
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
    textEl.textContent = "Copied";
    showToast(`Copied ${email}`);
    setTimeout(() => {
      textEl.textContent = "Copy";
    }, 2200);
  });

  /* ------------------------------------------------------------------------
     9. INQUIRY FORM
  ------------------------------------------------------------------------ */
  function setupInquiryForm() {
    const form = document.getElementById("inquiryForm");
    const errorEl = document.getElementById("formError");
    const successEl = document.getElementById("formSuccess");
    const successCopy = document.getElementById("formSuccessCopy");
    const resetBtn = document.getElementById("resetFormBtn");

    form.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        form.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");
        state.selectedFocus = chip.dataset.value;
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorEl.textContent = "";

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const timeline = document.getElementById("timelineSelect").value;
      const message = document.getElementById("projectMessage").value.trim();

      if (!name) {
        errorEl.textContent = "Please enter your name.";
        document.getElementById("senderName").focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = "Please enter a valid email address.";
        document.getElementById("senderEmail").focus();
        return;
      }

      if (message.length < 10) {
        errorEl.textContent = "Please include a brief note (10+ characters).";
        document.getElementById("projectMessage").focus();
        return;
      }

      // NOTE: Replace this demo confirmation with a fetch() POST to Formspree,
      // Resend, Web3Forms, or your own backend API when deploying live.
      successCopy.textContent = `Thanks, ${name}! Your ${state.selectedFocus.toLowerCase()} note (${timeline}) is validated and ready to send once you connect your preferred backend endpoint.`;
      form.hidden = true;
      successEl.hidden = false;
      showToast("Inquiry captured (demo mode)");
    });

    resetBtn.addEventListener("click", () => {
      form.reset();
      form.querySelectorAll(".chip").forEach((c, idx) => {
        c.classList.toggle("is-selected", idx === 0);
      });
      state.selectedFocus = "Full-Stack Project";
      successEl.hidden = true;
      form.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     INIT
  ------------------------------------------------------------------------ */
  hydrateProfile();
  hydrateSections();
  renderFilters();
  renderProjects();
  setupViewToggle();
  setupInquiryForm();
  setupScrollReveal();
})();
