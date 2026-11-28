#!/usr/bin/env node
/* Generates every SVG in ../assets for the profile README.
   Edit the CONFIG block, then run:  node tools/build.js
   No dependencies. */
const fs = require("fs");
const path = require("path");

/* ───────────────────────── CONFIG ───────────────────────── */
const PROFILE = { fullName: "June Anthonie Abadia", username: "BigGaming321", status: "six seven", host: "archlinux" };

// kind: "folder" | "file". locked: true → joke item, never linked (red, PRIVATE, lock icon).
// url is only used to print the README row; the README itself holds the real links.
const GH_USER = "https://github.com/" + PROFILE.username;
const ITEMS = [
  { kind: "folder", lines: ["E-HAW"], visibility: "public", url: GH_USER + "/ehaw" },
  { kind: "folder", lines: ["Five Nights at Sir", "Ryan"], visibility: "public", url: GH_USER + "/fivenightsatyupi" },
  { kind: "folder", lines: ["SECRET"], visibility: "private", locked: true },
  { kind: "file", lines: ["portfolio-1.txt"], url: GH_USER + "/juanantonio" },  // ← replace if this isn't the right repo
  { kind: "file", lines: ["portfolio-2.txt"], url: GH_USER + "/portfolio" }       // ← replace if this isn't the right repo
];
const SELECTED = 0; // which item the window shows as selected (index into ITEMS)

// placeholder: true → dimmed "NOT SET" card. Remember to link it in README.md once filled.
const CONTACTS = [
  { file: "github", label: "GitHub", value: "github.com/BigGaming321", icon: "github" },
  { file: "portfolio", label: "Portfolio", value: "biggaming321.github.io/portfolio", icon: "globe" },
  { file: "email", label: "Email", value: "your.email@example.com", icon: "mail", placeholder: true },
  { file: "linkedin", label: "LinkedIn", value: "linkedin.com/in/your-handle", icon: "link", placeholder: true },
  { file: "facebook", label: "Facebook", value: "facebook.com/your-handle", icon: "user", placeholder: true },
  { file: "discord", label: "Discord", value: "your-discord", icon: "chat", placeholder: true }
];
/* ────────────────────────────────────────────────────────── */

const OUT = path.join(__dirname, "..", "assets");
fs.mkdirSync(OUT, { recursive: true });

const C = { bg: "#050505", win: "#090e12", cyan: "#00ffff", soft: "#7ff9ff", blue: "#60cfff", green: "#39ff8a", red: "#ff3b5c", text: "#d6f6ff", hi: "#f0feff", muted: "#7d9ca8", dim: "#4a6570" };
const MONO = "'JetBrains Mono','Cascadia Code',Consolas,'DejaVu Sans Mono',Menlo,monospace";
const SANS = "'Segoe UI',Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
const STYLE = `<style>.m{font-family:${MONO}}.s{font-family:${SANS}}</style>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const write = (name, svg) => { fs.writeFileSync(path.join(OUT, name), svg.replace(/\n\s*/g, "\n")); console.log("  assets/" + name); };

/* ── icons (24×24 stroke set, github 16×16 fill) ── */
const ICON = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  documents: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  downloads: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  code: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M10 12l-2 2 2 2M14 12l2 2-2 2"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  drive: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M5 13l2-8h10l2 8"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', forward: '<path d="M9 5l7 7-7 7"/>', up: '<path d="M5 15l7-7 7 7"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  maximize: '<rect x="5" y="5" width="14" height="14" rx="1.5"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
};
const GH = '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>';
const ARCH = '<path d="M12 1.8c-.9 2.3-1.5 3.8-2.5 5.9.6.7 1.4 1.4 2.7 2.3-1.4-.6-2.3-1.1-3-1.8C7.8 11 5.8 15.2 1.8 22.2c3.1-1.8 5.5-2.9 7.7-3.3-.1-.4-.2-.9-.1-1.3v-.1c.1-2 1.1-3.5 2.3-3.4 1.2.1 2.1 1.8 2 3.8 0 .4-.1.7-.1 1 2.2.4 4.5 1.6 7.6 3.3-.6-1.1-1.2-2.2-1.7-3.1-.9-.7-1.8-1.5-3.5-2.4 1.2.3 2.1.7 2.8 1.1-5.5-10.2-6-11.7-6.8-14z"/>';

function icon(name, x, y, size, color, sw = 1.6, op = 1) {
  if (name === "github") return `<g transform="translate(${x} ${y}) scale(${size / 16})" fill="${color}" opacity="${op}">${GH}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="${(sw * 24) / size}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}">${ICON[name]}</g>`;
}
function folder(x, y, size, { selected = false, vis = null, code = true, danger = false } = {}) {
  const badge = vis
    ? `<circle cx="55" cy="52" r="5.4" fill="${vis === "public" ? C.green : C.red}" stroke="#071014" stroke-width="1.8"/>`
    : "";
  const [back, body] = danger ? ["#7d1b2e", "#c92f4c"] : ["#0b6c89", selected ? "#1cc3e8" : "#14a9cc"];
  const glyph = danger
    ? `<g>
        <animateTransform attributeName="transform" type="rotate" values="0 32 43;-9 32 43;9 32 43;-6 32 43;0 32 43;0 32 43" keyTimes="0;.03;.06;.09;.12;1" dur="7s" begin="2s" repeatCount="indefinite"/>
        <path d="M28 37v-3.5a4 4 0 0 1 8 0V37" fill="none" stroke="#ffe9ed" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="25" y="37" width="14" height="11" rx="2.5" fill="#ffe9ed"/><circle cx="32" cy="42" r="1.7" fill="${body}"/><path d="M32 42v3" stroke="${body}" stroke-width="1.6" stroke-linecap="round"/></g>`
    : code ? '<path d="M27 34l-5 5 5 5M37 34l5 5-5 5" fill="none" stroke="#e7fdff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' : "";
  return `<g transform="translate(${x} ${y}) scale(${size / 64})">
    <path d="M6 15a5 5 0 0 1 5-5h13.4c1.4 0 2.6.6 3.6 1.6L32.5 16H53a5 5 0 0 1 5 5v3H6z" fill="${back}"/>
    <rect x="6" y="22" width="52" height="32" rx="5" fill="${body}"/>
    <path d="M6.5 27.5h51" stroke="#fff" stroke-opacity=".28" stroke-width="1"/>
    ${glyph}
    ${badge}</g>`;
}
// text-file icon: a page with a folded corner and text lines (same cyan family, but a page, not a folder)
function file(x, y, size) {
  return `<g transform="translate(${x} ${y}) scale(${size / 64})">
    <path d="M16 6h22l13 13v35a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z" fill="#0c3a4b" stroke="#2fd0f0" stroke-width="2" stroke-linejoin="round"/>
    <path d="M38 6v10a3 3 0 0 0 3 3h10" fill="#1cc3e8" fill-opacity=".3" stroke="#2fd0f0" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 29h24M20 35h24M20 41h24M20 47h14" stroke="#9eeeff" stroke-width="2.4" stroke-linecap="round"/></g>`;
}
function badge(cx, y, vis) {
  const label = vis.toUpperCase();
  const w = label.length * 6.6 + 16;
  const col = vis === "public" ? C.green : C.red;
  return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="17" rx="8.5" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-opacity=".4"/>
    <text x="${cx}" y="${y + 12.2}" text-anchor="middle" class="m" font-size="9.5" font-weight="700" letter-spacing="1" fill="${col === C.red ? "#ff6b83" : col}">${label}</text>`;
}
const GLOW = (id, sd) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;

/* ══════════════ DOLPHIN WINDOW (sliced into 4 images) ══════════════ */
const W = 1000, H = 560;
const PLACES_W = 190, ITEM_W = (W - PLACES_W) / ITEMS.length; // items share the freed width equally
const COLS = [["dolphin-places.svg", 0, PLACES_W]]
  .concat(ITEMS.map((_, i) => [`dolphin-item-${i + 1}.svg`, PLACES_W + i * ITEM_W, ITEM_W]));

function dolphin() {
  const sel = ITEMS[SELECTED];
  const o = [];
  o.push(`<defs>${GLOW("g", 7)}${GLOW("g2", 3)}</defs>`);
  // window
  o.push(`<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="${C.win}" stroke="${C.cyan}" stroke-opacity=".38"/>`);
  // titlebar
  o.push(`<path d="M1 40h998" stroke="${C.cyan}" stroke-opacity=".09"/>`);
  o.push(icon("code", 14, 12, 16, C.cyan));
  o.push(`<text x="500" y="25" text-anchor="middle" class="s" font-size="13" font-weight="600" fill="${C.hi}">Projects — Dolphin</text>`);
  o.push(icon("maximize", 940, 13, 14, C.muted));
  o.push(icon("close", 968, 13, 14, C.muted));
  // toolbar
  o.push(`<path d="M1 86h998" stroke="${C.cyan}" stroke-opacity=".09"/>`);
  o.push(icon("back", 14, 55, 16, C.muted));
  o.push(icon("forward", 44, 55, 16, C.muted, 1.6, 0.35));
  o.push(icon("up", 74, 55, 16, C.muted));
  o.push(`<rect x="104" y="48" width="686" height="30" rx="6" fill="#000" fill-opacity=".45" stroke="${C.cyan}" stroke-opacity=".16"/>`);
  o.push(`<text x="118" y="67.5" class="m" font-size="12.5" fill="${C.muted}">/ <tspan fill="${C.dim}">›</tspan> home <tspan fill="${C.dim}">›</tspan> ${PROFILE.username} <tspan fill="${C.dim}">›</tspan> <tspan fill="${C.cyan}">Projects</tspan></text>`);
  o.push(`<rect x="800" y="48" width="30" height="30" rx="6" fill="${C.cyan}" fill-opacity=".12" stroke="${C.cyan}" stroke-opacity=".26"/>`);
  o.push(icon("grid", 807, 55, 16, C.cyan));
  o.push(icon("list", 839, 55, 16, C.muted));
  o.push(`<rect x="868" y="48" width="120" height="30" rx="6" fill="#000" fill-opacity=".45" stroke="${C.cyan}" stroke-opacity=".16"/>`);
  o.push(icon("search", 877, 56, 14, C.muted));
  o.push(`<text x="898" y="67" class="s" font-size="12.5" fill="${C.dim}">Filter…</text>`);

  // panes
  o.push(`<rect x="1" y="86.5" width="189" height="441" fill="#000" fill-opacity=".22"/><path d="M190 86v442" stroke="${C.cyan}" stroke-opacity=".09"/>`);

  // sidebar
  const title = (t, y) => `<text x="16" y="${y}" class="s" font-size="10.5" font-weight="700" letter-spacing="1.1" fill="${C.dim}">${t}</text>`;
  const item = (ic, label, y, active, extra = "") => {
    const s = [];
    if (active) s.push(`<rect x="7" y="${y - 13}" width="176" height="26" rx="6" fill="${C.cyan}" fill-opacity=".13"/><rect x="7" y="${y - 13}" width="2" height="26" fill="${C.cyan}"/>`);
    s.push(icon(ic, 18, y - 8, 16, active ? C.cyan : C.blue));
    s.push(`<text x="44" y="${y + 4.5}" class="s" font-size="13" fill="${active ? C.cyan : C.text}">${label}</text>${extra}`);
    return s.join("");
  };
  o.push(title("PLACES", 112));
  [["home", "Home"], ["desktop", "Desktop"], ["documents", "Documents"], ["downloads", "Downloads"], ["code", "Projects"], ["trash", "Trash"]]
    .forEach(([ic, l], i) => o.push(item(ic, l, 134 + i * 29, l === "Projects")));
  o.push(title("REMOTE", 324));
  o.push(item("github", "GitHub", 346, false, icon("external", 162, 340, 12, C.dim)));
  o.push(title("DEVICES", 384));
  o.push(item("drive", "archlinux", 406, false,
    `<rect x="130" y="404" width="40" height="4" rx="2" fill="${C.cyan}" fill-opacity=".14"/><rect x="130" y="404" width="15" height="4" rx="2" fill="${C.blue}"/>`));

  // items (folders + files) fill the whole grid
  ITEMS.forEach((p, i) => {
    const cx = PLACES_W + ITEM_W / 2 + i * ITEM_W;
    const isSel = i === SELECTED && !p.locked; // locked items never get a highlight
    const folderLike = p.kind === "folder";
    if (isSel) {
      const h = p.lines.length > 1 ? 170 : 154;
      o.push(`<rect x="${cx - 76}" y="104" width="152" height="${h}" rx="10" fill="${C.cyan}" opacity=".2" filter="url(#g)">
        <animate attributeName="opacity" values=".12;.26;.12" dur="3.6s" repeatCount="indefinite"/></rect>`);
      o.push(`<rect x="${cx - 76}" y="104" width="152" height="${h}" rx="10" fill="${C.cyan}" fill-opacity=".11" stroke="${C.cyan}" stroke-opacity=".6"/>`);
      o.push(`<g filter="url(#g2)" opacity=".45">${folder(cx - 40, 118, 80, { selected: true })}</g>`);
    }
    o.push(folderLike ? folder(cx - 40, 118, 80, { selected: isSel, vis: p.visibility, danger: !!p.locked }) : file(cx - 40, 118, 80));
    p.lines.forEach((ln, k) =>
      o.push(`<text x="${cx}" y="${222 + k * 17}" text-anchor="middle" class="s" font-size="13.5" font-weight="${isSel ? 600 : 400}" fill="${p.locked ? "#ff8a9d" : C.hi}">${esc(ln)}</text>`));
    if (folderLike) o.push(badge(cx, 232 + (p.lines.length - 1) * 17, p.visibility));
  });

  // status bar
  o.push(`<path d="M1 528h998" stroke="${C.cyan}" stroke-opacity=".09"/>`);
  o.push(`<text x="14" y="548" class="m" font-size="11.5" fill="${C.muted}">“${esc(sel.lines.join(" "))}” selected · ${ITEMS.length} items · ~/Projects</text>`);
  o.push(`<text x="876" y="548" text-anchor="end" class="m" font-size="11.5" fill="${C.muted}">Zoom</text>`);
  o.push(`<rect x="888" y="542" width="96" height="4" rx="2" fill="${C.cyan}" fill-opacity=".18"/><rect x="888" y="542" width="34" height="4" rx="2" fill="${C.cyan}"/><circle cx="922" cy="544" r="6" fill="${C.cyan}"/>`);
  return o.join("\n");
}

const body = dolphin();
COLS.forEach(([file, x, w]) =>
  write(file, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${H}" viewBox="${x} 0 ${w} ${H}">${STYLE}${body}</svg>`));

// Print the README row (all <a>/<img> must stay on ONE line, no whitespace between them).
const pct = (w) => +(w / W * 100).toFixed(2) + "%";
const altOf = (it) => {
  const n = it.lines.join(" ");
  if (it.locked) return `🔒 ${n}/ — PRIVATE folder. Permission denied (not a link).`;
  if (it.kind === "folder") return `📁 ${n}/ — ${it.visibility.toUpperCase()} folder. Opens the ${it.url.split("/").pop()} repository.`;
  return `📄 ${n} — text file. Opens the ${it.url.split("/").pop()} repository.`;
};
const row = [`<a href="${GH_USER}?tab=repositories"><img src="assets/dolphin-places.svg" width="${pct(PLACES_W)}" alt="Places: Home, Desktop, Documents, Downloads, Projects (active), Trash · Remote: GitHub · Devices: archlinux"></a>`]
  .concat(ITEMS.map((it, i) => {
    const img = `<img src="assets/dolphin-item-${i + 1}.svg" width="${pct(ITEM_W)}" alt="${altOf(it)}"${it.locked ? ' aria-disabled="true"' : ""}>`;
    return it.locked ? img : `<a href="${it.url}" target="_blank" rel="noopener noreferrer">${img}</a>`;
  })).join("");
console.log("\nREADME row:\n<p>" + row + "</p>\n");

/* ══════════════ TERMINAL (NAME section) ══════════════ */
function terminal() {
  const TW = 1000, TH = 270, FS = 14, CH = FS * 0.6;
  const PROMPT = `[${PROFILE.username}@${PROFILE.host} ~]$ `;
  const PW = PROMPT.length * CH;
  const o = [];
  o.push(`<defs>${GLOW("tg", 9)}<clipPath id="body"><rect x="1" y="35" width="${TW - 2}" height="${TH - 36}" rx="10"/></clipPath>`);
  const steps = [
    { cmd: "whoami", out: PROFILE.fullName, outFill: C.soft, bold: true },
    { cmd: "echo $USERNAME", out: PROFILE.username, outFill: C.cyan },
    { cmd: "echo $STATUS", out: PROFILE.status, outFill: C.green }
  ];
  let t = 0.5;
  const timeline = steps.map((s) => {
    const start = t, typeDur = s.cmd.length * 0.085, outAt = start + typeDur + 0.35;
    t = outAt + 0.55;
    return { ...s, start, typeDur, outAt };
  });
  timeline.forEach((s, i) => {
    const vals = Array.from({ length: s.cmd.length + 1 }, (_, k) => (k * CH).toFixed(1)).join(";");
    o.push(`<clipPath id="c${i}"><rect x="${24 + PW}" y="0" width="0" height="${TH}"><animate attributeName="width" values="${vals}" begin="${s.start.toFixed(2)}s" dur="${s.typeDur.toFixed(2)}s" calcMode="discrete" fill="freeze"/></rect></clipPath>`);
  });
  o.push("</defs>");
  o.push(`<rect x=".5" y=".5" width="${TW - 1}" height="${TH - 1}" rx="12" fill="#06090b" stroke="${C.cyan}" stroke-opacity=".34"/>`);

  // faint matrix rain on the right
  const GLY = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}=$";
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const rain = [];
  for (let cx = 560; cx < 990; cx += 26) {
    const n = 9 + Math.floor(rnd() * 8);
    const chars = Array.from({ length: n }, () => GLY[Math.floor(rnd() * GLY.length)]);
    const dur = (9 + rnd() * 9).toFixed(1), off = (-rnd() * 10).toFixed(1);
    const col = rnd() < 0.12 ? C.green : rnd() < 0.4 ? C.blue : C.cyan;
    rain.push(`<g opacity="${(0.08 + rnd() * 0.1).toFixed(2)}"><text class="m" font-size="13" fill="${col}">${chars.map((c, k) => `<tspan x="${cx}" y="${k * 17}">${esc(c)}</tspan>`).join("")}</text>
      <animateTransform attributeName="transform" type="translate" from="0 ${-n * 17}" to="0 ${TH + 20}" dur="${dur}s" begin="${off}s" repeatCount="indefinite"/></g>`);
  }
  o.push(`<g clip-path="url(#body)">${rain.join("")}</g>`);

  // title bar
  o.push(`<path d="M1 34h${TW - 2}" stroke="${C.cyan}" stroke-opacity=".12"/>`);
  o.push(icon("terminal", 14, 9, 16, C.cyan));
  o.push(`<text x="40" y="22" class="m" font-size="12" fill="${C.muted}">alacritty — ${PROFILE.username}@${PROFILE.host}:~</text>`);
  o.push(`<circle cx="950" cy="17" r="5" fill="none" stroke="${C.cyan}" stroke-opacity=".5"/><circle cx="967" cy="17" r="5" fill="none" stroke="${C.cyan}" stroke-opacity=".5"/><circle cx="984" cy="17" r="5" fill="none" stroke="${C.red}" stroke-opacity=".7"/>`);

  // lines
  const prompt = (y) => `<text x="24" y="${y}" class="m" font-size="${FS}" textLength="${(PW - CH).toFixed(1)}" lengthAdjust="spacing"><tspan fill="${C.muted}">[</tspan><tspan fill="${C.cyan}">${PROFILE.username}@${PROFILE.host}</tspan><tspan fill="${C.muted}"> </tspan><tspan fill="${C.blue}">~</tspan><tspan fill="${C.muted}">]$</tspan></text>`;
  const show = (at) => `opacity="0"><set attributeName="opacity" to="1" begin="${at.toFixed(2)}s" fill="freeze"/`;
  let y = 70;
  timeline.forEach((s, i) => {
    o.push(`<g ${show(s.start - 0.3)}>${prompt(y)}<text x="${(24 + PW).toFixed(1)}" y="${y}" class="m" font-size="${FS}" fill="${C.hi}" clip-path="url(#c${i})">${esc(s.cmd)}</text></g>`);
    o.push(`<g ${show(s.outAt)}><text x="24" y="${y + 24}" class="m" font-size="${s.bold ? 15 : FS}" font-weight="${s.bold ? 700 : 400}" fill="${s.outFill}">${esc(s.out)}</text></g>`);
    y += 58;
  });
  y -= 6;
  o.push(`<g ${show(t)}>${prompt(y)}<rect x="${(26 + PW).toFixed(1)}" y="${y - 13}" width="8.5" height="17" fill="${C.cyan}"><animate attributeName="opacity" values="1;0" dur="1.05s" calcMode="discrete" repeatCount="indefinite"/></rect></g>`);

  // arch emblem
  o.push(`<g transform="translate(728 62) scale(5.6)" fill="${C.cyan}" filter="url(#tg)" opacity=".5">${ARCH}</g>`);
  o.push(`<g transform="translate(728 62) scale(5.6)" fill="${C.cyan}">${ARCH}</g>`);
  o.push(`<text x="795" y="222" text-anchor="middle" class="m" font-size="11.5" letter-spacing="2" fill="${C.muted}">ARCH · NIRI · DOLPHIN</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}">${STYLE}${o.join("\n")}</svg>`;
}
write("terminal.svg", terminal());

/* ══════════════ SECTION HEADERS ══════════════ */
function header(num, title, where) {
  const HW = 1000, HH = 44;
  const lineStart = 70 + title.length * (13 * 0.6 + 3.2) + 14;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${HW}" height="${HH}" viewBox="0 0 ${HW} ${HH}">${STYLE}
    <rect x=".5" y=".5" width="${HW - 1}" height="${HH - 1}" rx="9" fill="#070b0e" stroke="${C.cyan}" stroke-opacity=".2"/>
    <g transform="translate(14 13) scale(.75)" fill="${C.cyan}">${ARCH}</g>
    <text x="40" y="27" class="m" font-size="12" fill="${C.dim}">${num}</text>
    <text x="64" y="27.5" class="m" font-size="13" font-weight="700" letter-spacing="3.2" fill="${C.cyan}">${title}</text>
    <path d="M${lineStart} 22H${HW - 26 - where.length * 7.2 - 14}" stroke="${C.cyan}" stroke-opacity=".22" stroke-dasharray="2 5"/>
    <text x="${HW - 18}" y="27" text-anchor="end" class="m" font-size="12" fill="${C.muted}">${esc(where)}</text>
  </svg>`;
}
write("header-name.svg", header("01", "NAME", "~/.bashrc"));
write("header-projects.svg", header("02", "PROJECTS", "/home/BigGaming321/Projects"));
write("header-contact.svg", header("03", "CONTACT", "~/.config/contacts"));

/* ══════════════ CONTACT CARDS ══════════════ */
CONTACTS.forEach((c) => {
  const CW = 330, CHh = 62, ph = !!c.placeholder;
  write(`contact-${c.file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CHh}" viewBox="0 0 ${CW} ${CHh}">${STYLE}
    <rect x=".5" y=".5" width="${CW - 1}" height="${CHh - 1}" rx="10" fill="#070b0e" stroke="${C.cyan}" stroke-opacity="${ph ? ".2" : ".34"}" ${ph ? 'stroke-dasharray="4 4"' : ""}/>
    <g opacity="${ph ? ".5" : "1"}">
      <rect x="12" y="12" width="38" height="38" rx="9" fill="${ph ? "#ffffff" : C.cyan}" fill-opacity="${ph ? ".04" : ".08"}"/>
      ${icon(c.icon, 22, 22, 18, ph ? C.dim : C.cyan)}
      <text x="62" y="28" class="s" font-size="13.5" font-weight="700" fill="#e8fbff">${esc(c.label)}</text>
      <text x="62" y="46" class="m" font-size="11.2" fill="${C.muted}">${esc(c.value)}</text>
    </g>
    ${ph
      ? `<text x="${CW - 14}" y="35" text-anchor="end" class="m" font-size="9.5" letter-spacing="1.2" fill="${C.dim}">NOT SET</text>`
      : icon("external", CW - 30, 23, 15, C.cyan)}
  </svg>`);
});

/* ══════════════ OPEN REPOSITORY BUTTON ══════════════ */
write("open-repo.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="40" viewBox="0 0 220 40">${STYLE}
  <rect x=".5" y=".5" width="219" height="39" rx="8" fill="#071418" stroke="${C.cyan}" stroke-opacity=".55"/>
  ${icon("github", 24, 12, 16, C.cyan)}
  <text x="48" y="25" class="s" font-size="14" font-weight="700" fill="${C.cyan}">Open Repository</text>
  ${icon("external", 184, 13, 14, C.cyan)}
</svg>`);

console.log("done.");
