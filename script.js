/* ===== helpers ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tk = (cls) => (txt) => `<span class="${cls}">${esc(txt)}</span>`;
const k = tk("k"), s = tk("s"), c = tk("c"), f = tk("f"), t = tk("t"), v = tk("v"), n = tk("n"), p = tk("p"), h = tk("h");
const ln = (txt) => `<a class="s link" href="${txt}" target="_blank" rel="noopener">${esc(txt)}</a>`;
const I = (lvl) => "  ".repeat(lvl);
const code = (lines) =>
  `<div class="code">${lines.map((l) => `<div class="ln">${l === "" ? " " : l}</div>`).join("")}</div>`;

const age = Math.floor((Date.now() - new Date(PROFILE.birthday)) / (365.25 * 24 * 3600 * 1000));

/* ===== idioma ===== */
const LANGS = ["pt", "en"];
function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  try { const saved = localStorage.getItem("lang"); if (LANGS.includes(saved)) return saved; } catch (e) {}
  return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
}
let LANG = detectLang();
const L = () => CONTENT[LANG];
const U = () => CONTENT[LANG].ui;

/* ===== arquivos ===== */
const FILES = [
  { id: "home", lang: "TypeScript JSX", icon: ["devicon-react-original", "#61dafb"], render: renderHome },
  { id: "sobre", lang: "Markdown", icon: ["devicon-markdown-original", "#519aba"], render: renderSobre },
  { id: "experiencia", lang: "JSON", icon: ["devicon-json-plain", "#cbcb41"], render: renderExperiencia },
  { id: "projetos", lang: "Swift", icon: ["devicon-swift-plain", "#f05138"], render: renderProjetos },
  { id: "stack", lang: "Dart", icon: ["devicon-dart-plain", "#00b4ab"], render: renderStack },
  { id: "formacao", lang: "YAML", icon: ["devicon-yaml-plain", "#cb6fd6"], render: renderFormacao },
  { id: "contato", lang: "CSS", icon: ["devicon-css3-plain", "#42a5f5"], render: renderContato },
  { id: "readme", lang: "Markdown", icon: ["devicon-markdown-original", "#75beff"], render: renderReadme },
];
const byId = Object.fromEntries(FILES.map((x) => [x.id, x]));
const fname = (id) => L().files[id];
const slug = (id, lang = LANG) => CONTENT[lang].files[id].split(".")[0].toLowerCase();
/* aceita #about e #sobre, #projects e #projetos… */
function idFromSlug(sl) {
  sl = (sl || "").toLowerCase();
  for (const lg of LANGS) for (const x of FILES) if (slug(x.id, lg) === sl || x.id === sl) return x.id;
  return "home";
}
const iconHTML = (file) => `<i class="ficon ${file.icon[0]}" style="color:${file.icon[1]}"></i>`;
const LANG_ICONS = {
  Flutter: ["devicon-flutter-plain", "#42a5f5"], Swift: ["devicon-swift-plain", "#f05138"],
  Python: ["devicon-python-plain", "#ffd43b"], C: ["devicon-c-plain", "#659ad2"],
  "C#": ["devicon-csharp-plain", "#a179dc"], IA: ["devicon-jupyter-plain", "#f37626"], AI: ["devicon-jupyter-plain", "#f37626"],
};
const langIcon = (tag) => (LANG_ICONS[tag] ? `<i class="${LANG_ICONS[tag][0]}" style="color:${LANG_ICONS[tag][1]}"></i>` : "");

/* ===== renderizadores ===== */
const HERO_LANGS = ["Flutter", "Dart", "Swift", "Kotlin", "Firebase", "Datadog", "CI/CD", "Claude Code & MCPs"];

function renderHome() {
  const u = U();
  return `
  <div class="welcome">
    <div class="welcome-hero">
      <img class="avatar" src="${PROFILE.avatar}" alt="${esc(PROFILE.name)}" width="132" height="132" onerror="this.style.opacity=0" />
      <div>
        <p class="c">${esc(u.hello)}</p>
        <h1>${esc(PROFILE.name)}</h1>
        <p class="role"><span class="k">const</span> <span class="v">role</span> <span class="p">=</span> <span class="s">"${esc(u.roleLine)}"</span><span class="p">;</span></p>
        <p class="muted">${esc(u.intro)}</p>
        <div class="hero-links">
          <a class="btn primary" href="${PROFILE.links.linkedin}" target="_blank" rel="noopener"><i class="devicon-linkedin-plain"></i> LinkedIn</a>
          <a class="btn" href="${PROFILE.links.github}" target="_blank" rel="noopener"><i class="devicon-github-original"></i> GitHub</a>
        </div>
        <div class="hero-langs" aria-label="Stack">
          ${HERO_LANGS.map((nm) => `<i class="${STACK_ICONS[nm][0]}" style="color:${STACK_ICONS[nm][1]}" title="${esc(nm)}"></i>`).join("")}
        </div>
      </div>
    </div>
    <div class="welcome-grid">
      <div>
        <h3>${esc(u.start)}</h3>
        <ul class="wl">
          ${u.startLinks.map(([id, label]) => `<li><a href="#${slug(id)}">${iconHTML(byId[id])} ${esc(label)}</a></li>`).join("")}
        </ul>
        <h3>${esc(u.recent)}</h3>
        <ul class="wl recent">
          ${u.recentItems.map(([a, b]) => `<li><span>${esc(a)}</span> <span class="muted">${esc(b)}</span></li>`).join("")}
        </ul>
      </div>
      <div>
        <h3>${esc(u.numbers)}</h3>
        <div class="stats">
          ${u.stats.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}
        </div>
        <h3>${esc(u.tip)}</h3>
        <p class="muted small">${u.tipText}</p>
      </div>
    </div>
  </div>`;
}

function renderSobre() {
  const a = L().about;
  const out = [h(a.title), "", c("> ") + v(a.tagline), ""];
  a.intro.forEach((par) => out.push(esc(par), ""));
  a.sections.forEach(([title, items]) => {
    out.push(h(title), "");
    items.forEach((it) => out.push(p("- ") + esc(it)));
    out.push("");
  });
  out.push(h(a.volunteerTitle), "");
  a.volunteer.forEach(([name, rest]) => out.push(p("- ") + k(`**${name}**`) + " " + esc(rest)));
  return `<div class="split"><div class="split-code">${code(out)}</div><aside class="split-side">${renderSkills()}</aside></div>`;
}

/* ===== linguagens e softwares (estilo gist) ===== */
const SVG_ICONS = {
  miro: '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="currentColor"/><path d="M7 6h2.6l1.8 4L9.3 6h2.6l1.9 4.3L11.7 6h2.6l3 12h-2.6L11.7 18 9 18 6.4 18Z" fill="#050038"/></svg>',
  codex: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m7 9 3 3-3 3M12 15.5h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const skillIcon = (icon, color) =>
  icon.startsWith("svg:")
    ? `<span class="sk-ico" style="color:${color}">${SVG_ICONS[icon.slice(4)]}</span>`
    : `<span class="sk-ico"><i class="${icon}" style="color:${color}"></i></span>`;

function gist(title, sub, items, countLabel) {
  const u = U();
  const used = items.filter((x) => x[3]).length;
  return `
  <p class="c gist-title">${esc(title)}</p>
  <section class="gist">
    <header class="gist-head">
      <img src="${PROFILE.avatar}" alt="" width="40" height="40" onerror="this.style.opacity=0" />
      <div><a class="gist-user" href="${PROFILE.links.github}" target="_blank" rel="noopener">@anathayna</a>
        <small>${esc(sub)} · ${items.length} ${esc(u.skillsItems)}</small></div>
      <div class="gist-meta"><a href="#${slug("stack")}">💬 ${esc(u.details)}</a><span>★ ${used} ${esc(countLabel)}</span></div>
    </header>
    <ul class="gist-grid">
      ${items.map(([name, icon, color, on]) => `
        <li class="${on ? "" : "off"}"><span class="chk ${on ? "on" : ""}" aria-hidden="true"></span>${skillIcon(icon, color)}<span>${esc(name)}</span></li>`).join("")}
    </ul>
  </section>`;
}

function renderSkills() {
  const u = U();
  return gist(u.skillsLangTitle, u.skillsLangSub, SKILLS.languages, u.skillsInProd) +
    `<p class="muted small gist-legend">${esc(u.skillsLegend)}</p>` +
    gist(u.skillsToolsTitle, u.skillsToolsSub, SKILLS.tools, u.skillsInUse);
}

function renderExperiencia() {
  const exp = L().experience, K = L().expKeys;
  const out = [p("[")];
  exp.forEach((e, i) => {
    out.push(I(1) + p("{"));
    out.push(I(2) + v(`"${K[0]}"`) + p(": ") + s(`"${e.company}"`) + p(","));
    out.push(I(2) + v(`"${K[1]}"`) + p(": ") + s(`"${e.role}"`) + p(","));
    out.push(I(2) + v(`"${K[2]}"`) + p(": ") + s(`"${e.period}"`) + p(","));
    out.push(I(2) + v(`"${K[3]}"`) + p(": ") + s(`"${e.summary}"`) + p(","));
    if (e.highlights.length) {
      out.push(I(2) + v(`"${K[4]}"`) + p(": ["));
      e.highlights.forEach((x, j) => out.push(I(3) + s(`"${x}"`) + (j < e.highlights.length - 1 ? p(",") : "")));
      out.push(I(2) + p("],"));
    }
    out.push(I(2) + v(`"${K[5]}"`) + p(": [") + e.stack.map((x) => s(`"${x}"`)).join(p(", ")) + p("]"));
    out.push(I(1) + p(i < exp.length - 1 ? "}," : "}"));
  });
  out.push(p("]"));
  return code(out);
}

function renderProjetos() {
  const pr = L().projects, u = U();
  const head = code([
    k("import") + " " + t("Foundation"),
    "",
    c(u.projectsComment),
    k("struct") + " " + t("Project") + p(": ") + t("Identifiable") + p(" {"),
    I(1) + k("let") + " " + v("name") + p(": ") + t("String"),
    I(1) + k("let") + " " + v("stack") + p(": [") + t("String") + p("]"),
    p("}"),
    "",
    k("let") + " " + v("projects") + p(": [") + t("Project") + p("] = ") + f("load") + p("() ") + c(`// ${pr.length} ${u.items} ↓`),
  ]);
  const cards = pr.map(
    (x) => `
    <article class="card">
      <div class="card-top"><span class="pill">${langIcon(x.tag)} ${esc(x.tag)}</span></div>
      <h3>${esc(x.name)}</h3>
      <p>${esc(x.desc)}</p>
      <div class="chips">${x.tech.map((y) => `<span>${esc(y)}</span>`).join("")}</div>
    </article>`
  ).join("");
  return head + `<div class="cards">${cards}</div>`;
}

function renderStack() {
  const u = U();
  const out = [c(u.stackComment), k("const") + " " + v("stack") + p(" = <") + t("String") + p(", ") + t("String") + p(">{")];
  Object.entries(L().stack).forEach(([name, [, desc]]) => out.push(I(1) + s(`'${name}'`) + p(": ") + s(`'${desc}'`) + p(",")));
  out.push(p("};"), "", t("void") + " " + f("main") + p("() {"), I(1) + f("print") + p("(") + s(`'${u.stackPrint}'`) + p(");"), p("}"));
  return code(out);
}

function renderFormacao() {
  const out = [];
  const val = (x) => (/^\d{4} – \d{4}$/.test(x) ? n(x.slice(0, 4)) + p(" – ") + n(x.slice(-4)) : s(x));
  L().education.forEach(([section, entries], i) => {
    if (i) out.push("");
    out.push(v(section) + p(":"));
    entries.forEach(([key, value]) => {
      if (Array.isArray(value)) {
        if (key) out.push(I(1) + v(key) + p(":"));
        value.forEach((it) => out.push(I(key ? 2 : 1) + p("- ") + s(it)));
      } else out.push(I(1) + v(key) + p(": ") + val(value));
    });
  });
  return code(out);
}

function renderContato() {
  const u = U();
  const out = [c(u.contactComment), ""];
  Object.entries(PROFILE.links).forEach(([name, url]) => {
    out.push(t(`.${name}`) + p(" {"), I(1) + v("link") + p(": ") + f("url") + p("(") + ln(url) + p(");"), p("}"), "");
  });
  out.push(t(".status") + p(" {"));
  out.push(I(1) + v("availability") + p(": ") + n(u.availability) + p(";"));
  out.push(I(1) + v("location") + p(": ") + s(`"${L().location}"`) + p(";"));
  out.push(p("}"));
  return code(out);
}

function renderReadme() {
  return code(
    L().readme.map((line) =>
      line.startsWith("<!--") ? c(line) : line.startsWith("#") ? h(line) : line.startsWith("- ") ? p("- ") + esc(line.slice(2)) : esc(line).replace(/`([^`]+)`/g, '<span class="s">`$1`</span>')
    )
  );
}

/* ===== estado das abas ===== */
let open = ["home"];
let active = "home";

function renderTree() {
  $("#fileTree").innerHTML = FILES.map(
    (x) => `<li><a href="#${slug(x.id)}" data-id="${x.id}" class="${x.id === active ? "on" : ""}">${iconHTML(x)}${esc(fname(x.id))}</a></li>`
  ).join("");
}

function renderTabs() {
  $("#tabs").innerHTML = open
    .map((id) => {
      const x = byId[id];
      return `<div class="tab ${id === active ? "on" : ""}" data-id="${id}">
        ${iconHTML(x)}<span>${esc(fname(id))}</span>
        <button class="tab-x" data-close="${id}" aria-label="× ${esc(fname(id))}">×</button></div>`;
    })
    .join("");
}

function openFile(id, { push = true } = {}) {
  if (!byId[id]) id = "home";
  if (!open.includes(id)) open.push(id);
  active = id;
  const x = byId[id];
  $("#editor").innerHTML = x.render();
  $("#editor").scrollTop = 0;
  $("#breadcrumbs").innerHTML = `ana-thayna <span>›</span> ${iconHTML(x)} ${esc(fname(id))}`;
  $("#sbLang").textContent = x.lang;
  document.title = `${fname(id)} — ana-thayna`;
  renderTabs();
  renderTree();
  if (push && location.hash !== "#" + slug(id)) {
    try { history.replaceState(null, "", "#" + slug(id)); } catch (e) {}
  }
  if (window.innerWidth < 760) document.body.classList.remove("sidebar-open");
}

function closeFile(id) {
  const i = open.indexOf(id);
  open.splice(i, 1);
  if (!open.length) open = ["home"];
  if (active === id) openFile(open[Math.max(0, i - 1)]);
  else renderTabs();
}

/* ===== painéis laterais ===== */
function showPanel(name) {
  const btn = $(`.act[data-panel="${name}"]`);
  const mobile = window.innerWidth < 760;
  if (btn.classList.contains("active")) {
    document.body.classList.toggle(mobile ? "sidebar-open" : "sidebar-closed");
    return;
  }
  $$(".act[data-panel]").forEach((b) => b.classList.toggle("active", b === btn));
  $$(".panel").forEach((pn) => pn.classList.toggle("active", pn.id === "panel-" + name));
  document.body.classList.remove("sidebar-closed");
  if (mobile) document.body.classList.add("sidebar-open");
  if (name === "search") setTimeout(() => $("#searchInput").focus(), 50);
}

function buildExtensions() {
  $("#extList").innerHTML = Object.entries(L().stack).map(([name, [by, desc]]) => {
    const [icon, color] = STACK_ICONS[name] || [null, "#888"];
    return `<li><span class="ext-ico" style="color:${color}">${icon ? `<i class="${icon}"></i>` : esc(name[0])}</span>
      <div><b>${esc(name)}</b><small>${esc(desc)}</small><em>${esc(by)}</em></div></li>`;
  }).join("");
}

function buildCommits() {
  $("#commitList").innerHTML = U().commits
    .map(([type, msg, y]) => `<li><span class="dot"></span><div><b class="ct-${type}">${type}:</b> ${esc(msg)}<small>${y}</small></div></li>`)
    .join("");
}

/* ===== textos fixos da interface ===== */
function applyUI() {
  const u = U();
  document.documentElement.lang = LANG === "pt" ? "pt-BR" : "en";
  $(".menu").innerHTML = u.menu.map((m, i) => `<span class="${i >= 4 ? "hide-sm" : ""}">${esc(m)}</span>`).join("");
  $$("[data-i18n]").forEach((el) => (el.textContent = u[el.dataset.i18n]));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = u[el.dataset.i18nPh]));
  $$(".term-tabs > span").forEach((el, i) => (el.textContent = u.termTabs[i]));
  $("#langBtn").textContent = LANG === "pt" ? "🌐 EN" : "🌐 PT";
  $("#langBtn").title = LANG === "pt" ? "Switch to English" : "Mudar para português";
}

function setLang(lg) {
  if (!LANGS.includes(lg)) return;
  LANG = lg;
  try { localStorage.setItem("lang", lg); } catch (e) {}
  try {
    const url = new URL(location.href);
    url.searchParams.set("lang", lg);
    url.hash = slug(active);
    history.replaceState(null, "", url);
  } catch (e) {}
  applyUI();
  buildExtensions();
  buildCommits();
  indexFiles();
  openFile(active, { push: false });
  doSearch($("#searchInput").value);
  document.dispatchEvent(new Event("langchange"));
}

/* ===== pesquisa ===== */
const plain = {};
function indexFiles() {
  const tmp = document.createElement("div");
  FILES.forEach((x) => {
    tmp.innerHTML = x.render();
    plain[x.id] = tmp.textContent.replace(/\s+/g, " ");
  });
}
function doSearch(q) {
  const out = $("#searchResults");
  q = q.trim();
  if (q.length < 2) return (out.innerHTML = `<p class="muted small">${esc(U().searchMin)}</p>`);
  const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  let html = "", total = 0;
  FILES.forEach((x) => {
    const txt = plain[x.id];
    const hits = [...txt.matchAll(re)].slice(0, 4);
    if (!hits.length) return;
    total += hits.length;
    html += `<div class="sr-file">${iconHTML(x)}${esc(fname(x.id))} <span class="badge">${hits.length}</span></div>`;
    hits.forEach((m) => {
      const a = Math.max(0, m.index - 24), b = Math.min(txt.length, m.index + m[0].length + 30);
      const snip = esc(txt.slice(a, m.index)) + `<mark>${esc(m[0])}</mark>` + esc(txt.slice(m.index + m[0].length, b));
      html += `<a class="sr-hit" href="#${slug(x.id)}">…${snip}…</a>`;
    });
  });
  out.innerHTML = total ? html : `<p class="muted small">${esc(U().noResults)}</p>`;
}

/* ===== terminal ===== */
const termOut = () => $("#termOut");
function print(html) {
  termOut().insertAdjacentHTML("beforeend", `<div>${html}</div>`);
  $("#termBody").scrollTop = 1e9;
}
const COMMANDS = {
  help: () => print(U().help),
  whoami: () => print(`${esc(PROFILE.name)} — ${esc(L().role)} · ${esc(L().location)}`),
  ls: (arg) => print(
    (arg && arg.includes("a") ? `<a href="kerokero/" class="secret-link">.kerokero/</a>&nbsp;&nbsp;` : "") +
    FILES.map((x) => `<a href="#${slug(x.id)}" style="color:${x.icon[1]}">${esc(fname(x.id))}</a>`).join("&nbsp;&nbsp;")),
  cd: (arg) => (/^\.?\/?\.?kerokero\/?$/i.test(arg || "") ? goSecret() : print(`<span class="err">cd: ${esc(arg || "")}: ${esc(U().fileNotFound)}</span>`)),
  open: (arg) => {
    arg = (arg || "").toLowerCase();
    const x = arg && FILES.find((y) => LANGS.some((lg) => CONTENT[lg].files[y.id].toLowerCase().startsWith(arg)) || y.id === arg);
    if (!x) return print(`<span class="err">${esc(U().fileNotFound)}: ${esc(arg)}</span>`);
    openFile(x.id);
    print(`${esc(U().opening)} ${esc(fname(x.id))}…`);
  },
  cat: (a) => COMMANDS.open(a),
  contato: () =>
    print(Object.entries(PROFILE.links).map(([nm, u]) => `<a href="${u}" target="_blank" rel="noopener">${nm}</a>`).join(" · ")),
  stack: () => print(Object.keys(L().stack).join(" · ")),
  tema: () => toggleTheme(),
  date: () => print(new Date().toLocaleString(LANG === "pt" ? "pt-BR" : "en-US")),
  clear: () => (termOut().innerHTML = ""),
  lang: (a) => {
    const lg = LANGS.includes(a) ? a : LANG === "pt" ? "en" : "pt";
    setLang(lg);
    print(lg === "pt" ? "idioma: português 🇧🇷" : "language: English 🇺🇸");
  },
  sudo: (a) =>
    print(a && a.includes("hire") ? `${esc(U().sudoOk)} <a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a> 💜` : esc(U().sudoNo)),
};
COMMANDS["./kerokero"] = () => goSecret();
COMMANDS.contact = COMMANDS.contato;

/* ===== 🐸 segredo: ls -a · cd .kerokero · código Konami · zerar o snake ===== */
function goSecret() {
  print(LANG === "pt" ? "🐸 kero kero… abrindo o segredo" : "🐸 ribbit… opening the secret");
  setTimeout(() => (location.href = "kerokero/"), 700);
}
window.goSecret = goSecret;
{
  const code = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  let pos = 0;
  document.addEventListener("keydown", (e) => {
    if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) return;
    pos = (e.key || "").toLowerCase() === code[pos] ? pos + 1 : (e.key || "").toLowerCase() === code[0] ? 1 : 0;
    if (pos === code.length) { pos = 0; goSecret(); }
  });
}
COMMANDS.theme = COMMANDS.tema;
COMMANDS.idioma = COMMANDS.lang;

function runCommand(raw) {
  const line = raw.trim();
  print(`<span class="prompt">ana@thayna</span> <span class="path">~/portfolio</span> $ ${esc(line)}`);
  if (!line) return;
  const [cmd, ...rest] = line.split(/\s+/);
  const fn = COMMANDS[cmd.toLowerCase()];
  fn ? fn(rest.join(" ")) : print(`<span class="err">${esc(U().notFound)}: ${esc(cmd)}</span> — help`);
}

/* ===== tema ===== */
const THEMES = ["stars", "dark", "light"]; /* o primeiro é o padrão */
function setTheme(th) {
  document.body.dataset.theme = th;
  try { localStorage.setItem("theme-v2", th); } catch (e) {}
}
function toggleTheme() {
  const next = THEMES[(THEMES.indexOf(document.body.dataset.theme) + 1) % THEMES.length];
  setTheme(next);
  print(`${esc(U().theme)}: ${esc(U().themeNames[next])}`);
}

/* ===== paleta de comandos ===== */
let palItems = [], palSel = 0;
function paletteItems(q) {
  const u = U();
  if (q.startsWith(">")) {
    const qq = q.slice(1).trim().toLowerCase();
    const cmds = [
      { label: u.cmdLang, run: () => setLang(LANG === "pt" ? "en" : "pt") },
      ...THEMES.map((th) => ({ label: `${u.cmdTheme}: ${u.themeNames[th]}`, run: () => setTheme(th) })),
      { label: u.cmdTerminal, run: () => document.body.classList.toggle("term-hidden") },
      { label: u.cmdGithub, run: () => window.open(PROFILE.links.github, "_blank") },
      { label: u.cmdLinkedin, run: () => window.open(PROFILE.links.linkedin, "_blank") },
    ];
    return cmds.filter((x) => x.label.toLowerCase().includes(qq));
  }
  return FILES.filter((x) => fname(x.id).toLowerCase().includes(q.toLowerCase())).map((x) => ({
    label: `${iconHTML(x)}${esc(fname(x.id))}`, html: true, run: () => openFile(x.id),
  }));
}
function renderPalette() {
  palItems = paletteItems($("#paletteInput").value);
  palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
  $("#paletteList").innerHTML =
    palItems.map((x, i) => `<li class="${i === palSel ? "on" : ""}" data-i="${i}">${x.html ? x.label : esc(x.label)}</li>`).join("") ||
    `<li class="muted">${esc(U().noResults)}</li>`;
}
function openPalette(prefix = "") {
  $("#palette").hidden = false;
  $("#paletteInput").value = prefix;
  palSel = 0;
  renderPalette();
  $("#paletteInput").focus();
}
function closePalette() { $("#palette").hidden = true; }
function runPalette(i) {
  const it = palItems[i];
  closePalette();
  if (it) it.run();
}

/* ===== eventos ===== */
document.addEventListener("click", (e) => {
  const close = e.target.closest("[data-close]");
  if (close) { e.preventDefault(); e.stopPropagation(); return closeFile(close.dataset.close); }
  const tab = e.target.closest(".tab");
  if (tab) return openFile(tab.dataset.id);
  const link = e.target.closest('a[href^="#"]');
  if (link) { e.preventDefault(); return openFile(idFromSlug(link.getAttribute("href").slice(1))); }
  const act = e.target.closest(".act[data-panel]");
  if (act) return showPanel(act.dataset.panel);
  const li = e.target.closest("#paletteList li[data-i]");
  if (li) return runPalette(+li.dataset.i);
  if (e.target.id === "palette") closePalette();
});

$("#themeBtn").addEventListener("click", toggleTheme);
$("#langBtn").addEventListener("click", () => setLang(LANG === "pt" ? "en" : "pt"));
$("#openPalette").addEventListener("click", () => openPalette());
$("#termToggle").addEventListener("click", () => document.body.classList.toggle("term-hidden"));
$("#searchInput").addEventListener("input", (e) => doSearch(e.target.value));
$("#termInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") { runCommand(e.target.value); e.target.value = ""; }
});
$("#paletteInput").addEventListener("input", () => { palSel = 0; renderPalette(); });
$("#paletteInput").addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { palSel = Math.min(palSel + 1, palItems.length - 1); renderPalette(); e.preventDefault(); }
  if (e.key === "ArrowUp") { palSel = Math.max(palSel - 1, 0); renderPalette(); e.preventDefault(); }
  if (e.key === "Enter") runPalette(palSel);
  if (e.key === "Escape") closePalette();
});
document.addEventListener("keydown", (e) => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.shiftKey && e.key.toLowerCase() === "p") { e.preventDefault(); openPalette(">"); }
  else if (mod && e.key.toLowerCase() === "p") { e.preventDefault(); openPalette(); }
  else if (mod && e.shiftKey && e.key.toLowerCase() === "f") { e.preventDefault(); showPanel("search"); }
  else if (mod && e.key === "`") { e.preventDefault(); document.body.classList.toggle("term-hidden"); }
  else if (mod && !e.shiftKey && e.key.toLowerCase() === "b") { e.preventDefault(); toggleLeft(); }
  else if (mod && !e.shiftKey && e.key.toLowerCase() === "j") { e.preventDefault(); document.body.classList.toggle("term-hidden"); }
  else if (e.key === "Escape") closePalette();
});

/* ===== botões de layout (barra lateral · terminal · mini game) ===== */
const isMobile = () => window.innerWidth < 760;
function toggleLeft() {
  document.body.classList.toggle(isMobile() ? "sidebar-open" : "sidebar-closed");
  if (isMobile() && document.body.classList.contains("sidebar-open")) document.body.classList.add("game-hidden");
}
function toggleRight() {
  document.body.classList.toggle("game-hidden");
  if (isMobile() && !document.body.classList.contains("game-hidden")) document.body.classList.remove("sidebar-open");
}
function syncLayout() {
  const b = document.body.classList;
  const state = {
    layLeft: isMobile() ? b.contains("sidebar-open") : !b.contains("sidebar-closed"),
    layBottom: !b.contains("term-hidden"),
    layRight: !b.contains("game-hidden"),
  };
  Object.entries(state).forEach(([id, on]) => {
    $("#" + id).classList.toggle("on", on);
    $("#" + id).setAttribute("aria-pressed", on);
  });
  document.dispatchEvent(new CustomEvent("layoutchange", { detail: state }));
}
$("#layLeft").addEventListener("click", toggleLeft);
$("#layBottom").addEventListener("click", () => document.body.classList.toggle("term-hidden"));
$("#layRight").addEventListener("click", toggleRight);
new MutationObserver(syncLayout).observe(document.body, { attributes: true, attributeFilter: ["class"] });
window.addEventListener("resize", syncLayout);
window.addEventListener("hashchange", () => openFile(idFromSlug(location.hash.slice(1)), { push: false }));

/* ===== início ===== */
if ($("#age")) $("#age").textContent = age;
try { const th = localStorage.getItem("theme-v2"); if (THEMES.includes(th)) document.body.dataset.theme = th; } catch (e) {}
if (window.innerWidth < 760) document.body.classList.add("term-hidden");
if (window.innerWidth < 1200) document.body.classList.add("game-hidden");
syncLayout();
applyUI();
buildExtensions();
buildCommits();
indexFiles();
openFile(idFromSlug(location.hash.slice(1)), { push: false });
print(U().welcome);
