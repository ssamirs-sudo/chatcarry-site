// Writes the pages at the root of this repository from src/. Run: node build.mjs
import fs from 'node:fs';
const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const { siteUrl, storeUrl } = JSON.parse(read('site.config.json'));
const preview = process.argv.includes('--preview'); // Links name index.html, for hosts that don't open folders.
const out = process.argv.find((a) => a.startsWith('--out='))?.slice(6) || new URL('.', import.meta.url).pathname;
const LANGS = [['de', 'Deutsch'], ['en', 'English'], ['es', 'Español'], ['fr', 'Français'], ['it', 'Italiano'], ['ja', '日本語'], ['ko', '한국어'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['pt', 'Português', 'pt-BR'], ['ru', 'Русский'], ['tr', 'Türkçe'], ['uk', 'Українська'], ['zh', '中文', 'zh-CN'], ['hi', 'हिन्दी'], ['id', 'Bahasa Indonesia']];
const AIS = [['ChatGPT', '#12a37f'], ['Gemini', '#6f7ff7'], ['DeepSeek', '#3f62f5'], ['Grok', '#77777d'], ['Qwen', '#9a57ea']];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const css = read('src/site.css'); const js = read('src/site.js');
const en = JSON.parse(read('src/lang/en.json'));
const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  down: ico('<path d="m5 9 7 7 7-7"/>'), theme: ico('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17Z" fill="currentColor"/>'),
  save: ico('<path d="M12 4v10m-4-4 4 4 4-4M4 15v3.500A1.500 1.500 0 0 0 5.500 20h13a1.500 1.500 0 0 0 1.500-1.500V15"/>'),
  find: ico('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.800-4.800"/>'), go: ico('<path d="M4 12h16m-6-6 6 6-6 6"/>'), ok: ico('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),
};
// The pictures in the feature tiles. They hold no words to translate.
const row = (c, w) => `<span class="row" style="--c:${c};--w:${w}%"><i class="dot"></i><b></b>${I.ok}</span>`;
const DOCK = [I.save, I.go, ico('<path d="M7 3.500h7l4 4V20a.500.500 0 0 1-.500.500h-10.500A1 1 0 0 1 6 19.500v-15a1 1 0 0 1 1-1ZM9 12h6M9 16h6"/>'), ico('<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><circle cx="9" cy="11" r="1.800"/><path d="M6 16c.600-2 5.400-2 6 0M15 10h3M15 14h3"/>'), I.find];
const TILES = [
  ['m5', `<span class="sw"></span>${row('#12a37f', 82)}${row('#d97757', 64)}${row('#6f7ff7', 74)}`, ''],
  ['m4', `<span class="dock"><img src="data:image/svg+xml,${encodeURIComponent(read('images/logo.svg'))}" alt="">${DOCK.join('')}</span><span class="lines"><b></b><b></b><b></b><b></b></span>`, 'blue'],
  ['m1', ['PDF', 'MD', 'TXT', 'JSON'].map((f) => `<span class="file">${f}</span>`).join(''), 'files'],
  ['m6', '<span class="cut"><b></b></span><span class="cut"><b></b></span><span class="cut"><b></b></span>', 'much'],
  ['m2', '<code><i>~/.claude/projects</i><br>bakery-site.jsonl<br>rename-photos.jsonl<br>menu-api.jsonl</code>', 'term'],
  ['m3', '<code># Bakery launch<br>- [x] First four weeks<br>- [ ] Opening menu<br>- [ ] Flour delivery day</code>', 'md'],
];
const dir = (c) => (c === 'en' ? '' : `${c}/`);
const link = (from, to) => { const p = (from === 'en' ? '' : '../') + dir(to); return preview ? `${p}index.html` : p || './'; };

function head({ lang, title, desc, path, up, alts = '', boot = '' }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${siteUrl}${path}">
${alts}<link rel="icon" type="image/svg+xml" href="${up}images/logo.svg">
<link rel="apple-touch-icon" href="${up}images/logo.png">
<meta name="theme-color" content="#0a6fe0">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${siteUrl}${path}">
<meta property="og:image" content="${siteUrl}images/share.png">
<meta name="twitter:card" content="summary_large_image">
<script>try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch{}${boot}</script>
<style>
${css}</style>
</head>
<body>
`;
}

function page([code, , tag = code]) {
  const own = JSON.parse(read(`src/lang/${code}.json`));
  const miss = Object.keys(en).filter((k) => !own[k]); if (miss.length) throw new Error(`${code}.json has no ${miss.join(', ')}`);
  const t = Object.fromEntries(Object.entries(own).map(([k, v]) => [k, esc(v)]));
  const up = code === 'en' ? '' : '../';
  const alts = LANGS.map(([c, , g = c]) => `<link rel="alternate" hreflang="${g}" href="${siteUrl}${dir(c)}">\n`).join('') + `<link rel="alternate" hreflang="x-default" href="${siteUrl}">\n`;
  // The first visit to the English page goes to the visitor's own language. A choice in the menu wins from then on.
  const boot = code === 'en' && !preview ? `;try{let l=localStorage.getItem('lang')||navigator.language;l=l.slice(0,2);if(${JSON.stringify(LANGS.map(([c]) => c).filter((c) => c !== 'en'))}.includes(l))location.replace(l+'/'+location.hash)}catch{}` : '';
  const cta = storeUrl ? `<a class="btn" href="${esc(storeUrl)}">${t.add}</a>` : `<span class="soon">${t.soon}</span>`;
  const shot = (n, w, h) => `<div class="shot">${[['lt', 'light'], ['dk', 'dark']].map(([c, m]) => `<img class="${c}" src="${up}images/${n}-${m}.webp" width="${w}" height="${h}" loading="lazy" alt="${t[`${n.slice(0, 3)}H`]}">`).join('')}</div>`;
  const feat = (k, n, w, h, flip) => `<div class="feat${flip ? ' flip' : ''}"><div><h2>${t[`${k}H`]}</h2><p>${t[k]}</p></div>${shot(n, w, h)}</div>`;
  return `${head({ lang: tag, title: own.title, desc: own.desc, path: dir(code), up, alts, boot })}<a class="skip" href="#main">${t.skip}</a>
<header><div class="in">
<a class="brand" href="${link(code, code)}"><img src="${up}images/logo.svg" alt="">ChatCarry</a>
<nav><a href="#how">${t.how}</a><a href="#features">${t.features}</a><a href="#privacy">${t.privacy}</a></nav>
<div class="lang"><select id="lang" aria-label="${t.lang}">${LANGS.map(([c, n, g = c]) => `<option value="${link(code, c)}" lang="${g}"${c === code ? ' selected' : ''}>${n}</option>`).join('')}</select>${I.down}</div>
<button class="tog" id="theme" aria-label="${t.theme}" title="${t.theme}">${I.theme}</button>
</div></header>
<main id="main">
<section class="hero"><div class="in">
<div class="say"><h1>${t.h1.split(/(?<=[.。，、])\s*/).map((x) => `<span>${x}</span>`).join(' ')}</h1><p class="lead">${t.lead}</p><div class="cta">${cta}<span>${t.note}</span></div></div>
<div class="demo">
<div class="pick"><p>${t.dPick}</p>${AIS.map(([n, c], i) => `<button style="--c:${c}" aria-pressed="${i === 1}"><span class="dot"></span>${n}</button>`).join('')}</div>
<div class="stage">
<div class="win" id="from" style="--c:#d97757"><div class="bar"><span class="dot"></span>Claude</div><div class="body"><p class="me">${t.dQ1}</p><p class="ai">${t.dA1}</p><p class="limit">${t.dLimit}</p></div></div>
<img class="arrow" src="${up}images/logo.svg" alt="">
<div class="win" id="to" style="--c:${AIS[1][1]}"><div class="bar"><span class="dot"></span><span id="toName">Gemini</span></div><div class="body"><div class="box"><div class="quote"><b>${t.dFrom.replace('{ai}', 'Claude')}</b><span>${t.dQ1}</span><span>${t.dA1}</span></div><p class="ask">${t.dQ2}</p><div class="go"><span>${t.dYou}</span><i>${t.dSend}</i></div></div></div></div>
</div></div>
</div></section>
<section class="band" id="how"><div class="in"><h2>${t.howH}</h2><ol class="steps">${[['s1', I.save], ['s2', I.find], ['s3', I.go]].map(([k, i]) => `<li>${i}<h3>${t[`${k}T`]}</h3><p>${t[k]}</p></li>`).join('')}</ol></div></section>
<section class="band alt" id="features"><div class="in wide"><h2>${t.libH}</h2><p>${t.lib}</p>${shot('library', 1800, 1064)}</div></section>
<section class="band"><div class="in">
${feat('lim', 'limit', 1760, 1230)}
${feat('lon', 'long', 1800, 1006, true)}
${feat('mem', 'memory', 1759, 878)}
</div></section>
<section class="band alt" id="more"><div class="in"><h2>${t.moreH}</h2><div class="tiles">${TILES.map(([k, art, cls]) => `<div class="tile ${cls}"><div class="art" aria-hidden="true">${art}</div><h3>${t[`${k}T`]}</h3><p>${t[k]}</p></div>`).join('')}</div>
<dl class="more">${['m7', 'm8', 'm9', 'm12', 'm10', 'm11'].map((k) => `<div><dt>${t[`${k}T`]}</dt><dd>${t[k]}</dd></div>`).join('')}</dl></div></section>
<section class="band pri" id="privacy"><div class="in"><div><h2>${t.priH}</h2><p>${t.pri}</p><a href="${up}privacy.html">${t.priL}</a></div><ul>${['p1', 'p2', 'p3'].map((k) => `<li>${I.ok}${t[k]}</li>`).join('')}</ul></div></section>
<section class="band faq"><div class="in"><h2>${t.faqH}</h2><div>${[1, 2, 3, 4].map((n) => `<details${n === 1 ? ' open' : ''}><summary>${t[`q${n}`]}${I.down}</summary><p>${t[`a${n}`]}</p></details>`).join('')}</div></div></section>
<section class="band end"><div class="in"><img src="${up}images/logo.svg" alt=""><h2>${t.endH}</h2><div class="cta">${cta}</div></div></section>
</main>
<footer><div class="in"><nav><a href="${up}privacy.html">${t.priL}</a>${storeUrl ? `<a href="${esc(storeUrl)}">Chrome Web Store</a>` : ''}</nav><p>${t.foot}</p></div></footer>
<script>
${js}</script>
</body>
</html>
`;
}

const put = (p, s) => { const f = `${out}/${p}`; fs.mkdirSync(f.slice(0, f.lastIndexOf('/')), { recursive: true }); fs.writeFileSync(f, s); };
for (const l of LANGS) put(`${dir(l[0])}index.html`, page(l));
put('privacy.html', `${head({ lang: 'en', title: 'ChatCarry privacy policy', desc: 'What ChatCarry handles, where it is kept and when it is shared.', path: 'privacy.html', up: '' })}<header class="plain"><div class="in"><a class="brand" href="${link('en', 'en')}"><img src="images/logo.svg" alt="">ChatCarry</a><button class="tog" id="theme" aria-label="${en.theme}" title="${en.theme}">${I.theme}</button></div></header>
<main class="in doc">
${read('src/privacy.html')}</main>
<footer><div class="in"><p>${esc(en.foot)}</p></div></footer>
<script>
${js}</script>
</body>
</html>
`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...LANGS.map(([c]) => dir(c)), 'privacy.html'].map((p) => `<url><loc>${siteUrl}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${LANGS.length} home pages, privacy.html and sitemap.xml written${storeUrl ? '' : '. No storeUrl yet, so pages say "coming soon"'}`);
