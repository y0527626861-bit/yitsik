(() => {
  const ICONS = {
    language: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>`,
    book: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path><line x1="8" y1="7" x2="16" y2="7"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>`,
    dashboard: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="16" width="7" height="5" rx="1.5"></rect></svg>`,
    youtube: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    history: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l3 2"></path></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>`,
    play: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="17" y1="17" x2="7" y2="7"></line><polyline points="7 17 7 7 17 7"></polyline></svg>`,
    copy: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
    check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`
  };

  // Elements
  const brandNameEl = document.getElementById("brandName");
  const titleEl = document.getElementById("siteTitle");
  const subtitleEl = document.getElementById("siteSubtitle");
  const footerNoteEl = document.getElementById("footerNote");
  const statsStripEl = document.getElementById("statsStrip");
  const gridEl = document.getElementById("cardsGrid");
  const playlistsGridEl = document.getElementById("playlistsGrid");
  const playlistTopicFiltersEl = document.getElementById("playlistTopicFilters");
  const blogGridEl = document.getElementById("blogGrid");
  const socialButtonsEl = document.getElementById("socialButtons");
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const themeToggle = document.getElementById("themeToggle");
  const shareSiteBtn = document.getElementById("shareSiteBtn");
  const shareBookBtn = document.getElementById("shareBookBtn");
  const toastEl = document.getElementById("toast");

  // Modal elements
  const modal = document.getElementById("blogModal");
  const modalClose = document.getElementById("modalClose");
  const modalTag = document.getElementById("modalTag");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCta = document.getElementById("modalCta");

  if (typeof SITE_CONFIG !== "undefined") {
    brandNameEl.textContent = SITE_CONFIG.brandName;
    titleEl.textContent = SITE_CONFIG.title;
    subtitleEl.textContent = SITE_CONFIG.subtitle;
    footerNoteEl.textContent = SITE_CONFIG.footerNote;
  }

  // Stats
  const liveToolsCount = ITEMS.filter((i) => i.status === "live" && i.category === "tools").length;
  const livePlaylistsCount = (typeof PLAYLISTS !== "undefined" ? PLAYLISTS : []).filter((p) => p.status === "live").length;
  const blogCount = (typeof BLOG_POSTS !== "undefined" ? BLOG_POSTS : []).length;
  statsStripEl.innerHTML = `
    <span class="stat-chip"><strong>${liveToolsCount}</strong> תוכנות חיות</span>
    <span class="stat-chip"><strong>${livePlaylistsCount}</strong> ${livePlaylistsCount === 1 ? "פלייליסט פעיל" : "פלייליסטים פעילים"}</span>
    <span class="stat-chip"><strong>${blogCount}</strong> מאמרים</span>
  `;

  // Helpers
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function burstSparks(btn) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#4f46e5", "#ec4899", "#f59e0b", "#10b981", "#06b6d4"];
    for (let i = 0; i < 10; i++) {
      const spark = document.createElement("span");
      spark.className = "spark";
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 28;
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.background = colors[i % colors.length];
      spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * dist - 8}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 680);
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function actionBarHtml(item) {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${item.shareText || item.title}\n${item.url}`)}`;
    const mailUrl = `mailto:?subject=${encodeURIComponent(item.title)}&body=${encodeURIComponent(`${item.shareText || item.description}\n\n${item.url}`)}`;
    return `
      <div class="card-actions">
        <button class="action-btn action-copy" type="button" data-url="${escapeHtml(item.url)}" data-title="${escapeHtml(item.title)}">
          <span class="btn-icon">${ICONS.copy}</span>
          <span class="btn-label">העתק קישור</span>
        </button>
        <a class="action-btn action-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer" aria-label="שתף את ${escapeHtml(item.title)} בוואטסאפ">
          <span class="btn-icon">${ICONS.whatsapp}</span>
          <span>וואטסאפ</span>
        </a>
        <a class="action-btn action-mail" href="${mailUrl}" aria-label="שתף את ${escapeHtml(item.title)} במייל">
          <span class="btn-icon">${ICONS.mail}</span>
          <span>מייל</span>
        </a>
      </div>
    `;
  }

  // Main cards
  function renderCards(filter = "all") {
    const list = filter === "all" ? ITEMS : ITEMS.filter((item) => item.category === filter);
    gridEl.innerHTML = list
      .map((item, idx) => {
        const isLive = item.status === "live" && item.url;
        const iconSvg = ICONS[item.icon] || ICONS.sparkles;
        const accent = item.accent || "indigo";
        const delay = `${idx * 55}ms`;

        if (isLive) {
          return `
            <article class="card is-live" data-accent="${escapeHtml(accent)}" style="animation-delay:${delay}">
              <a class="card-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                <div class="card-banner">
                  <div class="banner-shimmer" aria-hidden="true"></div>
                  <div class="card-icon">${iconSvg}</div>
                  <span class="card-badge">${escapeHtml(item.badge)}</span>
                </div>
                <div class="card-body">
                  <h2 class="card-title">
                    <span>${escapeHtml(item.title)}</span>
                    <span class="card-open-arrow" aria-hidden="true">${ICONS.arrow}</span>
                  </h2>
                  <p class="card-desc">${escapeHtml(item.description)}</p>
                </div>
              </a>
              ${actionBarHtml(item)}
            </article>
          `;
        }

        return `
          <article class="card is-soon" data-accent="${escapeHtml(accent)}" style="animation-delay:${delay}">
            <div class="card-link">
              <div class="card-banner">
                <div class="card-icon">${iconSvg}</div>
                <span class="card-badge">${escapeHtml(item.badge || "בקרוב")}</span>
              </div>
              <div class="card-body">
                <h2 class="card-title"><span>${escapeHtml(item.title)}</span></h2>
                <p class="card-desc">${escapeHtml(item.description)}</p>
              </div>
            </div>
            <div class="card-soon-bar">
              ${ICONS.clock}
              <span>בהכנה — יעלה לכאן בקרוב</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Playlists
  function setupPlaylists() {
    if (typeof PLAYLISTS === "undefined" || !PLAYLISTS.length) return;
    const topics = ["הכל", ...Array.from(new Set(PLAYLISTS.map((p) => p.topic)))];
    playlistTopicFiltersEl.innerHTML = topics
      .map((t, idx) => `<button class="topic-pill${idx === 0 ? " active" : ""}" data-topic="${escapeHtml(t)}" type="button">${escapeHtml(t)}</button>`)
      .join("");
    renderPlaylists("הכל");
    playlistTopicFiltersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".topic-pill");
      if (!btn) return;
      playlistTopicFiltersEl.querySelectorAll(".topic-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlaylists(btn.dataset.topic);
    });
  }

  function renderPlaylists(topic = "הכל") {
    const list = topic === "הכל" ? PLAYLISTS : PLAYLISTS.filter((p) => p.topic === topic);
    playlistsGridEl.innerHTML = list
      .map((pl) => {
        const isLive = pl.status === "live" && pl.url;
        const accent = pl.accent || "violet";
        if (isLive) {
          return `
            <article class="pl-card is-live" data-accent="${escapeHtml(accent)}">
              <a class="pl-top" href="${escapeHtml(pl.url)}" target="_blank" rel="noopener noreferrer">
                <div class="pl-meta">
                  <span class="pl-topic">${ICONS.play} ${escapeHtml(pl.topic)}</span>
                  <span class="card-open-arrow" aria-hidden="true">${ICONS.arrow}</span>
                </div>
                <h3 class="pl-title">${escapeHtml(pl.title)}</h3>
                <p class="pl-desc">${escapeHtml(pl.description)}</p>
              </a>
              ${actionBarHtml(pl)}
            </article>
          `;
        }
        return `
          <article class="pl-card is-soon" data-accent="${escapeHtml(accent)}">
            <div class="pl-top">
              <div class="pl-meta"><span class="pl-topic">${escapeHtml(pl.topic)}</span></div>
              <h3 class="pl-title">${escapeHtml(pl.title)}</h3>
              <p class="pl-desc">${escapeHtml(pl.description)}</p>
            </div>
            <div class="card-soon-bar">${ICONS.clock}<span>פלייליסט נוסף בקרוב</span></div>
          </article>
        `;
      })
      .join("");
  }

  // Book section
  function setupBook() {
    if (typeof BOOK_INFO === "undefined") return;
    document.getElementById("bookBadge").textContent = BOOK_INFO.badge;
    document.getElementById("bookHeading").textContent = BOOK_INFO.title;
    document.getElementById("bookTagline").textContent = BOOK_INFO.tagline;
    document.getElementById("bookDesc").textContent = BOOK_INFO.description;
    document.getElementById("bookHighlights").innerHTML = BOOK_INFO.highlights
      .map((h) => `<span class="book-pill">${escapeHtml(h)}</span>`)
      .join("");
  }

  // Blog section + modal
  function setupBlog() {
    if (typeof BLOG_POSTS === "undefined" || !BLOG_POSTS.length) return;
    blogGridEl.innerHTML = BLOG_POSTS.map(
      (post) => `
        <article class="blog-card" data-accent="${escapeHtml(post.accent || "indigo")}">
          <div class="pl-meta">
            <span class="pl-topic">${escapeHtml(post.tag)}</span>
            <span class="blog-date">${escapeHtml(post.date)}</span>
          </div>
          <h3 class="blog-title">${escapeHtml(post.title)}</h3>
          <p class="blog-excerpt">${escapeHtml(post.excerpt)}</p>
          <button class="blog-read-btn" type="button" data-post-id="${escapeHtml(post.id)}">קרא עוד ←</button>
        </article>
      `
    ).join("");

    blogGridEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".blog-read-btn");
      if (!btn) return;
      const post = BLOG_POSTS.find((p) => p.id === btn.dataset.postId);
      if (!post) return;
      modalTag.textContent = post.tag;
      modalDate.textContent = post.date;
      modalTitle.textContent = post.title;
      modalBody.innerHTML = post.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
      if (post.ctaUrl && post.ctaLabel) {
        modalCta.style.display = "inline-flex";
        modalCta.textContent = post.ctaLabel;
        modalCta.href = post.ctaUrl;
        if (post.ctaUrl.startsWith("#")) {
          modalCta.removeAttribute("target");
          modalCta.onclick = () => closeModal();
        } else {
          modalCta.setAttribute("target", "_blank");
          modalCta.onclick = null;
        }
      } else {
        modalCta.style.display = "none";
      }
      modal.hidden = false;
    });
  }

  function closeModal() { modal.hidden = true; }
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  // Contact & Social buttons
  function setupSocials() {
    const ytHtml = `<a class="social-btn yt" href="${escapeHtml(SITE_CONFIG.youtubeChannelUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.youtube}<span>ערוץ YouTube</span></a>`;
    const fbHtml = SITE_CONFIG.facebookUrl
      ? `<a class="social-btn fb" href="${escapeHtml(SITE_CONFIG.facebookUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.facebook}<span>פייסבוק</span></a>`
      : `<button class="social-btn fb is-soon" type="button" id="fbSoonBtn">${ICONS.facebook}<span>פייסבוק — בקרוב</span></button>`;
    const waHtml = SITE_CONFIG.whatsappNumber
      ? `<a class="social-btn wa" href="https://wa.me/${escapeHtml(SITE_CONFIG.whatsappNumber)}?text=${encodeURIComponent("היי יצחק, הגעתי דרך האתר yitsik.pages.dev")}" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>וואטסאפ ישיר</span></a>`
      : "";
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const mailHref = SITE_CONFIG.contactEmail
      ? isMobile
        ? `mailto:${escapeHtml(SITE_CONFIG.contactEmail)}`
        : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_CONFIG.contactEmail)}`
      : "";
    const mailHtml = SITE_CONFIG.contactEmail
      ? `<a class="social-btn mail" href="${mailHref}"${isMobile ? "" : ' target="_blank" rel="noopener noreferrer"'} aria-label="שליחת מייל ליצחק גולדברג">${ICONS.mail}<span>מייל</span></a>`
      : "";
    const shareHtml = `<button class="social-btn share" type="button" id="copySiteSocialBtn">${ICONS.copy}<span>העתק קישור לאתר</span></button>`;

    socialButtonsEl.innerHTML = waHtml + mailHtml + ytHtml + fbHtml + shareHtml;

    const fbSoon = document.getElementById("fbSoonBtn");
    if (fbSoon) {
      fbSoon.addEventListener("click", () => showToast("דף הפייסבוק יחובר לכאן בקרוב!"));
    }
    const copyBtn = document.getElementById("copySiteSocialBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(window.location.href);
        if (ok) { burstSparks(copyBtn); showToast("הקישור לאתר הועתק!"); }
      });
    }
  }

  // Spotlight hover
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".card.is-live");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  });

  // Delegate copy clicks
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".action-copy[data-url]");
    if (!btn) return;
    const ok = await copyText(btn.dataset.url);
    if (ok) {
      const iconSpan = btn.querySelector(".btn-icon");
      const labelSpan = btn.querySelector(".btn-label");
      const prevLabel = labelSpan.textContent;
      btn.classList.add("is-copied");
      iconSpan.innerHTML = ICONS.check;
      labelSpan.textContent = "הועתק!";
      burstSparks(btn);
      showToast(`הקישור ל"${btn.dataset.title}" הועתק!`);
      setTimeout(() => {
        btn.classList.remove("is-copied");
        iconSpan.innerHTML = ICONS.copy;
        labelSpan.textContent = prevLabel;
      }, 1700);
    }
  });

  // Category filters
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards(btn.dataset.filter);
    });
  });

  // Share whole site
  shareSiteBtn.addEventListener("click", async () => {
    const ok = await copyText(window.location.href);
    if (ok) { burstSparks(shareSiteBtn); showToast("הקישור לאתר הועתק — אפשר לשתף!"); }
  });

  // Share book anchor
  shareBookBtn.addEventListener("click", async () => {
    const url = `${window.location.origin}${window.location.pathname}#book`;
    const ok = await copyText(url);
    if (ok) { burstSparks(shareBookBtn); showToast("הקישור לאזור הספר הועתק!"); }
  });

  // Theme toggle
  const savedTheme = localStorage.getItem("yitzhak-tools-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", savedTheme || (prefersDark ? "dark" : "light"));
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("yitzhak-tools-theme", next);
  });

  // Init
  renderCards("all");
  setupPlaylists();
  setupBook();
  setupBlog();
  setupSocials();
})();
