// Writes the pages at the root of this repository from src/. Run: node build.mjs
import fs from 'node:fs';
const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const { siteUrl, storeUrl, videoUrl, version, developer, github, goodbyeForm: form } = JSON.parse(read('site.config.json'));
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
  find: ico('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.800-4.800"/>'), go: ico('<path d="M4 12h16m-6-6 6 6-6 6"/>'), brief: ico('<path d="M7 3.500h7l4 4V20a.500.500 0 0 1-.500.500h-10.500A1 1 0 0 1 6 19.500v-15a1 1 0 0 1 1-1ZM9 12h6M9 16h6"/>'), card: ico('<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><circle cx="9" cy="11" r="1.800"/><path d="M6 16c.600-2 5.400-2 6 0M15 10h3M15 14h3"/>'), auto: ico('<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300L19.500 9M19.500 4.500V9H15M12 8v4.200l2.600 1.600"/>'), pin: ico('<path d="M9 3.500h6M10 3.500v6L7.500 13h9L14 9.500v-6M12 13v7.500"/>'),
  play: ico('<circle cx="12" cy="12" r="9"/><path d="m10.200 8.500 5.300 3.500-5.300 3.500Z" fill="currentColor"/>'), grid: ico('<rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/>'), list: ico('<path d="M8.500 6H20M8.500 12H20M8.500 18h7M4 6h.01M4 12h.01M4 18h.01"/>'), ok: ico('<path d="m5 12.500 4.500 4.500L19 7.500"/>'), more: ico('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'),
};
// Width and height of each picture. theme.webp shows light and dark together, the others have one of each.
const SIZE = {library: [1800, 1064], memory: [1759, 878], limit: [1760, 1230], long: [1800, 1006], bar: [1240, 840], save: [688, 814], auto: [688, 358], many: [688, 284], pics: [1500, 1020], import: [1000, 776], find: [1500, 886], filters: [720, 540], tags: [1000, 902], rename: [1000, 440], original: [1000, 160], continue: [1000, 1076], much: [952, 150], summarize: [1000, 1120], brief: [1000, 1076], cards: [1240, 680], quote: [1360, 670], export: [440, 590], copy: [440, 144], backup: [470, 156], lang: [1000, 733], short: [1056, 143], check: [1000, 1172], tour: [1000, 1080], project: [1800, 1064], gem: [1000, 615], handoff: [1000, 1028], slip: [984, 1108], profile: [1800, 1064], code: [1800, 1064], versions: [1000, 927], tasks: [1800, 1064], kinds: [1000, 1000], carry: [1000, 1124], join: [1000, 1004], pexport: [1000, 1040], meaning: [1000, 1060], codeadd: [1000, 1236], codezip: [440, 160], remind: [646, 234], decisions: [952, 446], private: [1800, 1064], patterns: [1200, 892], whole: [1000, 1236], recent: [1000, 327], webpage: [1000, 816], theme: [1000, 591], outline: [1800, 1064], colors: [1080, 705], marks: [520, 430], jump: [1000, 790], math: [1080, 526], two: [1500, 886], viz: [952, 886]};
// The version of the extension each newer picture's feature came with. Until "version" in site.config.json, the one in the
// store, gets there, the page says that the feature comes in the next version.
const SINCE = { gem: '0.8.2', project: '0.9.0', kinds: '0.9.0', carry: '0.9.0', handoff: '0.9.0', decisions: '0.9.0', join: '0.9.0', slip: '0.10.0', meaning: '0.10.0', profile: '0.10.0', remind: '0.10.0', code: '0.11.0', tasks: '0.11.0', versions: '0.11.0', codeadd: '0.11.0', codezip: '0.11.0', pexport: '0.11.0', private: '0.12.0', patterns: '0.12.0', whole: '0.12.0', recent: '0.12.0', webpage: '0.12.0', outline: '0.13.0', jump: '0.13.0', colors: '0.13.0', marks: '0.13.0', math: '0.13.0', two: '1.0.0', viz: '1.0.0' };
const num = (v) => v.split('.').reduce((n, x) => n * 1000 + +x, 0);
const live = (v) => !v || num(version) >= num(v);
if (live('1.0.0')) AIS.push(['Perplexity', '#1fb4d6'], ['AI Studio', '#e9ab22']);
// From 1.0.0 on, ChatCarry works on eight AI websites. Until the store has it, the texts keep the six.
const EIGHT = { de: [['sechs', 'acht']], en: [['six', 'eight']], es: [['seis', 'ocho']], fr: [['six', 'huit']], it: [['sui sei', 'sugli otto'], ['tutte e sei', 'tutte e otto']], ja: [['6つ', '8つ']], ko: [['여섯', '여덟']], nl: [['zes', 'acht']], pl: [['sześciu', 'ośmiu']], pt: [['seis', 'oito']], ru: [['шести', 'восьми']], tr: [['altı', 'sekiz']], uk: [['шести', 'восьми']], zh: [['六个', '八个']], hi: [['छह', 'आठ']], id: [['enam', 'delapan']] };
function eight(code, t) {
  const comma = /^(ja|zh)$/.test(code) ? '、' : ', ';
  for (const k of ['desc', 'a1']) t[k] = t[k].replace(/Grok(.{1,6}?)Qwen/, `Grok${comma}Qwen${comma}Perplexity$1Google AI Studio`);
  for (const k of ['b2', 'a3n']) t[k] = EIGHT[code].reduce((s, [a, b]) => s.replace(a, b), t[k]);
  t.a3n += `${/^(ja|zh)$/.test(code) ? '' : ' '}${t.a3x}`;
}
const TASK = '<code># Task: Launch plan for a small bakery\n\n## First request\nHelp me plan the first four weeks.\n\n## Newest question\nHere is what I have spent so far.\n\n## Newest answer\nYou have used about 60% of the budget.</code>';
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
  if (live('1.0.0')) eight(code, own);
  const t = Object.fromEntries(Object.entries(own).map(([k, v]) => [k, esc(v)]));
  const up = code === 'en' ? '' : '../';
  const alts = LANGS.map(([c, , g = c]) => `<link rel="alternate" hreflang="${g}" href="${siteUrl}${dir(c)}">\n`).join('') + `<link rel="alternate" hreflang="x-default" href="${siteUrl}">\n`;
  // The first visit to the English page goes to the visitor's own language. A choice in the menu wins from then on.
  const boot = code === 'en' && !preview ? `;try{let l=localStorage.getItem('lang')||navigator.language;l=l.slice(0,2);if(${JSON.stringify(LANGS.map(([c]) => c).filter((c) => c !== 'en'))}.includes(l))location.replace(l+'/'+location.hash)}catch{}` : '';
  const cta = storeUrl ? `<a class="btn" href="${esc(storeUrl)}">${t.addF}</a>` : `<span class="soon">${t.soon}</span>`;
  const img = (n, alt) => { const [w, h] = SIZE[n]; const one = (c, f) => `<img${c ? ` class="${c}"` : ''} src="${up}images/${f}.webp" width="${w}" height="${h}" loading="lazy" alt="${alt}">`; return n === 'theme' ? one('', n) : one('lt', `${n}-light`) + one('dk', `${n}-dark`); };
  const shot = (n, alt) => `<div class="shot">${img(n, alt)}</div>`;
  const next = (n) => (live(SINCE[n]) ? '' : `<span class="next">${t.nx}</span>`);
  const feat = (k, n, flip, extra = '') => `<div class="feat${flip ? ' flip' : ''}"><div>${next(n)}<h2>${t[`${k}H`]}</h2><p>${t[k]}</p>${extra}</div>${shot(n, t[`${k}H`])}</div>`;
  // A tile: picture, title, text. "wide" takes two columns, "full" fills its field to the edges.
  const tile = (pic, title, text, cls = '') => `<article class="tile ${cls}"><div class="art">${pic === 'task' ? TASK : img(pic, t[title])}</div>${next(pic)}<h3>${t[title]}</h3><p>${t[text]}</p></article>`;
  const tiles = (...list) => `<div class="tiles">${list.map((x) => tile(...x)).join('')}</div>`;
  t.meanD = `${t.mean}${/^(ja|zh)$/.test(code) ? '' : ' '}${t.mean2}`; if (live('0.8.2')) t.a3 = t.a3n;
  const by = (x) => x.replace('{name}', `<b>${developer}</b>`);
  const issues = 'https://github.com/ssamirs-sudo/chatcarry-site/issues';
  return `${head({ lang: tag, title: own.title, desc: own.desc, path: dir(code), up, alts, boot })}<a class="skip" href="#main">${t.skip}</a>
<header><div class="in">
<a class="brand" href="${link(code, code)}"><img src="${up}images/logo.svg" alt="">ChatCarry</a>
<nav><a href="#features">${t.features}</a><a href="#start">${t.startT}</a><a href="${esc(videoUrl)}" target="_blank" rel="noopener">${t.guide}</a><a href="#about">${t.about}</a><a href="#questions">${t.quest}</a></nav>
<div class="lang"><select id="lang" aria-label="${t.lang}">${LANGS.map(([c, n, g = c]) => `<option value="${link(code, c)}" lang="${g}"${c === code ? ' selected' : ''}>${n}</option>`).join('')}</select>${I.down}</div>
<button class="tog" id="theme" aria-label="${t.theme}" title="${t.theme}">${I.theme}</button>
${storeUrl ? `<a class="btn top" href="${esc(storeUrl)}">${t.add}</a>` : ''}
</div></header>
<main id="main">
<section class="hero"><div class="in">
<div class="say"><h1>${t.h1.split(/(?<=[.。，、])\s*/).map((x) => `<span>${x}</span>`).join(' ')}</h1><p class="lead">${t.lead}</p><div class="cta">${cta}<span>${t.note}</span></div>${live(SINCE.code) ? '' : `<a class="ann" href="#projects">${t.ann}${I.go}</a>`}</div>
<div class="demo">
<div class="pick"><p>${t.dPick}</p>${AIS.map(([n, c], i) => `<button style="--c:${c}" aria-pressed="${i === 1}"><span class="dot"></span>${n}</button>`).join('')}</div>
<div class="stage">
<div class="win" id="from" style="--c:#d97757"><div class="bar"><span class="dot"></span>Claude</div><div class="body"><p class="me">${t.dQ1}</p><p class="ai">${t.dA1}</p><p class="limit">${t.dLimit}</p></div></div>
<img class="arrow" src="${up}images/logo.svg" alt="">
<div class="win" id="to" style="--c:${AIS[1][1]}"><div class="bar"><span class="dot"></span><span id="toName">Gemini</span></div><div class="body"><div class="box"><div class="quote"><b>${t.dFrom.replace('{ai}', 'Claude')}</b><span>${t.dQ1}</span><span>${t.dA1}</span></div><p class="ask">${t.dQ2}</p><div class="go"><span>${t.dYou}</span><i>${t.dSend}</i></div></div></div></div>
</div></div>
</div></section>
<section class="band" id="features"><div class="in"><div class="wide"><h2>${t.s1T}</h2><p>${t.s1}</p></div>
${tiles(['pics', 'lookT', 'look', 'wide full'], ['save', 'xSave', 'saveD'], ['auto', 'xAuto', 'autoD'], ['gem', 'gemT', 'gem', 'wide'], ['import', 'xImp', 'm2', 'wide'], ['many', 'm7T', 'm7'], ['two', 'newT', 'new', 'wide full'], ['viz', 'intT', 'int'])}</div></section>
<section class="band alt" id="find"><div class="in"><div class="wide"><h2>${t.libH}</h2><p>${t.lib}</p>${shot('library', t.libH)}</div>
${tiles(['find', 'xFind', 'findD', 'wide full'], ['filters', 'xFilt', 'filtD'], ['meaning', 'meanT', 'meanD'], ['slip', 'slipT', 'slip', 'full'], ['recent', 'recT', 'recD', 'zoom'], ['tags', 'tagT', 'tag', 'full'], ['rename', 'xRen', 'renD'], ['original', 'xOrig', 'origD', 'zoom less'])}
${feat('out', 'outline')}
${tiles(['colors', 'hlT', 'hl', 'wide full'], ['marks', 'hlsT', 'hls'], ['jump', 'jumpT', 'jump', 'full'], ['math', 'mathT', 'math', 'wide full'])}</div></section>
<section class="band" id="projects"><div class="in"><div class="wide">${next('project')}<h2>${t.proH}</h2><p>${t.pro}</p>${shot('project', t.proH)}</div>
${tiles(['kinds', 'handT', 'hand', 'wide'], ['carry', 'conT', 'conP'], ['handoff', 'pageT', 'pageD', 'full'], ['decisions', 'decT', 'dec'], ['join', 'joinT', 'join'])}</div></section>
<section class="band alt" id="code"><div class="in">
${feat('cod', 'code')}
${feat('tas', 'tasks', true)}
${tiles(['versions', 'versT', 'vers', 'full'], ['codeadd', 'ownT', 'own'], ['codezip', 'zipT', 'zip'])}</div></section>
<section class="band" id="continue"><div class="in">
${feat('lim', 'limit')}
${feat('lon', 'long', true, `<p>${t.warn}</p>`)}
${tiles(['continue', 'xCont', 'contD', 'wide'], ['much', 'm6T', 'm6'], ['summarize', 'xSum', 'xSumD'], ['brief', 'xStop', 'xStopD'], ['task', 'xFile', 'xFileD', 'md'])}</div></section>
<section class="band alt" id="private"><div class="in">
<div class="feat"><div>${next('private')}<h2>${t.priH2}</h2><p>${t.priD}</p><p class="small">${t.rules} ${t.nopic}</p></div>${shot('private', t.priH2)}</div>
${tiles(['patterns', 'patT', 'patD', 'wide'], ['whole', 'wholeT', 'wholeD'])}</div></section>
<section class="band" id="memory"><div class="in">
${feat('mem', 'memory')}
${feat('prf', 'profile', true)}
<div class="pair">${tiles(['cards', 'm8T', 'm8', 'full'], ['quote', 'xSel', 'selD', 'full'])}</div></div></section>
<section class="band alt" id="bar"><div class="in"><div class="feat flip"><div><h2>${t.xBar}</h2><p>${t.xBarD}</p><ul class="keys">${[[I.save, 'xThis'], [I.go, 'xCont'], [I.brief, 'xSum'], ...(live(SINCE.jump) ? [[I.list, 'xOut']] : []), [I.card, 'xMem'], [I.find, 'xSrch'], [I.auto, 'xAuto'], [I.pin, 'xOpen']].map(([i, k]) => `<li>${i}${t[k]}</li>`).join('')}</ul><p class="small">${t.barD}</p></div>${shot('bar', t.xBar)}</div></div></section>
<section class="band" id="export"><div class="in"><h2>${t.m1T}</h2>
${tiles(['export', 'm1T', 'm1'], ['copy', 'xCopy', 'copyD'], ['backup', 'xBack', 'm9'], ['webpage', 'webT', 'webD', 'full'], ['pexport', 'pexT', 'pex'], ['remind', 'remT', 'rem'])}</div></section>
<section class="band alt" id="settings"><div class="in"><h2>${t.setT}</h2>
${tiles(['tour', 'xTour', 'tourD', 'wide'], ['lang', 'm12T', 'm12', 'full'], ['theme', 'm10T', 'm10', 'full'], ['short', 'm11T', 'm11'], ['check', 'xChk', 'chkD'])}</div></section>
<section class="band" id="start"><div class="in"><h2>${t.startT}</h2><ol class="steps">${[1, 2, 3, 4].map((n) => `<li>${n === 1 && storeUrl ? `<a href="${esc(storeUrl)}">${t.st1}</a>` : t[`st${n}`]}</li>`).join('')}</ol><p class="watch"><a href="${esc(videoUrl)}" target="_blank" rel="noopener">${I.play}${t.guideL}</a></p></div></section>
<section class="band pri" id="privacy"><div class="in"><div><h2>${t.priH}</h2><p>${t.pri}</p><a href="${up}privacy.html">${t.priL}</a></div><ul>${['p1', 'p2', 'p3'].map((k) => `<li>${I.ok}${t[k]}</li>`).join('')}</ul></div></section>
<section class="band" id="about"><div class="in"><div class="wide"><h2>${t.aT}</h2><p>${t.a}</p></div>
<div class="about"><div class="who"><img src="${up}images/logo.svg" alt=""><h3>${t.devT}</h3><p>${by(t.dev)}</p><p><a href="${esc(github)}">${t.devL.replace('{name}', developer)}</a></p><p class="ver">ChatCarry · ${t.ver} ${version}<br>© 2026 ${developer}</p></div>
<div><h3>${t.builtT}</h3><ul>${['b1', 'b2', 'b3', 'b4'].map((k) => `<li>${I.ok}<span>${t[k]}</span></li>`).join('')}</ul></div>
<div><h3>${t.helpT}</h3><p>${t.help}</p><p><a href="${issues}">${t.helpL}</a></p><p>${t.helpN}</p></div></div></div></section>
<section class="band alt faq" id="questions"><div class="in"><h2>${t.faqH}</h2><div>${[5, 1, 2, 6, 3, 7, 4].map((n) => `<details${n === 5 ? ' open' : ''}><summary>${t[`q${n}`]}${I.down}</summary><p>${t[`a${n}`]}</p></details>`).join('')}</div></div></section>
<section class="band end"><div class="in"><img src="${up}images/logo.svg" alt=""><h2>${t.endH}</h2><div class="cta">${cta}</div></div></section>
</main>
<footer><div class="in"><nav><a href="#about">${t.about}</a><a href="${esc(videoUrl)}" target="_blank" rel="noopener">${t.guideL}</a>${storeUrl ? `<a href="${esc(storeUrl)}">Chrome Web Store</a>` : ''}<a href="${up}privacy.html">${t.priL}</a><a href="${issues}">${t.sup}</a></nav><p>© 2026 ${developer}. ${t.foot} ${t.imgs}${live(SINCE.outline) ? '' : ` ${t.design}`}</p></div></footer>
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
<footer><div class="in"><p>© 2026 ${developer}. ${esc(en.foot)}</p></div></footer>
<script>
${js}</script>
</body>
</html>
`);
// The page that opens when someone removes the extension: goodbye.html?v=0.12.1&lang=de. One file holds all the languages.
// The questions show only when site.config.json has the Google Form they go to.
const bye = JSON.parse(read('src/goodbye.json')); const g = bye.en;
// These texts are the same as on the home page.
for (const [c] of LANGS) { const t = JSON.parse(read(`src/lang/${c}.json`)); eight(c, t); for (const k of ['a1', 'limH', 'lim', 'priH', 'pri', 'p1', 'p2']) bye[c][k] = t[k]; }
// These must be the same as the answers in the form, letter by letter.
const REASONS = ["It didn't work on my AI site", 'A saved chat looked wrong or was incomplete', 'A feature I need is missing', 'It was hard to use', 'I have privacy concerns', 'It slowed down my browser', 'I only needed it once'];
const ask = form.action && form.reasons && form.more;
const say = (k, tag = 'span', x = '') => `<${tag} data-t="${k}"${x}>${g[k]}</${tag}>`;
put('goodbye.html', `${head({ lang: 'en', title: g.title, desc: g.thanks, path: 'goodbye.html', up: '' }).replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n<link rel="canonical"')}<header><div class="in"><a class="brand" id="home" href="${link('en', 'en')}"><img src="images/logo.svg" alt="">ChatCarry</a>
<div class="lang"><select id="tongue" aria-label="${en.lang}">${LANGS.map(([c, n, l = c]) => `<option value="${c}" lang="${l}">${n}</option>`).join('')}</select>${I.down}</div>
<button class="tog" id="theme" aria-label="${en.theme}" title="${en.theme}">${I.theme}</button></div></header>
<main>
<section class="hero bye"><div class="in"><div class="say">${say('title', 'h1')}${say('gone', 'p', ' class="lead"')}<div class="cta"><a class="btn" href="${esc(storeUrl)}">${say('again')}</a></div><p class="issue"><a href="https://github.com/ssamirs-sudo/chatcarry-site/issues">${say('issue')}</a></p></div>
<div class="letter"><img src="images/saurabh-samir.jpg" alt="${developer}" width="112" height="112">${['l0', 'l1', 'l2', 'l3', 'l4'].map((k) => say(k, 'p')).join('')}<div class="sign">${read('src/signature.svg').trim()}</div></div></div></section>
${ask ? `<section class="band"><form class="in why" id="why">${say('why', 'h2')}${say('many', 'p')}<div class="reasons">${REASONS.map((r, i) => `<label><input type="checkbox" name="r" value="${esc(r)}">${say(`r${i + 1}`)}</label>`).join('')}</div>
<label for="more">${say('more')}</label><textarea id="more" rows="4" maxlength="1000"></textarea>${say('note', 'p', ' class="small"')}<button class="btn send" disabled>${say('send')}</button><p id="sent" role="status"></p></form></section>` : ''}
<section class="band alt"><div class="in talk"><div>${say('facts', 'h2')}<ul class="facts">${[['grid', 'aisH', 'a1'], ['go', 'limH', 'lim'], ['save', 'priH', 'pri'], ['ok', 'p1', 'p2'], ['more', 'yet', 'yetD']].map(([i, h, p]) => `<li>${I[i]}<div>${say(h, 'h3')}${say(p, 'p')}</div></li>`).join('')}</ul></div>
<div class="back">${say('have', 'h3')}<ol>${say('s1', 'li')}${say('s2', 'li')}${say('s3', 'li')}</ol></div></div></section>
</main>
<footer><div class="in"><p>© 2026 ${developer}.</p></div></footer>
<script>
${js}
const T = ${JSON.stringify(bye).replace(/</g, '\\u003c')}; const TAGS = ${JSON.stringify(Object.fromEntries(LANGS.map(([c, , l = c]) => [c, l])))}; const FORM = ${JSON.stringify(ask ? form : null)};
${read('src/goodbye.js')}</script>
</body>
</html>
`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...LANGS.map(([c]) => dir(c)), 'privacy.html'].map((p) => `<url><loc>${siteUrl}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${LANGS.length} home pages, privacy.html, goodbye.html and sitemap.xml written${storeUrl ? '' : '. No storeUrl yet, so pages say "coming soon"'}`);
