#!/usr/bin/env node
/**
 * Standalone GitHub Profile README SVG Generator (Punch UI — Warm Mechanical Neobrutalism)
 * Zero external dependencies. Requires Node.js 18+.
 *
 * Usage:
 *   node scripts/generate-svgs.mjs             # Live fetch from GitHub API (with fallback)
 *   node scripts/generate-svgs.mjs --fallback  # Generate using built-in snapshot data (offline)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const ASSETS_DIR = path.join(ROOT_DIR, "assets");
const FONTS_DIR = path.join(__dirname, "fonts");
const USE_FALLBACK_ONLY = process.argv.includes("--fallback");

function loadFontFaceCss() {
  const specs = [
    {
      family: "Space Grotesk",
      file: "space-grotesk-latin.woff2",
      weight: "400 900",
    },
    {
      family: "JetBrains Mono",
      file: "jetbrains-mono-latin.woff2",
      weight: "400 800",
    },
  ];
  const rules = [];
  for (const spec of specs) {
    const p = path.join(FONTS_DIR, spec.file);
    if (fs.existsSync(p)) {
      const b64 = fs.readFileSync(p).toString("base64");
      rules.push(
        `    @font-face { font-family: '${spec.family}'; font-style: normal; font-weight: ${spec.weight}; src: url('data:font/woff2;base64,${b64}') format('woff2'); }`
      );
    }
  }
  return rules.join("\n");
}

const EMBEDDED_FONT_CSS = loadFontFaceCss();

// -----------------------------------------------------------------------------
// Profile & Repo Configuration
// -----------------------------------------------------------------------------
const CONFIG = {
  username: "anuryansyah",
  eyebrow: "PROFILE · @ANURYANSYAH · BANDUNG, ID",
  name: "Alifudin Nuryansyah",
  role: "Fullstack Developer",
  bio: "Building useful software and sharing the work in public. Focused on scalable web systems, clean architecture, and thoughtful interfaces.",
  statusText: "Building and sharing work in public",
  portfolioLabel: "ANURYANSYAH.CV",
  portfolioUrl: "https://anuryansyah.cv",
  featuredRepos: [
    {
      index: "01",
      name: "portfolio",
      domain: "anuryansyah.cv",
      fallbackDesc:
        "Warm Mechanical Neobrutalist portfolio built with Next.js 15, React 19, TypeScript, Framer Motion, and 6 live themes.",
      fallbackLang: "TypeScript",
      fallbackStars: 0,
      fallbackForks: 0,
    },
    {
      index: "02",
      name: "punch-ui",
      domain: "punch-ui-seven.vercel.app",
      fallbackDesc:
        "Open-source Neobrutalist shadcn/ui component registry with 47+ Radix primitives, 6 presets, and WCAG Theme Builder.",
      fallbackLang: "TypeScript",
      fallbackStars: 0,
      fallbackForks: 0,
    },
  ],
  ctaTitle: "Let’s talk about the next build",
  ctaSubtitle:
    "Open to thoughtful teams, ambitious products, and useful engineering work.",
};

// Exact fallback pattern from the Wonder design (7 rows × 36 cols)
const FALLBACK_HEATMAP = [
  [0,0,1,0,2,0,1,0,0,0,2,1,0,0,0,0,2,3,1,0,0,1,2,2,0,1,0,0,1,1,0,2,1,1,1,2],
  [0,1,0,0,2,2,0,1,0,0,2,2,0,0,0,0,2,2,2,0,0,1,2,0,0,0,2,2,0,0,2,3,2,2,1,1],
  [0,0,1,0,1,2,1,0,1,0,1,0,2,1,0,0,1,2,1,0,1,2,3,1,0,0,1,2,2,1,2,2,2,2,3,2],
  [1,0,0,0,2,1,1,2,0,0,0,2,0,3,0,0,2,0,2,2,0,0,2,2,0,1,0,2,1,0,2,2,2,2,2,2],
  [0,0,2,0,0,2,2,0,1,0,2,0,1,0,2,2,0,0,2,0,2,0,0,1,2,0,1,2,1,0,2,1,2,3,2,0],
  [0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,2,0,0,0,0,2,0,2,2,1,1],
  [0,0,1,0,0,1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,0,0],
];

const FALLBACK_DATA = {
  publicRepos: 8,
  totalStars: 0,
  followers: 0,
  totalContributions: 506,
  activeDays: 161,
  avatarDataUri: null,
  languages: [
    { name: "TypeScript", pct: 61 },
    { name: "SCSS", pct: 34 },
    { name: "JavaScript", pct: 4 },
    { name: "CSS", pct: 1 },
    { name: "MDX", pct: 0 },
  ],
  repos: CONFIG.featuredRepos.map((r) => ({
    ...r,
    description: r.fallbackDesc,
    language: r.fallbackLang,
    stars: r.fallbackStars,
    forks: r.fallbackForks,
  })),
  heatmap: FALLBACK_HEATMAP,
};

// -----------------------------------------------------------------------------
// Theme Tokens (matched to Wonder: GitHub README Clean Punch UI Dark & Light)
// -----------------------------------------------------------------------------
const THEMES = {
  dark: {
    cardBg: "#141923",
    border: "#fafaf9",
    shadow: "#fafaf9",
    fg: "#fafaf9",
    muted: "#a8a29e",
    primary: "#ff8a00",
    primaryFg: "#000000",
    secondary: "#facc15",
    status: "#10b981",
    divider: "#fafaf9",
    langBarColors: ["#ff8a00", "#facc15", "#fafaf9", "#a8a29e", "#332e2c"],
    langSwatchStroke: ["#ff8a00", "#facc15", "#fafaf9", "#a8a29e", "#6b7280"],
    heat: ["#1f2633", "#4a2905", "#9e5400", "#ff8a00"],
    avatarBg: "#ffffff",
    avatarBlock: "#c084fc",
    avatarShadow: "#ff8a00",
  },
  light: {
    cardBg: "#fffbf5",
    border: "#000000",
    shadow: "#000000",
    fg: "#000000",
    muted: "#525252",
    primary: "#ff8a00",
    primaryFg: "#000000",
    secondary: "#ffe566",
    status: "#10b981",
    divider: "#000000",
    langBarColors: ["#ff8a00", "#ffe566", "#000000", "#525252", "#f5efe6"],
    langSwatchStroke: ["#ff8a00", "#000000", "#000000", "#525252", "#000000"],
    heat: ["#e8e1d5", "#ffe6c4", "#ffbe6b", "#ff8a00"],
    avatarBg: "#ffffff",
    avatarBlock: "#c084fc",
    avatarShadow: "#ff8a00",
  },
};

const FONT_SANS =
  "'Space Grotesk', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const FONT_MONO =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, 'Cascadia Mono', Menlo, Consolas, monospace";

// -----------------------------------------------------------------------------
// Utility Helpers
// -----------------------------------------------------------------------------
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapText(text, maxChars, maxLines = 3) {
  const words = String(text ?? "").trim().split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length <= maxChars) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  const usedWords = lines.join(" ").split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(usedWords).join(" ");
  if (remaining) {
    let last = remaining;
    if (last.length > maxChars) {
      last = last.slice(0, maxChars - 1).trimEnd() + "…";
    }
    lines.push(last);
  }
  return lines.slice(0, maxLines);
}

function svgShell(width, height, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" role="img">
  <style>
${EMBEDDED_FONT_CSS ? EMBEDDED_FONT_CSS + "\n" : ""}    .sans { font-family: ${FONT_SANS}; }
    .mono { font-family: ${FONT_MONO}; }
  </style>
${body}
</svg>
`;
}

function brutalCard(x, y, w, h, shadowOffset, t, inner = "") {
  return `  <rect x="${x + shadowOffset}" y="${y + shadowOffset}" width="${w}" height="${h}" fill="${t.shadow}"/>
  <rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" fill="${t.cardBg}" stroke="${t.border}" stroke-width="2"/>
${inner}`;
}

function actionButton(x, y, w, h, label, t) {
  const labelX = x + 16;
  const labelY = y + h / 2 + 4.5;
  const arrowX = x + w - 28;
  const arrowY = y + (h - 14) / 2;
  return `  <rect x="${x + 3}" y="${y + 3}" width="${w}" height="${h}" fill="${t.shadow}"/>
  <rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" fill="${t.primary}" stroke="${t.border}" stroke-width="2"/>
  <text x="${labelX}" y="${labelY}" class="mono" font-size="11.5" font-weight="800" fill="${t.primaryFg}" letter-spacing="0.4">${esc(label)}</text>
  <g transform="translate(${arrowX}, ${arrowY})" stroke="${t.primaryFg}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <line x1="3" y1="11" x2="11" y2="3"/>
    <polyline points="5 3 11 3 11 9"/>
  </g>`;
}

// -----------------------------------------------------------------------------
// GitHub Data Fetcher (Live with Graceful Fallback)
// -----------------------------------------------------------------------------
async function ghFetch(url, token, options = {}) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "anuryansyah-readme-generator",
    ...options.headers,
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res;
}

async function fetchLiveData() {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";
  const data = structuredClone(FALLBACK_DATA);

  try {
    // 1. User profile
    const userRes = await ghFetch(
      `https://api.github.com/users/${CONFIG.username}`,
      token
    );
    const user = await userRes.json();
    data.publicRepos = user.public_repos ?? data.publicRepos;
    data.followers = user.followers ?? data.followers;

    // Fetch avatar as base64 data URI so it renders reliably inside GitHub <img> SVGs
    if (user.avatar_url) {
      try {
        const avRes = await fetch(`${user.avatar_url}&s=240`);
        if (avRes.ok) {
          const buf = Buffer.from(await avRes.arrayBuffer());
          const mime = avRes.headers.get("content-type") || "image/png";
          data.avatarDataUri = `data:${mime};base64,${buf.toString("base64")}`;
        }
      } catch {
        // Fallback to geometric avatar
      }
    }

    // 2. Public repos (stars, featured repos, language bytes)
    const reposRes = await ghFetch(
      `https://api.github.com/users/${CONFIG.username}/repos?per_page=100&type=owner&sort=updated`,
      token
    );
    const repos = await reposRes.json();
    const ownRepos = repos.filter((r) => !r.fork);

    data.totalStars = ownRepos.reduce(
      (sum, r) => sum + (r.stargazers_count || 0),
      0
    );

    // Update featured repos
    data.repos = CONFIG.featuredRepos.map((cfg) => {
      const found = ownRepos.find(
        (r) => r.name.toLowerCase() === cfg.name.toLowerCase()
      );
      if (!found) {
        return {
          ...cfg,
          description: cfg.fallbackDesc,
          language: cfg.fallbackLang,
          stars: cfg.fallbackStars,
          forks: cfg.fallbackForks,
        };
      }
      return {
        ...cfg,
        description: found.description || cfg.fallbackDesc,
        language: found.language || cfg.fallbackLang,
        stars: found.stargazers_count ?? cfg.fallbackStars,
        forks: found.forks_count ?? cfg.fallbackForks,
      };
    });

    // Aggregate languages across own repos
    const langBytes = {};
    await Promise.all(
      ownRepos.slice(0, 30).map(async (repo) => {
        try {
          const lr = await ghFetch(repo.languages_url, token);
          const ljson = await lr.json();
          for (const [lang, bytes] of Object.entries(ljson)) {
            langBytes[lang] = (langBytes[lang] || 0) + bytes;
          }
        } catch {
          if (repo.language) {
            langBytes[repo.language] = (langBytes[repo.language] || 0) + 1;
          }
        }
      })
    );

    const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0);
    if (totalBytes > 0) {
      const sorted = Object.entries(langBytes)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, bytes]) => ({
          name,
          pct: Math.round((bytes / totalBytes) * 100),
        }));
      data.languages = sorted;
    }

    // 3. Contribution calendar (GraphQL — requires token)
    if (token) {
      try {
        const query = `
          query($login: String!) {
            user(login: $login) {
              contributionsCollection {
                contributionCalendar {
                  totalContributions
                  weeks {
                    contributionDays {
                      contributionCount
                    }
                  }
                }
              }
            }
          }
        `;
        const gqlRes = await ghFetch("https://api.github.com/graphql", token, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, variables: { login: CONFIG.username } }),
        });
        const gql = await gqlRes.json();
        const cal =
          gql?.data?.user?.contributionsCollection?.contributionCalendar;
        if (cal?.weeks?.length) {
          data.totalContributions = cal.totalContributions ?? data.totalContributions;
          const allDays = cal.weeks.flatMap((w) => w.contributionDays);
          data.activeDays = allDays.filter((d) => d.contributionCount > 0).length;

          // Build 7 rows × last 36 weeks matrix
          const recentWeeks = cal.weeks.slice(-36);
          const counts = recentWeeks.flatMap((w) =>
            w.contributionDays.map((d) => d.contributionCount)
          );
          const maxCount = Math.max(1, ...counts);
          const toLevel = (c) => {
            if (c <= 0) return 0;
            const ratio = c / maxCount;
            if (ratio > 0.65) return 3;
            if (ratio > 0.3) return 2;
            return 1;
          };

          const grid = Array.from({ length: 7 }, () => []);
          for (const w of recentWeeks) {
            for (let r = 0; r < 7; r++) {
              const day = w.contributionDays[r];
              grid[r].push(day ? toLevel(day.contributionCount) : 0);
            }
          }
          data.heatmap = grid;
        }
      } catch (err) {
        console.warn("GraphQL contribution fetch skipped:", err.message);
      }
    } else {
      console.log("No GH_TOKEN/GITHUB_TOKEN set — using fallback heatmap snapshot.");
    }

    console.log(
      `Fetched live GitHub data for @${CONFIG.username}: ${data.publicRepos} repos, ${data.totalStars} stars, ${data.totalContributions} contributions.`
    );
  } catch (err) {
    console.warn("GitHub API fetch failed, using fallback data:", err.message);
  }

  return data;
}

// -----------------------------------------------------------------------------
// SVG Section Renderers
// -----------------------------------------------------------------------------
function renderAvatar(x, y, size, t, dataUri) {
  const shadow = `  <rect x="${x + 6}" y="${y + 6}" width="${size}" height="${size}" fill="${t.avatarShadow}"/>
  <rect x="${x + 1}" y="${y + 1}" width="${size - 2}" height="${size - 2}" fill="${t.avatarBg}" stroke="${t.border}" stroke-width="2"/>`;

  if (dataUri) {
    return `${shadow}
  <image x="${x + 4}" y="${y + 4}" width="${size - 8}" height="${size - 8}" href="${dataUri}" preserveAspectRatio="xMidYMid slice"/>`;
  }

  // Fallback geometric identicon matching the Wonder design
  const inner = size - 24;
  const ox = x + 12;
  const oy = y + 12;
  const cell = inner / 5;
  const blocks = [
    [0,0],[1,0],[2,0],[3,0],[4,0],
    [0,1],[1,1],[3,1],[4,1],
    [0,2],[4,2],
    [0,3],[1,3],[3,3],[4,3],
    [0,4],[1,4],[2,4],[3,4],[4,4],
  ];
  const rects = blocks
    .map(
      ([cx, cy]) =>
        `  <rect x="${(ox + cx * cell).toFixed(1)}" y="${(oy + cy * cell).toFixed(1)}" width="${(cell + 0.4).toFixed(1)}" height="${(cell + 0.4).toFixed(1)}" fill="${t.avatarBlock}"/>`
    )
    .join("\n");

  return `${shadow}
${rects}`;
}

function renderHero(data, t) {
  const bioLines = wrapText(CONFIG.bio, 72, 3);
  const bioStartY = 138;
  const bioLineHeight = 20;
  const lastBioY = bioStartY + (bioLines.length - 1) * bioLineHeight;
  const statusY = lastBioY + 26;
  const btnY = statusY + 18;
  const cardW = 832;
  const cardH = btnY + 34 + 28;
  const W = 840;
  const H = cardH + 8;
  const avatarSize = 144;
  const avatarY = Math.round((cardH - avatarSize) / 2);

  const bioSvg = bioLines
    .map(
      (line, i) =>
        `  <text x="30" y="${bioStartY + i * bioLineHeight}" class="sans" font-size="13.5" font-weight="500" fill="${t.muted}">${esc(line)}</text>`
    )
    .join("\n");

  const body = `${brutalCard(0, 0, cardW, cardH, 6, t)}
  <text x="30" y="42" class="mono" font-size="11" font-weight="700" fill="${t.muted}" letter-spacing="1.4">${esc(CONFIG.eyebrow)}</text>
  <text x="30" y="84" class="sans" font-size="34" font-weight="900" fill="${t.fg}" letter-spacing="-0.9">${esc(CONFIG.name)}</text>
  <text x="30" y="112" class="sans" font-size="17" font-weight="700" fill="${t.primary}">${esc(CONFIG.role)}</text>
${bioSvg}
  <circle cx="35" cy="${statusY}" r="4.5" fill="${t.status}"/>
  <text x="48" y="${statusY + 4}" class="sans" font-size="13" font-weight="700" fill="${t.fg}">${esc(CONFIG.statusText)}</text>
${actionButton(30, btnY, 174, 34, CONFIG.portfolioLabel, t)}
${renderAvatar(658, avatarY, avatarSize, t, data.avatarDataUri)}`;

  return svgShell(W, H, body);
}

function renderOverview(data, t) {
  const W = 840;
  const H = 342;
  const cardW = 832;

  const topLangs = data.languages.slice(0, 3).map((l) => l.name).join(" · ");
  const evalCells = [
    {
      label: "ROLE FIT",
      value: `Fullstack developer · ${topLangs || "TypeScript · Next.js"}`,
    },
    {
      label: "PUBLIC PROOF",
      value: `${data.publicRepos} repositories · ${data.totalStars} stars · Open-source Punch UI & portfolio`,
    },
    {
      label: "MOMENTUM",
      value: `${data.totalContributions} contributions · ${data.activeDays} active days in the last year`,
    },
  ];

  const colW = cardW / 3;
  const evalSvg = evalCells
    .map((cell, i) => {
      const x = i * colW;
      const lines = wrapText(cell.value, 31, 2);
      const divider =
        i > 0
          ? `  <line x1="${x.toFixed(1)}" y1="36" x2="${x.toFixed(1)}" y2="128" stroke="${t.divider}" stroke-width="2"/>`
          : "";
      const textLines = lines
        .map(
          (ln, li) =>
            `  <text x="${(x + 22).toFixed(1)}" y="${84 + li * 20}" class="sans" font-size="13" font-weight="500" fill="${t.fg}">${esc(ln)}</text>`
        )
        .join("\n");
      return `${divider}
  <text x="${(x + 22).toFixed(1)}" y="60" class="mono" font-size="10.5" font-weight="700" fill="${t.muted}" letter-spacing="0.9">${esc(cell.label)}</text>
${textLines}`;
    })
    .join("\n");

  const stats = [
    { value: String(data.publicRepos), label: "Repositories", accent: false },
    { value: String(data.totalStars), label: "Stars", accent: false },
    { value: String(data.totalContributions), label: "Contributions", accent: true },
    { value: String(data.followers), label: "Followers", accent: false },
  ];

  const sColW = cardW / 4;
  const statsSvg = stats
    .map((st, i) => {
      const x = i * sColW;
      const cx = x + sColW / 2;
      const divider =
        i > 0
          ? `  <line x1="${x.toFixed(1)}" y1="194" x2="${x.toFixed(1)}" y2="282" stroke="${t.divider}" stroke-width="2"/>`
          : "";
      return `${divider}
  <text x="${cx.toFixed(1)}" y="236" text-anchor="middle" class="sans" font-size="30" font-weight="900" fill="${st.accent ? t.primary : t.fg}">${esc(st.value)}</text>
  <text x="${cx.toFixed(1)}" y="260" text-anchor="middle" class="sans" font-size="12.5" font-weight="600" fill="${t.muted}">${esc(st.label)}</text>`;
    })
    .join("\n");

  const body = `  <text x="0" y="20" class="sans" font-size="17" font-weight="900" fill="${t.fg}" letter-spacing="-0.3">What teams can evaluate quickly</text>
${brutalCard(0, 34, cardW, 96, 5, t)}
${evalSvg}
  <text x="0" y="178" class="sans" font-size="17" font-weight="900" fill="${t.fg}" letter-spacing="-0.3">Proof at a glance</text>
${brutalCard(0, 192, cardW, 92, 5, t)}
${statsSvg}
  <text x="0" y="330" class="sans" font-size="17" font-weight="900" fill="${t.fg}" letter-spacing="-0.3">Selected work</text>`;

  return svgShell(W, H, body);
}

function renderRepoCard(repo, t) {
  const W = 412;
  const H = 204;
  const cardW = 406;
  const cardH = 198;

  const descLines = wrapText(repo.description, 46, 3);
  const descSvg = descLines
    .map(
      (ln, i) =>
        `  <text x="22" y="${96 + i * 19}" class="sans" font-size="12.5" font-weight="500" fill="${t.muted}">${esc(ln)}</text>`
    )
    .join("\n");

  const body = `${brutalCard(0, 0, cardW, cardH, 5, t)}
  <text x="22" y="34" class="mono" font-size="10.5" font-weight="800" fill="${t.primary}" letter-spacing="0.8">${esc(repo.index)} // REPOSITORY</text>
  <text x="${cardW - 22}" y="34" text-anchor="end" class="mono" font-size="10.5" font-weight="500" fill="${t.muted}">${esc(repo.domain)}</text>
  <text x="22" y="68" class="sans" font-size="22" font-weight="900" fill="${t.fg}">${esc(repo.name)}</text>
${descSvg}
  <line x1="22" y1="150" x2="${cardW - 22}" y2="150" stroke="${t.divider}" stroke-width="1"/>
  <rect x="22" y="164" width="9" height="9" fill="${t.primary}"/>
  <text x="37" y="173" class="mono" font-size="11.5" font-weight="700" fill="${t.fg}">${esc(repo.language)}</text>
  <text x="132" y="173" class="mono" font-size="11.5" font-weight="600" fill="${t.muted}">☆ ${repo.stars}  ⑂ ${repo.forks}</text>
  <text x="${cardW - 22}" y="173" text-anchor="end" class="sans" font-size="12" font-weight="800" fill="${t.primary}">Read repo →</text>`;

  return svgShell(W, H, body);
}

function renderToolkit(data, t) {
  const W = 840;
  const H = 178;
  const cardW = 832;
  const cardH = 136;
  const cardY = 34;

  const langs = data.languages.slice(0, 5);
  const barX = 24;
  const barY = cardY + 24;
  const barW = cardW - 48;
  const barH = 16;

  // Stacked language bar
  const totalPct = Math.max(1, langs.reduce((s, l) => s + l.pct, 0));
  let curX = barX;
  const segments = langs
    .map((l, i) => {
      const segW =
        i === langs.length - 1
          ? Math.max(0, barX + barW - curX)
          : (l.pct / totalPct) * barW;
      const sx = curX;
      curX += segW;
      if (segW <= 0) return "";
      const sep =
        i > 0
          ? `  <line x1="${sx.toFixed(1)}" y1="${barY}" x2="${sx.toFixed(1)}" y2="${barY + barH}" stroke="${t.border}" stroke-width="1.5"/>`
          : "";
      return `  <rect x="${sx.toFixed(1)}" y="${barY}" width="${segW.toFixed(1)}" height="${barH}" fill="${t.langBarColors[i % t.langBarColors.length]}"/>\n${sep}`;
    })
    .join("\n");

  const colW = barW / Math.max(1, langs.length);
  const legendSvg = langs
    .map((l, i) => {
      const lx = barX + i * colW;
      return `  <rect x="${lx.toFixed(1)}" y="${cardY + 62}" width="8" height="8" fill="${t.langBarColors[i % t.langBarColors.length]}" stroke="${t.langSwatchStroke[i % t.langSwatchStroke.length]}" stroke-width="1"/>
  <text x="${(lx + 14).toFixed(1)}" y="${cardY + 70}" class="sans" font-size="11.5" font-weight="700" fill="${t.fg}">${esc(l.name)}</text>
  <text x="${lx.toFixed(1)}" y="${cardY + 95}" class="sans" font-size="19" font-weight="900" fill="${t.fg}">${l.pct}%</text>
  <text x="${lx.toFixed(1)}" y="${cardY + 114}" class="sans" font-size="11" font-weight="500" fill="${t.muted}">of public code</text>`;
    })
    .join("\n");

  const body = `  <text x="0" y="20" class="sans" font-size="17" font-weight="900" fill="${t.fg}" letter-spacing="-0.3">Technical toolkit</text>
${brutalCard(0, cardY, cardW, cardH, 5, t)}
${segments}
  <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" fill="none" stroke="${t.border}" stroke-width="2"/>
${legendSvg}`;

  return svgShell(W, H, body);
}

function renderHeatmap(data, t) {
  const W = 840;
  const H = 266;
  const cardW = 832;
  const cardH = 224;
  const cardY = 34;

  const cols = 36;
  const rows = 7;
  const padX = 24;
  const padTop = 24;
  const gap = 5;
  const availW = cardW - padX * 2;
  const cell = (availW - gap * (cols - 1)) / cols;

  let cellsSvg = "";
  for (let r = 0; r < rows; r++) {
    const row = data.heatmap[r] || [];
    for (let c = 0; c < cols; c++) {
      const lvl = row[c] ?? 0;
      const cx = padX + c * (cell + gap);
      const cy = cardY + padTop + r * (cell + gap);
      cellsSvg += `  <rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" fill="${t.heat[lvl] || t.heat[0]}"/>\n`;
    }
  }

  const footerY = cardY + cardH - 22;
  const lx = cardW - padX;
  const swatchSize = 11;
  const swatchGap = 5;
  const legendStart = lx - 38 - (swatchSize + swatchGap) * 4;

  const swatches = [0, 1, 2, 3]
    .map(
      (lvl, i) =>
        `  <rect x="${legendStart + i * (swatchSize + swatchGap)}" y="${footerY - 9.5}" width="${swatchSize}" height="${swatchSize}" fill="${t.heat[lvl]}"/>`
    )
    .join("\n");

  const body = `  <text x="0" y="20" class="sans" font-size="17" font-weight="900" fill="${t.fg}" letter-spacing="-0.3">Consistency signal</text>
  <text x="${cardW}" y="20" text-anchor="end" class="mono" font-size="11.5" font-weight="700" fill="${t.muted}">${data.totalContributions} contributions · ${data.activeDays} active days</text>
${brutalCard(0, cardY, cardW, cardH, 5, t)}
${cellsSvg}  <text x="${padX}" y="${footerY}" class="mono" font-size="11" font-weight="500" fill="${t.muted}">Last 12 months</text>
  <text x="${legendStart - 8}" y="${footerY}" text-anchor="end" class="mono" font-size="11" font-weight="500" fill="${t.muted}">Less</text>
${swatches}
  <text x="${lx}" y="${footerY}" text-anchor="end" class="mono" font-size="11" font-weight="500" fill="${t.muted}">More</text>`;

  return svgShell(W, H, body);
}

function renderCTA(t) {
  const W = 840;
  const H = 104;
  const cardW = 832;
  const cardH = 96;

  const body = `${brutalCard(0, 0, cardW, cardH, 5, t)}
  <text x="26" y="42" class="sans" font-size="22" font-weight="900" fill="${t.fg}" letter-spacing="-0.5">${esc(CONFIG.ctaTitle)}</text>
  <text x="26" y="68" class="sans" font-size="13.5" font-weight="500" fill="${t.muted}">${esc(CONFIG.ctaSubtitle)}</text>
${actionButton(cardW - 200, 31, 174, 34, CONFIG.portfolioLabel, t)}`;

  return svgShell(W, H, body);
}

// -----------------------------------------------------------------------------
// Main Entrypoint
// -----------------------------------------------------------------------------
async function main() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  const data = USE_FALLBACK_ONLY ? FALLBACK_DATA : await fetchLiveData();
  if (USE_FALLBACK_ONLY) {
    console.log("Running in --fallback mode (using Wonder snapshot data).");
  }

  for (const mode of ["dark", "light"]) {
    const t = THEMES[mode];
    const files = {
      [`hero-${mode}.svg`]: renderHero(data, t),
      [`overview-${mode}.svg`]: renderOverview(data, t),
      [`repo-portfolio-${mode}.svg`]: renderRepoCard(data.repos[0], t),
      [`repo-punch-ui-${mode}.svg`]: renderRepoCard(data.repos[1], t),
      [`toolkit-${mode}.svg`]: renderToolkit(data, t),
      [`heatmap-${mode}.svg`]: renderHeatmap(data, t),
      [`cta-${mode}.svg`]: renderCTA(t),
    };

    for (const [filename, svg] of Object.entries(files)) {
      fs.writeFileSync(path.join(ASSETS_DIR, filename), svg, "utf8");
    }
  }

  console.log(`Generated 14 SVG assets in ${ASSETS_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
