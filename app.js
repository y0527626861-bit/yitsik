(() => {
  const ICONS = {
    language: `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m5 8 6 6"></path>
        <path d="m4 14 6-6 2-3"></path>
        <path d="M2 5h12"></path>
        <path d="M7 2h1"></path>
        <path d="m22 22-5-10-5 10"></path>
        <path d="M14 18h6"></path>
      </svg>`,
    book: `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
        <line x1="8" y1="7" x2="16" y2="7"></line>
        <line x1="8" y1="11" x2="14" y2="11"></line>
      </svg>`,
    dashboard: `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="9" rx="1.5"></rect>
        <rect x="14" y="3" width="7" height="5" rx="1.5"></rect>
        <rect x="14" y="12" width="7" height="9" rx="1.5"></rect>
        <rect x="3" y="16" width="7" height="5" rx="1.5"></rect>
      </svg>`,
    youtube: `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>`,
    history: `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
        <path d="M3 3v5h5"></path>
        <path d="M12 7v5l3 2"></path>
      </svg>`,
    sparkles: `
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
      </svg>`,
    play: `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
      </svg>`,
    arrow: `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="17" y1="17" x2="7" y2="7"></line>
        <polyline points="7 17 7 7 17 7"></polyline>
      </svg>`,
    copy: `
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
      </svg>`,
    check: `
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>`,
    whatsapp: `
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
      </svg>`,
    mail: `
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>`,
    clock: `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>`
  };

  // Elements
  const titleEl = document.getElementById("siteTitle");
  const subtitleEl = document.getElementById("siteSubtitle");
  const footerNoteEl = document.getElementById("footerNote");
  const statsStripEl = document.getElementById("statsStrip");
  const gridEl = document.getElementById("cardsGrid");
  const playlistsGridEl = document.getElementById("playlistsGrid");
  const playlistTopicFiltersEl = document.getElementById("playlistTopicFilters");
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const themeToggle = document.getElementById("themeToggle");
  const shareSiteBtn = document.getElementById("shareSiteBtn");
  const toastEl = document.getElementById("toast");

  // Hydrate site config
  if (typeof SITE_CONFIG !== "undefined") {
    titleEl.textContent = SITE_CONFIG.title;
    subtitleEl.textContent = SITE_CONFIG.subtitle;
    footerNoteEl.textContent = SITE_CONFIG.footerNote;
    document.title = SITE_CONFIG.title;
  }

  // Mini stats
  const liveToolsCount = ITEMS.filter((i) => i.status === "live" && i.category === "tools").length;
  const liveChannelsCount = ITEMS.filter((i) => i.status === "live" && i.category === "channels").length;
  const livePlaylistsCount = (typeof PLAYLISTS !== "undefined" ? PLAYLISTS : []).filter((p) => p.status === "live").length;
  statsStripEl.innerHTML = `
    <span class="stat-chip"><strong>${liveToolsCount}</strong> תוכנות חיות</span>
    <span class="stat-chip"><strong>${liveChannelsCount}</strong> ערוץ YouTube</span>
    <span class="stat-chip"><strong>${livePlaylistsCount}</strong> ${livePlaylistsCount === 1 ? "פלייליסט פעיל" : "פלייליסטים פעילים"}</span>
  `;

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  // Playful spark burst around clicked copy button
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

  // Clipboard helper with fallback (works over file:// too)
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // fall through to legacy method
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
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

  // Escape HTML safely
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getWhatsappUrl(item) {
    const msg = `${item.shareText || item.title}\n${item.url}`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }

  function getMailUrl(item) {
    const subject = item.title;
    const body = `${item.shareText || item.description}\n\n${item.url}`;
    return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function actionBarHtml(item) {
    return `
      <div class="card-actions">
        <button class="action-btn action-copy" type="button" data-url="${escapeHtml(item.url)}" data-title="${escapeHtml(item.title)}">
          <span class="btn-icon">${ICONS.copy}</span>
          <span class="btn-label">העתק קישור</span>
        </button>
        <a class="action-btn action-wa" href="${getWhatsappUrl(item)}" target="_blank" rel="noopener noreferrer" aria-label="שתף את ${escapeHtml(item.title)} בוואטסאפ">
          <span class="btn-icon">${ICONS.whatsapp}</span>
          <span>וואטסאפ</span>
        </a>
        <a class="action-btn action-mail" href="${getMailUrl(item)}" aria-label="שתף את ${escapeHtml(item.title)} במייל">
          <span class="btn-icon">${ICONS.mail}</span>
          <span>מייל</span>
        </a>
      </div>
    `;
  }

  // Render main cards
  function renderCards(filter = "all") {
    const list = filter === "all" ? ITEMS : ITEMS.filter((item) => item.category === filter);

    gridEl.innerHTML = list
      .map((item, idx) => {
        const isLive = item.status === "live" && item.url;
        const iconSvg = ICONS[item.icon] || ICONS.sparkles;
        const delay = `${idx * 55}ms`;
        const accent = item.accent || "indigo";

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

  // Render playlist topic filters + cards
  function setupPlaylists() {
    if (typeof PLAYLISTS === "undefined" || !PLAYLISTS.length) return;
    const topics = ["הכל", ...Array.from(new Set(PLAYLISTS.map((p) => p.topic)))];

    playlistTopicFiltersEl.innerHTML = topics
      .map(
        (t, idx) =>
          `<button class="topic-pill${idx === 0 ? " active" : ""}" data-topic="${escapeHtml(t)}" type="button">${escapeHtml(t)}</button>`
      )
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
              <div class="pl-meta">
                <span class="pl-topic">${escapeHtml(pl.topic)}</span>
              </div>
              <h3 class="pl-title">${escapeHtml(pl.title)}</h3>
              <p class="pl-desc">${escapeHtml(pl.description)}</p>
            </div>
            <div class="card-soon-bar">
              ${ICONS.clock}
              <span>פלייליסט נוסף בקרוב</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Spotlight mouse tracking on live cards
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".card.is-live");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
  });

  // Delegate copy link clicks across BOTH grids
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".action-copy");
    if (!btn) return;
    const url = btn.dataset.url;
    const title = btn.dataset.title;
    const ok = await copyText(url);

    if (ok) {
      const iconSpan = btn.querySelector(".btn-icon");
      const labelSpan = btn.querySelector(".btn-label");
      const prevLabel = labelSpan.textContent;
      btn.classList.add("is-copied");
      iconSpan.innerHTML = ICONS.check;
      labelSpan.textContent = "הועתק!";
      burstSparks(btn);
      showToast(`הקישור ל"${title}" הועתק!`);

      setTimeout(() => {
        btn.classList.remove("is-copied");
        iconSpan.innerHTML = ICONS.copy;
        labelSpan.textContent = prevLabel;
      }, 1700);
    } else {
      showToast("לא הצלחתי להעתיק — אפשר לפתוח ולהעתיק מהשורה למעלה");
    }
  });

  // Main category filters
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards(btn.dataset.filter);
    });
  });

  // Share whole site button
  shareSiteBtn.addEventListener("click", async () => {
    const ok = await copyText(window.location.href);
    if (ok) {
      burstSparks(shareSiteBtn);
      showToast("הקישור לאתר הועתק — אפשר לשתף!");
    } else {
      showToast("לא הצלחתי להעתיק את הקישור");
    }
  });

  // Theme toggle
  const savedTheme = localStorage.getItem("yitzhak-tools-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initialTheme);

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("yitzhak-tools-theme", next);
  });

  // Initial render
  renderCards("all");
  setupPlaylists();
})();
