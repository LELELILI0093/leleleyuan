(function () {
  "use strict";

  const ARROW = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5"/></svg>';
  const mode = document.body.getAttribute("data-mode") || "home";
  const base = document.body.getAttribute("data-base") || "./";
  const cfg = window.HUB_CONFIG || { brand: "趣味游乐场", subtitle: "免登录 · 打开即玩", footerNote: "测完可保存专属海报" };
  const catalog = (window.CATALOG || []).filter((item) => !item.hidden);

  let activeFilter = mode === "tests" ? "type:test" : mode === "games" ? "type:game" : "all";
  let searchQuery = "";
  let viewMode = "grid"; // "grid" | "list"
  try {
    const savedView = localStorage.getItem("lele_hub_view");
    if (savedView === "list" || savedView === "grid") viewMode = savedView;
  } catch (e) {}

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function coverUrl(cover) {
    if (!cover) return "";
    if (/^https?:|^data:/.test(cover)) return cover;
    return base + cover.replace(/^\.\//, "");
  }

  function itemHref(item) {
    return `${base}${encodeURIComponent(item.slug)}/`;
  }

  function splitTitle(full) {
    const parts = String(full || "").split(" · ");
    return { main: parts[0] || full, sub: parts.slice(1).join(" · ") };
  }

  /* Recently Played Tracker */
  function getRecentSlugs() {
    try {
      const raw = localStorage.getItem("lele_hub_recent");
      const arr = JSON.parse(raw || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function recordVisit(slug) {
    try {
      const prev = getRecentSlugs().filter((s) => s !== slug);
      prev.unshift(slug);
      localStorage.setItem("lele_hub_recent", JSON.stringify(prev.slice(0, 4)));
    } catch (e) {}
  }

  /* Filter Logic */
  function getFilterOptions() {
    const testCount = catalog.filter((i) => i.type === "test").length;
    const gameCount = catalog.filter((i) => i.type === "game").length;
    const tagSet = ["占卜玄学", "治愈萌宠", "抽象整活", "深度人格", "职场生存"];
    const opts = [
      { id: "all", label: "全部", count: catalog.length },
      { id: "type:test", label: "性格测试", count: testCount },
      { id: "type:game", label: "互动游戏", count: gameCount }
    ];
    tagSet.forEach((tag) => {
      const cnt = catalog.filter((i) => Array.isArray(i.tags) && i.tags.includes(tag)).length;
      if (cnt > 0) opts.push({ id: `tag:${tag}`, label: tag, count: cnt });
    });
    return opts;
  }

  function filterCatalog() {
    const q = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      if (activeFilter === "type:test" && item.type !== "test") return false;
      if (activeFilter === "type:game" && item.type !== "game") return false;
      if (activeFilter.startsWith("tag:")) {
        const tag = activeFilter.slice(4);
        if (!Array.isArray(item.tags) || !item.tags.includes(tag)) return false;
      }
      if (q) {
        const hay = `${item.title} ${item.desc} ${item.meta} ${(item.tags || []).join(" ")} ${item.slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* Renderers */
  function renderShelfCard(item) {
    const t = splitTitle(item.title);
    const img = item.cover ? `<img src="${esc(coverUrl(item.cover))}" alt="${esc(item.title)}" loading="lazy" />` : "";
    return `
      <a class="shelf-card" href="${itemHref(item)}" data-slug="${esc(item.slug)}">
        <div class="shelf-thumb">
          ${img}
          <span class="tag-badge tag-new">NEW</span>
        </div>
        <div class="shelf-body">
          <h3 class="shelf-title">${esc(t.main)}</h3>
          <span class="shelf-sub">${esc(t.sub || item.meta)}</span>
        </div>
      </a>`;
  }

  function renderGridCard(item) {
    const t = splitTitle(item.title);
    const img = item.cover ? `<img src="${esc(coverUrl(item.cover))}" alt="${esc(item.title)}" loading="lazy" />` : "";
    const shortMeta = String(item.meta || "").split(" · ").slice(0, 2).join(" · ");
    const badge = item.isNew
      ? '<span class="tag-badge tag-new">NEW</span>'
      : `<span class="tag-badge tag-type">${item.type === "game" ? "游戏" : "测试"}</span>`;
    return `
      <a class="grid-card" href="${itemHref(item)}" data-slug="${esc(item.slug)}">
        <div class="grid-thumb">
          ${img}
          ${badge}
        </div>
        <div class="grid-body">
          <h3 class="grid-title">${esc(t.main)}</h3>
          ${t.sub ? `<div class="grid-sub">${esc(t.sub)}</div>` : ""}
          <div class="grid-foot">
            <span class="item-meta num">${esc(shortMeta)}</span>
            <span class="item-go">${ARROW}</span>
          </div>
        </div>
      </a>`;
  }

  function renderListCard(item) {
    const img = item.cover ? `<img src="${esc(coverUrl(item.cover))}" alt="${esc(item.title)}" loading="lazy" />` : "";
    const badge = item.isNew
      ? '<span class="tag-badge tag-new">NEW</span>'
      : `<span class="tag-badge tag-type">${item.type === "game" ? "游戏" : "测试"}</span>`;
    return `
      <a class="list-card" href="${itemHref(item)}" data-slug="${esc(item.slug)}">
        <div class="list-thumb">
          ${img}
          ${badge}
        </div>
        <div class="list-body">
          <h3 class="list-title">${esc(item.title)}</h3>
          <p class="list-desc">${esc(item.desc)}</p>
          <div class="list-foot">
            <span class="item-meta num">${esc(item.meta)}</span>
            <span class="item-go">开玩 ${ARROW}</span>
          </div>
        </div>
      </a>`;
  }

  function renderFilterStrip() {
    const strip = document.getElementById("filter-strip");
    if (!strip) return;
    const opts = getFilterOptions();
    strip.innerHTML = opts.map((o) => `
      <button type="button" class="filter-pill ${activeFilter === o.id ? "active" : ""}" data-filter="${esc(o.id)}">
        ${esc(o.label)}<span class="pill-num num">${o.count}</span>
      </button>
    `).join("");

    strip.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilterStrip();
        renderFeed();
      });
    });
  }

  function renderFeed() {
    const feed = document.getElementById("hub-feed");
    if (!feed) return;

    const filtered = filterCatalog();
    const isDefaultHome = activeFilter === "all" && !searchQuery.trim();
    let html = "";

    /* 1. Recently Played Strip (if any) */
    if (isDefaultHome) {
      const recentItems = getRecentSlugs()
        .map((s) => catalog.find((i) => i.slug === s))
        .filter(Boolean);
      if (recentItems.length) {
        html += `
          <div class="recent-strip">
            <span class="recent-label">最近玩过</span>
            ${recentItems.map((item) => `
              <a class="recent-chip" href="${itemHref(item)}" data-slug="${esc(item.slug)}">${esc(splitTitle(item.title).main)}</a>
            `).join("")}
          </div>`;
      }
    }

    /* 2. Latest Releases Horizontal Shelf (Default Home Only) */
    if (isDefaultHome) {
      const newest = catalog.filter((i) => i.isNew);
      const shelfList = newest.length >= 3 ? newest : catalog.slice(0, 4);
      html += `
        <section class="section-group">
          <div class="section-head">
            <div class="section-head-left">
              <h2 class="section-title">最新上新</h2>
              <span class="section-count">近期更新</span>
            </div>
          </div>
          <div class="new-shelf">${shelfList.map(renderShelfCard).join("")}</div>
        </section>`;
    }

    /* 3. Main Catalog Section with Grid/List Toggle */
    const sectionLabel = searchQuery.trim()
      ? `搜索「${searchQuery.trim()}」`
      : activeFilter === "all"
        ? "全部作品"
        : activeFilter === "type:test"
          ? "性格测试"
          : activeFilter === "type:game"
            ? "互动游戏"
            : activeFilter.slice(4);

    if (!filtered.length) {
      html += `
        <div class="empty-box">
          <div>没找到符合条件的作品，换个关键词试试？</div>
          <button type="button" class="empty-reset" id="empty-reset">查看全部作品</button>
        </div>`;
    } else {
      const itemsHtml = viewMode === "list"
        ? `<div class="card-list">${filtered.map(renderListCard).join("")}</div>`
        : `<div class="card-grid">${filtered.map(renderGridCard).join("")}</div>`;

      html += `
        <section class="section-group">
          <div class="section-head">
            <div class="section-head-left">
              <h2 class="section-title">${esc(sectionLabel)}</h2>
              <span class="section-count num">共 ${filtered.length} 项</span>
            </div>
            <div class="view-toggle" role="group" aria-label="视图切换">
              <button type="button" class="view-btn ${viewMode === "grid" ? "active" : ""}" data-view="grid" aria-label="双列网格视图">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.2"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1.2"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1.2"/><rect x="9" y="9" width="5.5" height="5.5" rx="1.2"/></svg>
              </button>
              <button type="button" class="view-btn ${viewMode === "list" ? "active" : ""}" data-view="list" aria-label="清单详情视图">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><rect x="1.5" y="2.2" width="13" height="2.4" rx="1"/><rect x="1.5" y="6.8" width="13" height="2.4" rx="1"/><rect x="1.5" y="11.4" width="13" height="2.4" rx="1"/></svg>
              </button>
            </div>
          </div>
          ${itemsHtml}
        </section>`;
    }

    feed.innerHTML = html;

    /* Bind visit tracking + view toggle + empty reset */
    feed.querySelectorAll("a[data-slug]").forEach((a) => {
      a.addEventListener("click", () => recordVisit(a.dataset.slug));
    });
    feed.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.dataset.view;
        try { localStorage.setItem("lele_hub_view", viewMode); } catch (e) {}
        renderFeed();
      });
    });
    const resetBtn = document.getElementById("empty-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        searchQuery = "";
        activeFilter = "all";
        const inp = document.getElementById("hub-search");
        const clr = document.getElementById("search-clear");
        if (inp) inp.value = "";
        if (clr) clr.classList.remove("show");
        renderFilterStrip();
        renderFeed();
      });
    }
  }

  /* Random Blind-Box Picker ("随机一局") */
  let lastRandomSlug = "";
  function openRandomPicker() {
    const pool = catalog.length > 1 ? catalog.filter((i) => i.slug !== lastRandomSlug) : catalog;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    lastRandomSlug = pick.slug;

    const modal = document.getElementById("random-modal-backdrop");
    if (!modal) return;
    document.getElementById("rm-img").src = coverUrl(pick.cover);
    document.getElementById("rm-img").alt = pick.title;
    document.getElementById("rm-title").textContent = pick.title;
    document.getElementById("rm-desc").textContent = pick.desc;
    const goLink = document.getElementById("rm-go");
    goLink.href = itemHref(pick);
    goLink.onclick = () => recordVisit(pick.slug);
    modal.classList.add("open");
  }

  /* Initialize Branding & Events */
  const brandEl = document.getElementById("hub-brand");
  const subEl = document.getElementById("hub-sub");
  const footBrandEl = document.getElementById("hub-foot-brand");
  const footNoteEl = document.getElementById("hub-foot-note");
  if (brandEl) brandEl.textContent = cfg.brand;
  if (subEl) subEl.textContent = cfg.subtitle;
  if (footBrandEl) footBrandEl.textContent = cfg.brand;
  if (footNoteEl) footNoteEl.textContent = cfg.footerNote;

  const searchInp = document.getElementById("hub-search");
  const searchClr = document.getElementById("search-clear");
  if (searchInp) {
    searchInp.addEventListener("input", () => {
      searchQuery = searchInp.value;
      if (searchClr) searchClr.classList.toggle("show", searchQuery.length > 0);
      renderFeed();
    });
  }
  if (searchClr) {
    searchClr.addEventListener("click", () => {
      searchQuery = "";
      if (searchInp) { searchInp.value = ""; searchInp.focus(); }
      searchClr.classList.remove("show");
      renderFeed();
    });
  }

  const randBtn = document.getElementById("random-btn");
  if (randBtn) randBtn.addEventListener("click", openRandomPicker);
  const rmReroll = document.getElementById("rm-reroll");
  if (rmReroll) rmReroll.addEventListener("click", openRandomPicker);
  const rmClose = document.getElementById("rm-close");
  const rmBackdrop = document.getElementById("random-modal-backdrop");
  if (rmClose && rmBackdrop) {
    rmClose.addEventListener("click", () => rmBackdrop.classList.remove("open"));
    rmBackdrop.addEventListener("click", (e) => { if (e.target === rmBackdrop) rmBackdrop.classList.remove("open"); });
  }

  renderFilterStrip();
  renderFeed();
})();
