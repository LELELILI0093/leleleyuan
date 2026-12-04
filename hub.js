(function () {
  const ARROW = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5"/></svg>';
  const mode = document.body.getAttribute("data-mode") || "home";
  const base = document.body.getAttribute("data-base") || "./";
  const cfg = window.HUB_CONFIG || { brand: "趣味游乐场", subtitle: "免登录 · 打开即玩", footerNote: "测完可保存专属海报" };
  const catalog = (window.CATALOG || []).filter((item) => !item.hidden);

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

  function renderFeatured(item) {
    const href = `${base}${encodeURIComponent(item.slug)}/`;
    const img = item.cover ? `<img src="${esc(coverUrl(item.cover))}" alt="${esc(item.title)}" loading="lazy" />` : "";
    return `
      <a class="featured-card" href="${href}">
        <div class="featured-media">
          ${img}
          <span class="badge-hot">主推</span>
        </div>
        <div class="featured-body">
          <h3 class="featured-title">${esc(item.title)}</h3>
          <p class="featured-desc">${esc(item.desc)}</p>
          <div class="featured-foot">
            <span class="item-meta num">${esc(item.meta)}</span>
            <span class="item-go">开玩 ${ARROW}</span>
          </div>
        </div>
      </a>`;
  }

  function renderGridCard(item) {
    const href = `${base}${encodeURIComponent(item.slug)}/`;
    const img = item.cover ? `<img src="${esc(coverUrl(item.cover))}" alt="${esc(item.title)}" loading="lazy" />` : "";
    const shortMeta = String(item.meta || "").split(" · ").slice(0, 2).join(" · ");
    return `
      <a class="grid-card" href="${href}">
        <div class="grid-thumb">${img}</div>
        <div class="grid-body">
          <h3 class="grid-title">${esc(item.title)}</h3>
          <div class="grid-meta">
            <span class="item-meta num">${esc(shortMeta)}</span>
            <span class="item-go">${ARROW}</span>
          </div>
        </div>
      </a>`;
  }

  function renderSection(title, items, allowFeatured) {
    if (!items.length) return "";
    let featuredItem = null;
    let rest = items;
    if (allowFeatured && items.length > 2) {
      const idx = items.findIndex((i) => i.featured);
      const pick = idx >= 0 ? idx : 0;
      featuredItem = items[pick];
      rest = items.filter((_, i) => i !== pick);
    }
    const gridHtml = rest.length ? `<div class="card-grid">${rest.map(renderGridCard).join("")}</div>` : "";
    return `
      <section class="section-group">
        <div class="section-head">
          <h2 class="section-title">${esc(title)}</h2>
          <span class="section-count num">共 ${items.length} 项</span>
        </div>
        ${featuredItem ? renderFeatured(featuredItem) : ""}
        ${gridHtml}
      </section>`;
  }

  const brandEl = document.getElementById("hub-brand");
  const subEl = document.getElementById("hub-sub");
  const footBrandEl = document.getElementById("hub-foot-brand");
  const footNoteEl = document.getElementById("hub-foot-note");
  if (brandEl) brandEl.textContent = cfg.brand;
  if (subEl) subEl.textContent = cfg.subtitle;
  if (footBrandEl) footBrandEl.textContent = cfg.brand;
  if (footNoteEl) footNoteEl.textContent = cfg.footerNote;

  const feed = document.getElementById("hub-feed");
  if (!feed) return;

  const tests = catalog.filter((i) => i.type === "test");
  const games = catalog.filter((i) => i.type === "game");

  if (mode === "tests") {
    feed.innerHTML = renderSection("性格测试", tests, true);
  } else if (mode === "games") {
    feed.innerHTML = renderSection("互动游戏", games, true);
  } else {
    feed.innerHTML = renderSection("性格测试", tests, true) + renderSection("互动游戏", games, true);
  }
})();
