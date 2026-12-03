/* =========================================================
   Harry · Editorial Personal Site & Blog Engine
   Hash 路由 + 零依赖 Markdown + 高定唱片封套 + 胶片/细腻网点肖像 + ⌘K
   ========================================================= */

const DATA = window.HARRY_CONTENT;
const SITE = DATA.site;

/* ================= 工具函数 ================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function estimateReadTime(md) {
  const plain = md.replace(/```[\s\S]*?```/g, " ").replace(/[#>*`|\-\n]/g, "");
  const chars = plain.replace(/\s+/g, "").length;
  const mins = Math.max(2, Math.ceil(chars / 380));
  return { chars, mins };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
}

/* ================= Web Audio 轻触音效与黑胶和弦 ================= */
let audioCtx = null;
let soundEnabled = true;
let audioTimer = null;
let isAudioPlaying = false;
let activeAlbumIdx = 3;
let openBookIdx = 0;
let currentSceneIdx = 0;
// 默认展示真实 35mm 胶片质感，细腻网点可随时切换
let portraitViewMode = "film";
let blogFilterCat = "全部";
let blogSearchQuery = "";

function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTapClick(freq = 540) {
  if (!soundEnabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.48, now + 0.032);
  gain.gain.setValueAtTime(0.024, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

function playChordForAlbum(album) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  album.chord.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, now + i * 0.06);
    gain.gain.setValueAtTime(0.0001, now + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.024, now + i * 0.06 + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 1.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.06);
    osc.stop(now + i * 0.06 + 2.0);
  });
}

function toggleAlbumPreview() {
  if (isAudioPlaying) {
    isAudioPlaying = false;
    clearInterval(audioTimer);
    playTapClick(380);
  } else {
    isAudioPlaying = true;
    playChordForAlbum(DATA.albums[activeAlbumIdx]);
    audioTimer = setInterval(() => {
      if (isAudioPlaying) playChordForAlbum(DATA.albums[activeAlbumIdx]);
    }, 2400);
  }
  syncAudioUI();
}

function syncAudioUI() {
  const eq = document.getElementById("audioEq");
  const hint = document.getElementById("albumPlayHint");
  const disc = document.getElementById("miniVinylDisc");
  if (eq) eq.classList.toggle("is-playing", isAudioPlaying);
  if (hint) hint.textContent = isAudioPlaying ? "暂停" : "试听";
  if (disc) disc.classList.toggle("is-spinning", isAudioPlaying);
  updateCoverFlow();
}

/* ================= 细腻印刷半色调网点肖像（彩蛋模式） ================= */
const BAYER_8 = [
  [0, 48, 12, 60, 3, 51, 15, 63],
  [32, 16, 44, 28, 35, 19, 47, 31],
  [8, 56, 4, 52, 11, 59, 7, 55],
  [40, 24, 36, 20, 43, 27, 39, 23],
  [2, 50, 14, 62, 1, 49, 13, 61],
  [34, 18, 46, 30, 33, 17, 45, 29],
  [10, 58, 6, 54, 9, 57, 5, 53],
  [42, 26, 38, 22, 41, 25, 37, 21]
];

function renderFineHalftonePortrait(canvas, mode) {
  if (!canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);

  const isDark = document.documentElement.classList.contains("dark");
  ctx.fillStyle = isDark ? "#e6e1d7" : "#262421";

  const hex = window.PORTRAIT_GRIDS && window.PORTRAIT_GRIDS[mode];
  if (!hex) return;
  const srcSize = 72;
  const step = 3;
  const cols = Math.floor(w / step);
  const rows = Math.floor(h / step);

  for (let y = 0; y < rows; y++) {
    const sy = Math.min(srcSize - 1, Math.floor((y / rows) * srcSize));
    for (let x = 0; x < cols; x++) {
      const sx = Math.min(srcSize - 1, Math.floor((x / cols) * srcSize));
      const byteIdx = (sy * srcSize + sx) * 2;
      const lum = parseInt(hex.slice(byteIdx, byteIdx + 2), 16) / 255;
      if (lum > 0.9) continue;
      const threshold = (BAYER_8[y & 7][x & 7] + 0.5) / 64;
      if (lum * 1.12 < threshold) {
        // 用柔和的微圆点替代硬锯齿方块，呈现胶印网点质感
        ctx.beginPath();
        ctx.arc(x * step + step * 0.5, y * step + step * 0.5, 1.05, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

/* ================= 零依赖 Markdown 渲染器（带 TOC 提取） ================= */
function formatInline(text) {
  let s = escapeHtml(text);
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codes.length;
    codes.push(`<code>${code}</code>`);
    return `@@CODE${idx}@@`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|#\/[^\s)]+)\)/g, (_, label, url) => {
    const ext = url.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
    return `<a class="project-link-btn" href="${url}"${ext}>${label}</a>`;
  });
  s = s.replace(/@@CODE(\d+)@@/g, (_, idx) => codes[Number(idx)]);
  return s;
}

function renderMarkdown(md) {
  const codeBlocks = [];
  const raw = String(md || "").replace(/\r\n/g, "\n");
  const stripped = raw.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, body) => {
    const idx = codeBlocks.length;
    codeBlocks.push({ lang: lang || "text", body: body.replace(/\n$/, "") });
    return `\n@@FENCE_${idx}@@\n`;
  });

  const lines = stripped.split("\n");
  const out = [];
  const toc = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) { i++; continue; }

    const fenceMatch = trimmed.match(/^@@FENCE_(\d+)@@$/);
    if (fenceMatch) {
      const blk = codeBlocks[Number(fenceMatch[1])];
      out.push(`
        <div class="code-block-wrap">
          <div class="code-block-head">
            <span>${escapeHtml(blk.lang.toUpperCase())}</span>
            <button type="button" class="code-copy-btn" data-copy-code="${Number(fenceMatch[1])}">复制</button>
          </div>
          <pre><code>${escapeHtml(blk.body)}</code></pre>
        </div>
      `);
      i++;
      continue;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1].trim();
      const src = imgMatch[2].trim();
      out.push(`
        <figure class="prose-figure">
          <button type="button" class="prose-figure-btn" data-zoom-src="${escapeHtml(src)}" data-zoom-alt="${escapeHtml(alt)}" title="点击放大查看高清原图">
            <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" decoding="async" />
          </button>
          ${alt ? `<figcaption>${escapeHtml(alt)}</figcaption>` : ""}
        </figure>
      `);
      i++;
      continue;
    }

    const hMatch = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const titleText = hMatch[2].trim();
      const id = `sec-${toc.length + 1}`;
      toc.push({ id, text: titleText.replace(/`/g, ""), level });
      out.push(`<h${level} id="${id}">${formatInline(titleText)}</h${level}>`);
      i++;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      if (quoteLines[0] && /^\[!(NOTE|TIP|IMPORTANT)\]/i.test(quoteLines[0])) {
        const label = quoteLines[0].replace(/^\[!|\]$/g, "").toUpperCase();
        const bodyHtml = quoteLines.slice(1).map((l) => formatInline(l)).join("<br/>");
        out.push(`<div class="prose-callout"><span class="prose-callout-label">${label}</span>${bodyHtml}</div>`);
      } else {
        out.push(`<blockquote>${quoteLines.map((l) => formatInline(l)).join("<br/>")}</blockquote>`);
      }
      continue;
    }

    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|\s*[-:]+/.test(lines[i + 1].trim())) {
      const parseCells = (row) =>
        row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const headers = parseCells(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseCells(lines[i]));
        i++;
      }
      out.push(`
        <table>
          <thead><tr>${headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      `);
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      out.push(`<ul>${items.map((it) => `<li>${formatInline(it)}</li>`).join("")}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      out.push(`<ol>${items.map((it) => `<li>${formatInline(it)}</li>`).join("")}</ol>`);
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)\s]+\)$/.test(lines[i].trim()) &&
      !/^@@FENCE_\d+@@$/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${formatInline(para.join(" "))}</p>`);
  }

  return { html: out.join("\n"), toc, codeBlocks };
}

/* ================= 便签本地持久化 ================= */
function loadNotes() {
  try {
    const raw = localStorage.getItem("harry_blog_notes_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return DATA.defaultNotes.slice();
}

function saveNotes(notes) {
  try {
    localStorage.setItem("harry_blog_notes_v1", JSON.stringify(notes));
  } catch (e) {}
}

let stickyNotes = loadNotes();

/* ================= 高定瑞士平面 / ECM 黑胶封套绘制 ================= */
function paintAlbumArt(canvas, album, idx) {
  const ctx = canvas.getContext("2d");
  const s = canvas.width;
  const [c0, c1, c2] = album.palette;

  // 底色
  ctx.fillStyle = c0;
  ctx.fillRect(0, 0, s, s);

  // 克制现代主义封套构图
  if (album.style === "noir-crimson") {
    const g = ctx.createRadialGradient(s * 0.52, s * 0.44, s * 0.04, s * 0.5, s * 0.5, s * 0.72);
    g.addColorStop(0, "#c83828");
    g.addColorStop(0.42, "#6c1418");
    g.addColorStop(1, "#12090a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "rgba(250,235,215,0.16)";
    ctx.lineWidth = 1.2;
    [0.2, 0.31, 0.42].forEach((r) => {
      ctx.beginPath();
      ctx.arc(s * 0.52, s * 0.44, s * r, 0, Math.PI * 2);
      ctx.stroke();
    });
  } else if (album.style === "vinyl-sun") {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, "#1c191d");
    g.addColorStop(1, "#2f2320");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.arc(s * 0.54, s * 0.45, s * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(240,217,181,0.28)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(s * 0.1, s * 0.72);
    ctx.lineTo(s * 0.9, s * 0.72);
    ctx.stroke();
  } else if (album.style === "editorial-frame") {
    ctx.fillStyle = "#f2efe8";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#1f4234";
    ctx.fillRect(s * 0.14, s * 0.16, s * 0.72, s * 0.54);
    ctx.strokeStyle = "rgba(242,239,232,0.28)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(s * 0.19, s * 0.21, s * 0.62, s * 0.44);
  } else if (album.style === "chrome-split") {
    ctx.fillStyle = "#141416";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#e6e2d9";
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.45, s * 0.26, Math.PI * 0.5, Math.PI * 1.5);
    ctx.fill();
    ctx.fillStyle = "#c99b53";
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.45, s * 0.26, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.fill();
  } else if (album.style === "neon-rain") {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#121a2b");
    g.addColorStop(0.65, "#231a30");
    g.addColorStop(1, "#121118");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#d95b6e";
    ctx.beginPath();
    ctx.arc(s * 0.66, s * 0.34, s * 0.17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    for (let k = 0; k < 5; k++) {
      ctx.fillRect(s * (0.12 + k * 0.17), s * 0.56, 1.5, s * 0.18);
    }
  } else if (album.style === "prism-type") {
    ctx.fillStyle = "#141413";
    ctx.fillRect(0, 0, s, s);
    ["#d1572e", "#dca944", "#558c4d", "#3c73a8", "#9f4460"].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(s * 0.14, s * (0.2 + i * 0.095), s * (0.72 - i * 0.06), s * 0.052);
    });
  } else if (album.style === "jazz-mono") {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, "#121d2b");
    g.addColorStop(1, "#213a54");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "rgba(234,230,223,0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s * 0.14, s * 0.64);
    ctx.bezierCurveTo(s * 0.36, s * 0.18, s * 0.62, s * 0.72, s * 0.86, s * 0.26);
    ctx.stroke();
  } else if (album.style === "wave-sphere") {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#21162e");
    g.addColorStop(1, "#3f1d3b");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1.4;
    for (let y = 0.2; y <= 0.72; y += 0.065) {
      ctx.beginPath();
      ctx.moveTo(0, s * y);
      ctx.quadraticCurveTo(s * 0.5, s * (y - 0.08), s, s * y);
      ctx.stroke();
    }
    ctx.fillStyle = "#d99d59";
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.44, s * 0.16, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#232e26");
    g.addColorStop(1, "#141915");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "rgba(232,223,200,0.38)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.44, s * 0.22, 0, Math.PI * 2);
    ctx.stroke();
  }

  // ECM 风格角落编号与精致衬线排版
  const isLightCover = album.style === "editorial-frame";
  ctx.fillStyle = isLightCover ? "rgba(24,23,21,0.5)" : "rgba(255,255,255,0.45)";
  ctx.font = "500 10px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`SIDE A · 0${idx + 1}`, 18, 28);

  ctx.fillStyle = isLightCover ? "rgba(24,23,21,0.9)" : "rgba(255,252,246,0.94)";
  ctx.font = '600 16px "Iowan Old Style", Georgia, serif';
  ctx.fillText(album.title.slice(0, 20), 18, s - 34);

  ctx.fillStyle = isLightCover ? "rgba(24,23,21,0.58)" : "rgba(255,252,246,0.62)";
  ctx.font = "400 11px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(album.artist, 18, s - 16);

  // 真实黑胶封套环形轻微压痕与纸面微光
  ctx.strokeStyle = isLightCover ? "rgba(0,0,0,0.045)" : "rgba(255,255,255,0.055)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(s * 0.5, s * 0.5, s * 0.45, 0, Math.PI * 2);
  ctx.stroke();

  const sheen = ctx.createLinearGradient(0, 0, s, s);
  sheen.addColorStop(0, "rgba(255,255,255,0.1)");
  sheen.addColorStop(0.45, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(0,0,0,0.16)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, s, s);
}

/* ================= 公共子组件 ================= */
function renderProjectCard(p, isHero = false) {
  const statusCls = p.status === "ACTIVE" ? "project-status is-active" : "project-status";
  const isInternalLive = p.liveUrl && p.liveUrl.startsWith("#/");
  const liveBtn = p.liveUrl
    ? `<a class="project-link-btn is-live" href="${escapeHtml(p.liveUrl)}"${isInternalLive ? "" : ' target="_blank" rel="noopener"'}>${escapeHtml(p.liveLabel || "在线体验")} ${isInternalLive ? "→" : "↗"}</a>`
    : "";
  return `
    <article class="project-card ${isHero ? "is-hero-project" : ""}">
      <div>
        <div class="project-head">
          <span class="project-kicker">${p.idx} / ${p.year}</span>
          <span class="${statusCls}">${p.status}</span>
        </div>
        <div class="project-name">${escapeHtml(p.name)}</div>
        <div class="project-subtitle">${escapeHtml(p.subtitle)}</div>
        <p class="project-desc">${escapeHtml(p.summary)}</p>
        <div class="project-tags">
          ${p.stack.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
      <div class="project-foot">
        <div class="project-actions">
          <button type="button" class="project-link-btn" data-open-project="${p.slug}">架构拆解</button>
          ${liveBtn}
        </div>
      </div>
    </article>
  `;
}

function openProjectModal(slug) {
  const p = DATA.projects.find((item) => item.slug === slug);
  if (!p) return;
  playTapClick(580);
  document.getElementById("projectModalMeta").textContent = `${p.idx} · ${p.status} · ${p.year}`;
  document.getElementById("projectModalTitle").textContent = `${p.name} — ${p.subtitle}`;
  const isInternalLive = p.liveUrl && p.liveUrl.startsWith("#/");
  const liveBtn = p.liveUrl
    ? `<a class="btn btn-primary" id="modalLiveBtn" href="${escapeHtml(p.liveUrl)}"${isInternalLive ? "" : ' target="_blank" rel="noopener"'}>${isInternalLive ? "" : "打开 "}${escapeHtml(p.liveLabel || "演示")} ${isInternalLive ? "→" : "↗"}</a>`
    : "";
  document.getElementById("projectModalBody").innerHTML = `
    <p>${escapeHtml(p.summary)}</p>
    <ul>${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
    <div class="prose-callout">
      <span class="prose-callout-label">DESIGN NOTE</span>
      ${escapeHtml(p.architectureNote)}
    </div>
    <div class="project-tags" style="margin-bottom:1.25rem">
      ${p.stack.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
    </div>
    <div class="hero-actions" style="margin-top:0">
      ${liveBtn}
      <a class="btn btn-ghost" href="#/blog" id="modalGoBlogBtn">看相关技术文章 →</a>
    </div>
  `;
  const goLive = document.getElementById("modalLiveBtn");
  if (goLive && isInternalLive) {
    goLive.addEventListener("click", () => {
      document.getElementById("projectModal").hidden = true;
    });
  }
  const goBlog = document.getElementById("modalGoBlogBtn");
  if (goBlog) {
    goBlog.addEventListener("click", () => {
      document.getElementById("projectModal").hidden = true;
    });
  }
  document.getElementById("projectModal").hidden = false;
}

function openPhotoModal(ph) {
  const modal = document.getElementById("photoModal");
  const box = modal.querySelector(".photo-lightbox");
  if (box) box.classList.toggle("is-wide", Boolean(ph.wide));
  document.getElementById("lightboxImg").src = ph.src;
  document.getElementById("lightboxImg").alt = ph.title;
  document.getElementById("lightboxTitle").textContent = ph.title;
  document.getElementById("lightboxMeta").textContent = ph.meta;
  modal.hidden = false;
}

/* ================= 视图 1：首页 ================= */
function renderHomeView() {
  document.title = "Harry — 个人主页与技术博客";
  const latestPosts = DATA.posts.slice(0, 5);
  const root = document.getElementById("viewRoot");

  root.innerHTML = `
    <!-- 00 / HERO -->
    <section class="hero">
      <div class="hero-copy">
        <div class="hero-eyebrow">
          <span>AI AGENT &amp; SYSTEMS</span>
          <span class="eyebrow-sep">/</span>
          <span>UTC+8 <span id="heroClock">--:--</span></span>
        </div>

        <h1 class="hero-headline">
          写系统，造工具<span class="accent-slash">/</span><br />把踩过的坑写成字。
        </h1>

        <div class="hero-bio">
          <p>
            我是 <strong>Harry</strong>，平时主要写后端与 <strong>AI Agent 工程</strong>，习惯在
            <span class="peek-trigger">深夜的桌子前
              <span class="peek-card" aria-hidden="true">
                <img src="./assets/polaroid_2.jpg" alt="" />
                <span>02 · 凌晨桌面</span>
              </span>
            </span>把多模型网关、状态机、缓存纪律与流式容错做扎实。
          </p>
          <p>
            比起停在概念图里聊架构，更喜欢把东西真跑起来。这里是我的数字工作室与技术博客，放着正在打磨的作品、工程复盘，也留一点
            <span class="peek-trigger">35mm 胶片
              <span class="peek-card" aria-hidden="true">
                <img src="./assets/polaroid_3.jpg" alt="" />
                <span>03 · 雨夜窗边</span>
              </span>
            </span>、唱片和翻过的书。
          </p>
        </div>

        <div class="hero-actions">
          <a class="btn btn-primary" href="#/blog">阅读博客 →</a>
          <a class="btn btn-ghost" href="#/projects">作品集</a>
          <a class="btn btn-text" href="#/about">关于我</a>
        </div>
      </div>

      <div class="hero-portrait-card">
        <div class="portrait-frame" id="portraitFrame" title="点击切换画面">
          <img id="portraitFilmImg" class="portrait-film-img" src="./assets/polaroid_1.jpg" alt="暮色山脊" />
          <canvas id="portraitCanvas" width="210" height="226" aria-label="Harry 的网点肖像" hidden></canvas>
          <div class="portrait-vignette" aria-hidden="true"></div>
          <span class="film-stamp" id="filmStamp">01 · 暮色</span>
        </div>
        <div class="portrait-caption-bar">
          <div class="portrait-mode-group">
            <button type="button" class="mini-seg-btn is-active" id="modeFilmBtn">胶片</button>
            <button type="button" class="mini-seg-btn" id="modeDitherBtn">网点</button>
          </div>
          <button type="button" class="mini-cycle-btn" id="cycleSceneBtn" title="切换画面" aria-label="切换画面">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M12.8 8A4.8 4.8 0 1 1 11.4 4.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              <path d="M11.6 2.5V4.8H9.3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!-- 首屏「桌角三物」：细线三列 -->
    <section class="desk-strip" aria-label="近况切片">
      <button type="button" class="desk-item" id="miniVinylCard">
        <div class="mini-vinyl-disc" id="miniVinylDisc" aria-hidden="true">
          <span class="mini-vinyl-label"></span>
        </div>
        <div class="desk-meta">
          <span class="desk-kicker">LISTENING</span>
          <strong class="desk-title" id="miniVinylTitle">After Hours</strong>
          <span class="desk-sub" id="miniVinylState">The Weeknd · 试听</span>
        </div>
      </button>

      <button type="button" class="desk-item" id="miniBookCard">
        <div class="mini-book-thumb" id="miniBookThumb" aria-hidden="true">
          <span>DDIA</span>
        </div>
        <div class="desk-meta">
          <span class="desk-kicker">READING</span>
          <strong class="desk-title" id="miniBookTitle">数据密集型系统</strong>
          <span class="desk-sub" id="miniBookAuthor">Martin Kleppmann</span>
        </div>
      </button>

      <button type="button" class="desk-item" id="miniPhotoCard">
        <div class="mini-photo-thumb">
          <img src="./assets/polaroid_3.jpg" alt="雨夜窗边" />
        </div>
        <div class="desk-meta">
          <span class="desk-kicker">35MM FILM</span>
          <strong class="desk-title">雨夜窗边</strong>
          <span class="desk-sub">Superia 400 · 查看</span>
        </div>
      </button>
    </section>

    <!-- 01 / 最近写作（杂志纯净目录，零廉价缩略图） -->
    <section class="content-section" id="homeWriting">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">01</span>
          <h2 class="section-title">最近写作</h2>
        </div>
        <a class="section-more-link" href="#/blog">全部 ${DATA.posts.length} 篇文章 →</a>
      </div>
      <div class="writing-index">
        ${latestPosts
          .map((post) => {
            const stat = estimateReadTime(post.content);
            return `
              <a class="writing-row" href="#/post/${post.slug}">
                <span class="writing-date">${post.date.slice(2).replace(/-/g, ".")}</span>
                <span class="writing-row-title">${escapeHtml(post.title)}</span>
                <span class="writing-row-meta">
                  <span>${escapeHtml(post.category)}</span>
                  <span>·</span>
                  <span>${stat.mins}m</span>
                  <span class="writing-row-arrow">→</span>
                </span>
              </a>
            `;
          })
          .join("")}
      </div>
    </section>

    <!-- 02 / 精选作品 -->
    <section class="content-section" id="homeProjects">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">02</span>
          <h2 class="section-title">作品与正在做的事</h2>
        </div>
        <a class="section-more-link" href="#/projects">查看全部 →</a>
      </div>
      <div class="projects-list">
        ${DATA.projects.map((p, idx) => renderProjectCard(p, idx === 0)).join("")}
      </div>
    </section>

    <!-- 03 / 近况 NOW -->
    <section class="content-section" id="homeNow">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">03</span>
          <h2 class="section-title">近况 · Now</h2>
        </div>
        <a class="section-more-link" href="#/about">关于我 →</a>
      </div>
      <div class="now-list">
        ${DATA.now
          .map(
            (n) => `
          <div class="now-row">
            <span class="now-tag">${n.tag}</span>
            <p class="now-text">${n.text}</p>
          </div>
        `
          )
          .join("")}
      </div>
    </section>

    <!-- 04 / 循环播放中 -->
    <section class="content-section" id="homeMusic">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">04</span>
          <h2 class="section-title">循环播放中</h2>
        </div>
        <div class="shelf-controls">
          <button type="button" class="shelf-ctrl-btn" id="albumPrev" aria-label="上一张专辑">←</button>
          <button type="button" class="shelf-ctrl-btn" id="albumNext" aria-label="下一张专辑">→</button>
        </div>
      </div>

      <div class="room-shelf album-shelf">
        <div class="coverflow-stage" id="coverflowStage" role="listbox" aria-label="循环播放的专辑"></div>
        <div class="room-shelf-plank" aria-hidden="true"></div>
        <div class="shelf-caption-row">
          <button type="button" class="shelf-caption-btn" id="albumCaptionBtn">
            <span class="eq-bars" id="audioEq" aria-hidden="true"><i></i><i></i><i></i></span>
            <span id="albumCaptionText">After Hours</span>
            <span class="caption-sub" id="albumArtistText">· The Weeknd</span>
            <span class="play-pill" id="albumPlayHint">试听</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 05 / 书架 -->
    <section class="content-section" id="homeBooks">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">05</span>
          <h2 class="section-title">书架</h2>
        </div>
        <span class="section-more-link" style="pointer-events:none">点书脊翻开</span>
      </div>

      <div class="room-shelf book-shelf">
        <div class="books-stage" id="booksStage" role="listbox" aria-label="珍藏书架"></div>
        <div class="room-shelf-plank" aria-hidden="true"></div>
        <div class="book-caption-block">
          <div class="book-caption-title" id="bookCaptionTitle"></div>
          <p class="book-caption-note" id="bookCaptionNote"></p>
        </div>
      </div>
    </section>

    <!-- 06 / 胶片 -->
    <section class="content-section" id="homePhotos">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">06</span>
          <h2 class="section-title">35mm 胶片</h2>
        </div>
        <button type="button" class="section-pill-btn" id="togglePhotoLayoutBtn">扇形叠放</button>
      </div>
      <div class="photo-strip" id="photoStrip"></div>
    </section>

    <!-- 07 / 零碎记录 -->
    <section class="content-section" id="homeNotes">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">07</span>
          <h2 class="section-title">零碎记录</h2>
        </div>
        <button type="button" class="section-pill-btn" id="addNoteBtn">+ 留一句</button>
      </div>
      <div class="sticky-board" id="stickyBoard"></div>
    </section>
  `;

  hydrateHomeInteractions();
}

function renderPortraitCard() {
  const scene = DATA.portraitScenes[currentSceneIdx];
  const mainCanvas = document.getElementById("portraitCanvas");
  const filmImg = document.getElementById("portraitFilmImg");
  if (!mainCanvas || !filmImg) return;

  filmImg.src = scene.img;
  filmImg.alt = scene.name;
  const stamp = document.getElementById("filmStamp");
  if (stamp) stamp.textContent = `${scene.stamp} · ${scene.name}`;

  const isFilm = portraitViewMode === "film";
  if (!isFilm) renderFineHalftonePortrait(mainCanvas, currentSceneIdx);

  mainCanvas.hidden = isFilm;
  filmImg.hidden = !isFilm;
  const ditherBtn = document.getElementById("modeDitherBtn");
  const filmBtn = document.getElementById("modeFilmBtn");
  if (ditherBtn) ditherBtn.classList.toggle("is-active", !isFilm);
  if (filmBtn) filmBtn.classList.toggle("is-active", isFilm);
}

function initCoverFlow() {
  const stage = document.getElementById("coverflowStage");
  if (!stage) return;
  stage.innerHTML = "";
  DATA.albums.forEach((album, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "album-card";
    btn.setAttribute("aria-label", `${album.title} - ${album.artist}`);

    const peek = document.createElement("span");
    peek.className = "album-vinyl-peek";
    btn.appendChild(peek);

    const cv = document.createElement("canvas");
    cv.width = 352;
    cv.height = 352;
    paintAlbumArt(cv, album, idx);
    btn.appendChild(cv);

    btn.addEventListener("click", () => {
      if (idx === activeAlbumIdx) {
        toggleAlbumPreview();
      } else {
        playTapClick(480);
        activeAlbumIdx = idx;
        updateCoverFlow();
        if (isAudioPlaying) playChordForAlbum(DATA.albums[activeAlbumIdx]);
      }
    });
    stage.appendChild(btn);
  });
  updateCoverFlow();
}

function updateCoverFlow() {
  const cards = document.querySelectorAll(".album-card");
  if (cards.length > 0) {
    cards.forEach((card, idx) => {
      const offset = idx - activeAlbumIdx;
      const abs = Math.abs(offset);
      const isActive = offset === 0;
      card.classList.toggle("is-active", isActive);
      card.classList.toggle("is-playing", isActive && isAudioPlaying);

      if (abs > 4) {
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.transform = `translate3d(${offset * 80}px, 0, -280px) scale(0.7)`;
        card.style.zIndex = "1";
        return;
      }

      card.style.pointerEvents = "auto";
      const sign = offset < 0 ? -1 : 1;
      const tx = isActive ? 0 : sign * (108 + (abs - 1) * 52);
      const tz = isActive ? 30 : -40 - abs * 26;
      const ry = isActive ? 0 : -sign * (34 + Math.min(abs - 1, 2) * 6);
      const sc = isActive ? 1 : Math.max(0.8, 0.92 - (abs - 1) * 0.04);

      card.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
      card.style.zIndex = String(20 - abs);
      card.style.opacity = String(isActive ? 1 : Math.max(0.72, 0.98 - (abs - 1) * 0.1));
      card.style.filter = isActive ? "brightness(1)" : `brightness(${Math.max(0.76, 0.92 - abs * 0.05)})`;
    });
  }

  const cur = DATA.albums[activeAlbumIdx];
  const cap = document.getElementById("albumCaptionText");
  const art = document.getElementById("albumArtistText");
  const mt = document.getElementById("miniVinylTitle");
  const ms = document.getElementById("miniVinylState");
  if (cap) cap.textContent = cur.title;
  if (art) art.textContent = `· ${cur.artist}`;
  if (mt) mt.textContent = cur.title;
  if (ms) ms.textContent = isAudioPlaying ? `${cur.artist} · 播放中` : `${cur.artist} · 试听`;
}

function renderBookshelf() {
  const stage = document.getElementById("booksStage");
  if (!stage) return;
  stage.innerHTML = "";

  DATA.books.forEach((book, idx) => {
    const isOpen = idx === openBookIdx;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "book-item" + (isOpen ? " is-open" : "");
    btn.style.height = `${book.height + 10}px`;
    btn.style.width = `${isOpen ? 124 : book.spineW + 2}px`;
    btn.setAttribute("aria-label", book.title);

    if (isOpen) {
      btn.innerHTML = `
        <div class="book-cover" style="background:${book.bg};color:${book.fg}">
          <span class="book-ribbon" aria-hidden="true"></span>
          <div>
            <div class="book-cover-kicker">${book.code}</div>
            <div class="book-cover-title">${book.shortTitle}</div>
            <div class="book-cover-rule"></div>
            <div class="book-cover-sub">${book.sub}</div>
          </div>
          <div class="book-cover-author">${book.author}</div>
        </div>
      `;
    } else {
      btn.innerHTML = `
        <div class="book-spine" style="background:${book.bg};color:${book.fg}">
          <span class="book-spine-title">${book.shortTitle}</span>
          <span class="book-spine-code">${book.code}</span>
        </div>
      `;
    }

    btn.addEventListener("click", () => {
      if (openBookIdx !== idx) {
        playTapClick(430 + (idx % 5) * 35);
        openBookIdx = idx;
        renderBookshelf();
      }
    });
    stage.appendChild(btn);
  });

  const cur = DATA.books[openBookIdx];
  const titleEl = document.getElementById("bookCaptionTitle");
  const noteEl = document.getElementById("bookCaptionNote");
  if (titleEl) titleEl.textContent = `${cur.title} — ${cur.author}`;
  if (noteEl) noteEl.textContent = cur.note;

  const miniThumb = document.getElementById("miniBookThumb");
  if (miniThumb) {
    miniThumb.style.background = cur.bg;
    miniThumb.style.color = cur.fg;
    miniThumb.innerHTML = `<span>${cur.code}</span>`;
  }
  const mt = document.getElementById("miniBookTitle");
  const ma = document.getElementById("miniBookAuthor");
  if (mt) mt.textContent = cur.shortTitle;
  if (ma) ma.textContent = cur.author;
}

function renderPhotos() {
  const strip = document.getElementById("photoStrip");
  if (!strip) return;
  strip.innerHTML = "";
  DATA.photos.forEach((ph) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "photo-card";
    btn.innerHTML = `
      <img src="${ph.src}" alt="${ph.title}" loading="lazy" />
      <div class="photo-card-foot">
        <span class="photo-card-label">${ph.title}</span>
        <span class="photo-card-film">${ph.film}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      playTapClick(620);
      openPhotoModal(ph);
    });
    strip.appendChild(btn);
  });
}

function renderStickyNotes() {
  const board = document.getElementById("stickyBoard");
  if (!board) return;
  board.innerHTML = stickyNotes
    .slice(0, 6)
    .map(
      (n) => `
      <article class="sticky-note note-${n.color || "kraft"}">
        <p class="sticky-text">${escapeHtml(n.text)}</p>
        <div class="sticky-foot">
          <span>${escapeHtml(n.author)}</span>
          <span>${escapeHtml(n.date)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function hydrateHomeInteractions() {
  renderPortraitCard();
  initCoverFlow();
  renderBookshelf();
  renderPhotos();
  renderStickyNotes();
  syncAudioUI();
  updateClock();

  document.getElementById("modeDitherBtn").addEventListener("click", () => {
    playTapClick(560);
    portraitViewMode = "dither";
    renderPortraitCard();
  });
  document.getElementById("modeFilmBtn").addEventListener("click", () => {
    playTapClick(620);
    portraitViewMode = "film";
    renderPortraitCard();
  });
  const cycleScene = () => {
    playTapClick(520);
    currentSceneIdx = (currentSceneIdx + 1) % DATA.portraitScenes.length;
    renderPortraitCard();
  };
  document.getElementById("cycleSceneBtn").addEventListener("click", cycleScene);
  document.getElementById("portraitFrame").addEventListener("click", cycleScene);

  document.getElementById("miniVinylCard").addEventListener("click", toggleAlbumPreview);
  document.getElementById("miniBookCard").addEventListener("click", () => {
    playTapClick(500);
    const sec = document.getElementById("homeBooks");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("miniPhotoCard").addEventListener("click", () => {
    playTapClick(620);
    openPhotoModal(DATA.photos[2]);
  });

  document.getElementById("albumPrev").addEventListener("click", () => {
    playTapClick(460);
    activeAlbumIdx = (activeAlbumIdx - 1 + DATA.albums.length) % DATA.albums.length;
    updateCoverFlow();
    if (isAudioPlaying) playChordForAlbum(DATA.albums[activeAlbumIdx]);
  });
  document.getElementById("albumNext").addEventListener("click", () => {
    playTapClick(510);
    activeAlbumIdx = (activeAlbumIdx + 1) % DATA.albums.length;
    updateCoverFlow();
    if (isAudioPlaying) playChordForAlbum(DATA.albums[activeAlbumIdx]);
  });
  document.getElementById("albumCaptionBtn").addEventListener("click", toggleAlbumPreview);

  const photoToggleBtn = document.getElementById("togglePhotoLayoutBtn");
  photoToggleBtn.addEventListener("click", () => {
    playTapClick(540);
    const strip = document.getElementById("photoStrip");
    const fanned = strip.classList.toggle("is-fanned");
    photoToggleBtn.textContent = fanned ? "平铺排布" : "扇形叠放";
  });

  document.getElementById("addNoteBtn").addEventListener("click", () => {
    playTapClick(580);
    document.getElementById("noteModal").hidden = false;
    document.getElementById("noteInput").focus();
  });

  bindProjectModalTriggers();
}

function bindProjectModalTriggers() {
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });
}

/* ================= 视图 2：博客列表页 ================= */
function renderBlogView() {
  document.title = "博客 · Harry";
  const categories = ["全部", ...Array.from(new Set(DATA.posts.map((p) => p.category)))];
  const root = document.getElementById("viewRoot");

  root.innerHTML = `
    <div class="page-header">
      <div class="page-eyebrow">WRITING · ${DATA.posts.length} ARTICLES</div>
      <h1 class="page-title">工程笔记与随笔</h1>
      <p class="page-lead">记录在 AI Agent 运行时、多模型网关、系统工程与独立产品里真正踩过的坑和想明白的事。不追概念热点，尽量写能经得起复盘的东西。</p>
    </div>

    <div class="blog-toolbar">
      <div class="filter-pills" id="blogFilterPills">
        ${categories
          .map(
            (cat) => `
          <button type="button" class="filter-pill ${cat === blogFilterCat ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
        `
          )
          .join("")}
      </div>
      <input type="search" class="blog-search-input" id="blogSearchInput" placeholder="筛选标题、标签..." value="${escapeHtml(blogSearchQuery)}" />
    </div>

    <div id="blogListContainer"></div>
  `;

  document.querySelectorAll("#blogFilterPills .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      playTapClick(540);
      blogFilterCat = btn.dataset.cat;
      document.querySelectorAll("#blogFilterPills .filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
      paintBlogList();
    });
  });

  document.getElementById("blogSearchInput").addEventListener("input", (e) => {
    blogSearchQuery = e.target.value.trim();
    paintBlogList();
  });

  paintBlogList();
}

function paintBlogList() {
  const container = document.getElementById("blogListContainer");
  if (!container) return;
  const q = blogSearchQuery.toLowerCase();

  const filtered = DATA.posts.filter((p) => {
    const matchCat = blogFilterCat === "全部" || p.category === blogFilterCat;
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">没有找到匹配的文章，换个关键词或分类试试。</div>`;
    return;
  }

  const featured = !q && blogFilterCat === "全部" ? filtered.find((p) => p.featured) : null;
  const rest = featured ? filtered.filter((p) => p.slug !== featured.slug) : filtered;

  let html = "";
  if (featured) {
    const stat = estimateReadTime(featured.content);
    html += `
      <a class="featured-post-card" href="#/post/${featured.slug}">
        <div class="featured-post-meta">
          <span class="featured-badge">PINNED</span>
          <span>/</span>
          <span>${featured.date}</span>
          <span>/</span>
          <span>${escapeHtml(featured.category)}</span>
          <span>/</span>
          <span>约 ${stat.mins} 分钟阅读</span>
        </div>
        <h2 class="featured-post-title">${escapeHtml(featured.title)}</h2>
        <p class="featured-post-sub">${escapeHtml(featured.subtitle)}</p>
        <div class="project-tags">
          ${featured.tags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </a>
    `;
  }

  html += `<div class="blog-archive-list">`;
  rest.forEach((p) => {
    const stat = estimateReadTime(p.content);
    html += `
      <a class="blog-archive-item" href="#/post/${p.slug}">
        <div class="blog-archive-date">${p.date.replace(/-/g, ".")}</div>
        <div>
          <h3 class="blog-archive-title">${escapeHtml(p.title)}</h3>
          <p class="blog-archive-sub">${escapeHtml(p.subtitle)}</p>
          <div class="blog-archive-foot">
            <span>${escapeHtml(p.category)}</span>
            <span>·</span>
            <span>约 ${stat.mins} 分钟</span>
            <span>·</span>
            <span>${p.tags.slice(0, 3).map((t) => `#${escapeHtml(t)}`).join(" ")}</span>
          </div>
        </div>
      </a>
    `;
  });
  html += `</div>`;

  container.innerHTML = html;
}

/* ================= 视图 3：独立长文阅读页 ================= */
let activeCodeBlocks = [];

function renderPostView(slug) {
  const idx = DATA.posts.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    renderBlogView();
    showToast("这篇文章不存在，已返回博客列表");
    return;
  }

  const post = DATA.posts[idx];
  const prevPost = DATA.posts[idx - 1] || null;
  const nextPost = DATA.posts[idx + 1] || null;
  const stat = estimateReadTime(post.content);
  const parsed = renderMarkdown(post.content);
  activeCodeBlocks = parsed.codeBlocks;

  document.title = `${post.title} · Harry`;
  const root = document.getElementById("viewRoot");

  root.innerHTML = `
    <div class="article-wrap">
      <div class="article-back-row">
        <a class="back-link" href="#/blog">← 返回全部博客</a>
        <button type="button" class="section-pill-btn" id="copyPostUrlBtn">复制链接</button>
      </div>

      <article>
        <header class="article-header">
          <div class="article-meta-line">
            <span>${post.date}</span>
            <span>/</span>
            <span>${escapeHtml(post.category)}</span>
            <span>/</span>
            <span>约 ${stat.chars} 字 · ${stat.mins} 分钟阅读</span>
          </div>
          <h1 class="article-title">${escapeHtml(post.title)}</h1>
          <p class="article-subtitle">${escapeHtml(post.subtitle)}</p>
          <div class="article-tags">
            ${post.tags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </header>

        <div class="prose" id="articleProse">
          ${parsed.html}
        </div>
      </article>

      <nav class="article-nav" aria-label="上下篇导航">
        ${
          prevPost
            ? `<a class="article-nav-card" href="#/post/${prevPost.slug}">
                <span class="article-nav-label">← 上一篇</span>
                <span class="article-nav-title">${escapeHtml(prevPost.title)}</span>
              </a>`
            : `<div></div>`
        }
        ${
          nextPost
            ? `<a class="article-nav-card is-next" href="#/post/${nextPost.slug}">
                <span class="article-nav-label">下一篇 →</span>
                <span class="article-nav-title">${escapeHtml(nextPost.title)}</span>
              </a>`
            : `<div></div>`
        }
      </nav>
    </div>
  `;

  // 浮动目录
  const tocAside = document.getElementById("floatingToc");
  const tocNav = document.getElementById("floatingTocNav");
  if (parsed.toc.length >= 2) {
    tocNav.innerHTML = parsed.toc
      .map(
        (item) => `
      <a class="floating-toc-link" href="javascript:void(0)" data-toc-target="${item.id}" style="padding-left:${item.level === 3 ? "0.6rem" : "0"}">${escapeHtml(item.text)}</a>
    `
      )
      .join("");
    tocNav.querySelectorAll("[data-toc-target]").forEach((a) => {
      a.addEventListener("click", () => {
        const el = document.getElementById(a.dataset.tocTarget);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });
    tocAside.hidden = false;
  } else {
    tocAside.hidden = true;
  }

  document.querySelectorAll("#articleProse [data-zoom-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPhotoModal({
        src: btn.dataset.zoomSrc,
        title: btn.dataset.zoomAlt || post.title,
        meta: "NEXUSGATE · 2× RETINA",
        wide: true
      });
    });
  });

  document.getElementById("copyPostUrlBtn").addEventListener("click", () => {
    playTapClick(620);
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast("已复制文章链接"),
        () => showToast("可在地址栏直接复制链接")
      );
    }
  });

  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = activeCodeBlocks[Number(btn.dataset.copyCode)]?.body || "";
      playTapClick(600);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          btn.textContent = "已复制";
          setTimeout(() => (btn.textContent = "复制"), 1600);
        });
      }
    });
  });

  updateReadingProgress();
}

/* ================= 视图 4：作品集页 ================= */
function renderProjectsView() {
  document.title = "作品 · Harry";
  const root = document.getElementById("viewRoot");

  root.innerHTML = `
    <div class="page-header">
      <div class="page-eyebrow">PROJECTS &amp; LABS</div>
      <h1 class="page-title">做过的系统与工具</h1>
      <p class="page-lead">相比堆砌简历词条，更希望你通过真实可运行的系统、架构取舍和代码细节认识我。点击任意卡片可以展开背后的设计笔记。</p>
    </div>

    <div class="projects-list is-single-col">
      ${DATA.projects.map((p, idx) => renderProjectCard(p, idx === 0)).join("")}
    </div>
  `;

  bindProjectModalTriggers();
}

/* ================= 视图 5：关于我页 ================= */
function renderAboutView() {
  document.title = "关于 · Harry";
  const about = DATA.about;
  const root = document.getElementById("viewRoot");

  root.innerHTML = `
    <div class="page-header">
      <div class="page-eyebrow">ABOUT HARRY</div>
      <h1 class="page-title">关于我</h1>
      <p class="page-lead">${escapeHtml(about.intro[0])}</p>
    </div>

    <div class="about-prose">
      ${about.intro.slice(1).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
    </div>

    <section class="content-section">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">01</span>
          <h2 class="section-title">我相信的工程原则</h2>
        </div>
      </div>
      <div class="principles-grid">
        ${about.principles
          .map(
            (pr, i) => `
          <article class="principle-item">
            <div class="principle-num">0${i + 1}</div>
            <h3 class="principle-title">${escapeHtml(pr.title)}</h3>
            <p class="principle-desc">${escapeHtml(pr.desc)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    </section>

    <section class="content-section">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">02</span>
          <h2 class="section-title">近年的轨迹</h2>
        </div>
      </div>
      <div class="simple-timeline">
        ${about.timeline
          .map(
            (t) => `
          <div class="simple-timeline-row">
            <div class="simple-timeline-period">${escapeHtml(t.period)}</div>
            <div>
              <div class="simple-timeline-title">${escapeHtml(t.title)}</div>
              <p class="simple-timeline-note">${escapeHtml(t.note)}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </section>

    <section class="content-section">
      <div class="section-head">
        <div class="section-heading">
          <span class="section-num">03</span>
          <h2 class="section-title">日常工具箱 · Uses</h2>
        </div>
      </div>
      <div class="uses-list">
        ${about.uses
          .map(
            (u) => `
          <div class="uses-row">
            <span class="uses-label">${escapeHtml(u.label)}</span>
            <span class="uses-value">${escapeHtml(u.value)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </section>
  `;
}

/* ================= Hash 路由中枢 ================= */
function parseRoute() {
  const hash = window.location.hash || "#/";
  const clean = hash.replace(/^#/, "");
  if (clean === "" || clean === "/") return { name: "home" };
  if (clean === "/blog") return { name: "blog" };
  if (clean === "/projects") return { name: "projects" };
  if (clean === "/about") return { name: "about" };
  const postMatch = clean.match(/^\/post\/([a-z0-9-]+)$/i);
  if (postMatch) return { name: "post", slug: postMatch[1] };
  return { name: "home" };
}

let currentRoute = { name: "home" };

function syncNavActive(routeName) {
  const activeKey = routeName === "post" ? "blog" : routeName;
  document.querySelectorAll(".nav-link").forEach((a) => {
    a.classList.toggle("is-active", a.dataset.route === activeKey);
  });
}

function handleRoute() {
  currentRoute = parseRoute();
  syncNavActive(currentRoute.name);

  if (currentRoute.name !== "post") {
    document.getElementById("floatingToc").hidden = true;
    document.getElementById("readingProgress").style.width = "0";
  }

  if (currentRoute.name === "home") renderHomeView();
  else if (currentRoute.name === "blog") renderBlogView();
  else if (currentRoute.name === "post") renderPostView(currentRoute.slug);
  else if (currentRoute.name === "projects") renderProjectsView();
  else if (currentRoute.name === "about") renderAboutView();

  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ================= ⌘K 全局命令与文章搜索面板 ================= */
function openCmdModal() {
  playTapClick(580);
  const modal = document.getElementById("cmdModal");
  const input = document.getElementById("cmdInput");
  modal.hidden = false;
  input.value = "";
  renderCmdResults("");
  setTimeout(() => input.focus(), 10);
}

function closeCmdModal() {
  document.getElementById("cmdModal").hidden = true;
}

function renderCmdResults(query) {
  const box = document.getElementById("cmdResults");
  const q = query.trim().toLowerCase();
  const items = [];

  DATA.posts.forEach((p) => {
    if (!q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))) {
      items.push({
        title: p.title,
        sub: `博客 · ${p.shortDate}`,
        action: () => {
          closeCmdModal();
          window.location.hash = `#/post/${p.slug}`;
        }
      });
    }
  });

  DATA.projects.forEach((p) => {
    if (!q || p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)) {
      items.push({
        title: `${p.name} — ${p.subtitle}`,
        sub: `作品 · ${p.status}`,
        action: () => {
          closeCmdModal();
          openProjectModal(p.slug);
        }
      });
    }
  });

  const shortcuts = [
    { title: "前往首页", sub: "PAGE", kw: "home 首页", action: () => { closeCmdModal(); window.location.hash = "#/"; } },
    { title: "浏览全部博客", sub: "PAGE", kw: "blog 博客 writing", action: () => { closeCmdModal(); window.location.hash = "#/blog"; } },
    { title: "查看作品集", sub: "PAGE", kw: "projects 作品", action: () => { closeCmdModal(); window.location.hash = "#/projects"; } },
    { title: "关于 Harry", sub: "PAGE", kw: "about 关于", action: () => { closeCmdModal(); window.location.hash = "#/about"; } },
    { title: "切换浅色 / 深色纸面", sub: "ACTION", kw: "theme dark light 主题 深色 浅色", action: () => { closeCmdModal(); setTheme(!document.documentElement.classList.contains("dark")); } }
  ];

  shortcuts.forEach((sc) => {
    if (!q || sc.title.toLowerCase().includes(q) || sc.kw.includes(q)) items.push(sc);
  });

  if (items.length === 0) {
    box.innerHTML = `<div class="empty-state" style="border:0;padding:1.6rem">没有匹配的结果</div>`;
    return;
  }

  box.innerHTML = "";
  items.slice(0, 10).forEach((it) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cmd-item";
    btn.innerHTML = `<span class="cmd-item-title">${escapeHtml(it.title)}</span><span class="cmd-item-sub">${escapeHtml(it.sub)}</span>`;
    btn.addEventListener("click", () => {
      playTapClick(560);
      it.action();
    });
    box.appendChild(btn);
  });
}

/* ================= 阅读进度条、时钟、主题与全局事件 ================= */
function updateReadingProgress() {
  const bar = document.getElementById("readingProgress");
  if (currentRoute.name !== "post") {
    bar.style.width = "0";
    return;
  }
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
  bar.style.width = `${pct}%`;

  const tocLinks = Array.from(document.querySelectorAll(".floating-toc-link"));
  if (tocLinks.length > 0) {
    let activeId = tocLinks[0].dataset.tocTarget;
    tocLinks.forEach((a) => {
      const target = document.getElementById(a.dataset.tocTarget);
      if (target && target.getBoundingClientRect().top <= 140) {
        activeId = a.dataset.tocTarget;
      }
    });
    tocLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.tocTarget === activeId));
  }
}

function updateClock() {
  const now = new Date();
  const shortStr = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai"
  });
  const el = document.getElementById("liveClock");
  const heroEl = document.getElementById("heroClock");
  if (el) el.textContent = shortStr;
  if (heroEl) heroEl.textContent = shortStr;
}

function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  document.getElementById("themeIconSun").hidden = dark;
  document.getElementById("themeIconMoon").hidden = !dark;
  try {
    localStorage.setItem("harry_blog_theme_v1", dark ? "dark" : "light");
  } catch (e) {}
  renderPortraitCard();
}

function initFooterContact() {
  const list = document.getElementById("footerContactLinks");
  const copy = document.getElementById("footerCopy");
  if (copy) copy.textContent = SITE.copyright;

  const extras = [];
  if (SITE.email) {
    extras.push(`<li><button type="button" class="footer-link-btn" id="footerEmailCopyBtn">${escapeHtml(SITE.email)} ↗</button></li>`);
  }
  if (SITE.github) {
    extras.push(`<li><a href="${escapeHtml(SITE.github)}" target="_blank" rel="noopener">GitHub ↗</a></li>`);
  }
  if (SITE.x) {
    extras.push(`<li><a href="${escapeHtml(SITE.x)}" target="_blank" rel="noopener">X / Twitter ↗</a></li>`);
  }
  if (extras.length > 0) {
    list.insertAdjacentHTML("afterbegin", extras.join(""));
    const emailBtn = document.getElementById("footerEmailCopyBtn");
    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        playTapClick(620);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(SITE.email).then(() => showToast(`已复制 ${SITE.email}`));
        }
      });
    }
  }
}

function bindGlobalEvents() {
  window.addEventListener("hashchange", handleRoute);
  window.addEventListener("scroll", updateReadingProgress, { passive: true });

  document.getElementById("openCmdBtn").addEventListener("click", openCmdModal);
  document.getElementById("footerSearchBtn").addEventListener("click", openCmdModal);
  document.getElementById("cmdInput").addEventListener("input", (e) => renderCmdResults(e.target.value));
  document.getElementById("cmdModal").addEventListener("click", (e) => {
    if (e.target.id === "cmdModal") closeCmdModal();
  });

  document.getElementById("projectModalClose").addEventListener("click", () => {
    document.getElementById("projectModal").hidden = true;
  });
  document.getElementById("projectModal").addEventListener("click", (e) => {
    if (e.target.id === "projectModal") e.target.hidden = true;
  });

  document.getElementById("photoClose").addEventListener("click", () => {
    document.getElementById("photoModal").hidden = true;
  });
  document.getElementById("photoModal").addEventListener("click", (e) => {
    if (e.target.id === "photoModal") e.target.hidden = true;
  });

  let pickedColor = "kraft";
  const noteModal = document.getElementById("noteModal");
  document.getElementById("noteModalClose").addEventListener("click", () => (noteModal.hidden = true));
  noteModal.addEventListener("click", (e) => {
    if (e.target === noteModal) noteModal.hidden = true;
  });
  document.querySelectorAll("#noteColorPicker .swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      pickedColor = sw.dataset.color;
      document.querySelectorAll("#noteColorPicker .swatch").forEach((b) => b.classList.toggle("is-picked", b === sw));
      playTapClick(520);
    });
  });
  document.getElementById("noteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("noteInput").value.trim();
    if (!text) return;
    const author = document.getElementById("noteAuthor").value.trim() || "Harry";
    const now = new Date();
    const date = `${String(now.getFullYear()).slice(2)}/${String(now.getMonth() + 1).padStart(2, "0")}`;
    stickyNotes.unshift({ text, author, date, color: pickedColor });
    saveNotes(stickyNotes);
    renderStickyNotes();
    document.getElementById("noteInput").value = "";
    document.getElementById("noteAuthor").value = "";
    noteModal.hidden = true;
    playTapClick(660);
    showToast("纸条已贴到墙上");
  });

  const soundBtn = document.getElementById("soundToggleBtn");
  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    document.getElementById("soundIconOn").hidden = !soundEnabled;
    document.getElementById("soundIconOff").hidden = soundEnabled;
    soundBtn.title = soundEnabled ? "音效：开" : "音效：关";
    if (soundEnabled) playTapClick(620);
    showToast(soundEnabled ? "音效已开" : "已静音");
  });

  const toggleTheme = () => {
    playTapClick(520);
    setTheme(!document.documentElement.classList.contains("dark"));
  };
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
  document.getElementById("footerThemeBtn").addEventListener("click", toggleTheme);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdModal();
      return;
    }
    if (e.key === "Escape") {
      closeCmdModal();
      document.getElementById("projectModal").hidden = true;
      document.getElementById("photoModal").hidden = true;
      document.getElementById("noteModal").hidden = true;
    }
  });
}

/* ================= 初始化 ================= */
document.addEventListener("DOMContentLoaded", () => {
  let savedDark = false;
  try {
    savedDark = localStorage.getItem("harry_blog_theme_v1") === "dark";
  } catch (e) {}

  initFooterContact();
  bindGlobalEvents();
  setTheme(savedDark);
  handleRoute();
  updateClock();
  setInterval(updateClock, 15000);
});
