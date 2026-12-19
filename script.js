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

/* ===== arquivos ===== */
const FILES = [
  { id: "home", name: "home.tsx", lang: "TypeScript JSX", icon: ["devicon-react-original", "#61dafb"], render: renderHome },
  { id: "sobre", name: "sobre.md", lang: "Markdown", icon: ["devicon-markdown-original", "#519aba"], render: renderSobre },
  { id: "experiencia", name: "experiencia.json", lang: "JSON", icon: ["devicon-json-plain", "#cbcb41"], render: renderExperiencia },
  { id: "projetos", name: "projetos.swift", lang: "Swift", icon: ["devicon-swift-plain", "#f05138"], render: renderProjetos },
  { id: "stack", name: "stack.dart", lang: "Dart", icon: ["devicon-dart-plain", "#00b4ab"], render: renderStack },
  { id: "formacao", name: "formacao.yml", lang: "YAML", icon: ["devicon-yaml-plain", "#cb6fd6"], render: renderFormacao },
  { id: "contato", name: "contato.css", lang: "CSS", icon: ["devicon-css3-plain", "#42a5f5"], render: renderContato },
  { id: "readme", name: "README.md", lang: "Markdown", icon: ["devicon-markdown-original", "#75beff"], render: renderReadme },
];
const byId = Object.fromEntries(FILES.map((x) => [x.id, x]));
const iconHTML = (file) => `<i class="ficon ${file.icon[0]}" style="color:${file.icon[1]}"></i>`;
const LANG_ICONS = {
  Flutter: ["devicon-flutter-plain", "#42a5f5"], Swift: ["devicon-swift-plain", "#f05138"],
  Python: ["devicon-python-plain", "#ffd43b"], C: ["devicon-c-plain", "#659ad2"],
  "C#": ["devicon-csharp-plain", "#a179dc"], IA: ["devicon-jupyter-plain", "#f37626"],
};
const langIcon = (tag) => (LANG_ICONS[tag] ? `<i class="${LANG_ICONS[tag][0]}" style="color:${LANG_ICONS[tag][1]}"></i>` : "");

/* ===== renderizadores ===== */
const HERO_LANGS = [
  ["devicon-flutter-plain", "#42a5f5", "Flutter"], ["devicon-dart-plain", "#00b4ab", "Dart"],
  ["devicon-swift-plain", "#f05138", "Swift"], ["devicon-kotlin-plain", "#a97bff", "Kotlin"],
  ["devicon-firebase-plain", "#ffca28", "Firebase"], ["devicon-datadog-plain", "#9e6bdc", "Datadog"],
  ["devicon-githubactions-plain", "#4fc1ff", "CI/CD"], ["devicon-claude-plain", "#d97757", "Claude Code"],
];
function renderHome() {
  return `
  <div class="welcome">
    <div class="welcome-hero">
      <img class="avatar" src="${PROFILE.avatar}" alt="Foto de Ana Thayna" width="132" height="132" onerror="this.style.opacity=0" />
      <div>
        <p class="c">// olá, mundo! 🌻</p>
        <h1>${esc(PROFILE.name)}</h1>
        <p class="role"><span class="k">const</span> <span class="v">role</span> <span class="p">=</span> <span class="s">"Mobile Developer · Flutter &amp; iOS"</span><span class="p">;</span></p>
        <p class="muted">7 anos criando apps nativos e multiplataforma usados por milhões de pessoas.</p>
        <div class="hero-links">
          <a class="btn primary" href="${PROFILE.links.linkedin}" target="_blank" rel="noopener"><i class="devicon-linkedin-plain"></i> LinkedIn</a>
          <a class="btn" href="${PROFILE.links.github}" target="_blank" rel="noopener"><i class="devicon-github-original"></i> GitHub</a>
        </div>
        <div class="hero-langs" aria-label="Linguagens">
          ${HERO_LANGS.map(([cls, col, name]) => `<i class="${cls}" style="color:${col}" title="${name}"></i>`).join("")}
        </div>
      </div>
    </div>
    <div class="welcome-grid">
      <div>
        <h3>Começar</h3>
        <ul class="wl">
          <li><a href="#projetos">${iconHTML(byId.projetos)} Ver projetos</a></li>
          <li><a href="#experiencia">${iconHTML(byId.experiencia)} Experiência</a></li>
          <li><a href="#sobre">${iconHTML(byId.sobre)} Sobre mim</a></li>
          <li><a href="#contato">${iconHTML(byId.contato)} Falar comigo</a></li>
        </ul>
        <h3>Recentes</h3>
        <ul class="wl recent">
          <li><span>TotalPass</span> <span class="muted">~/2025/mobile-dev-pleno</span></li>
          <li><span>enjoei</span> <span class="muted">~/2020-2025/ios</span></li>
          <li><span>Senac</span> <span class="muted">~/ciencia-da-computacao</span></li>
        </ul>
      </div>
      <div>
        <h3>Em números</h3>
        <div class="stats">
          <div><b>2M+</b><span>usuários ativos no app que desenvolvo</span></div>
          <div><b>80+</b><span>entregas em produção na TotalPass</span></div>
          <div><b>7</b><span>anos de mobile</span></div>
        </div>
        <h3>Dica</h3>
        <p class="muted small">Use <kbd>Ctrl</kbd>+<kbd>P</kbd> para abrir arquivos e digite <code>help</code> no terminal.</p>
      </div>
    </div>
  </div>`;
}

function renderSobre() {
  const H = (x) => h(x);
  return code([
    H("# Olá, eu sou a Ana 👋"),
    "",
    c("> ") + v("Mobile Developer · Flutter & iOS (Swift) · São Paulo, Brasil"),
    "",
    "Sou desenvolvedora mobile com 7 anos de experiência em apps nativos iOS (Swift) e multiplataforma (Flutter/Dart), usados por milhões de pessoas.",
    "",
    "Hoje desenvolvo de ponta a ponta um app com mais de 2 milhões de usuários ativos, com foco em engajamento e retenção. Antes, atuei em fluxos centrais de um e-commerce com mais de 180 mil usuários ativos.",
    "",
    H("## Além do código"),
    "",
    p("- ") + "Participo das decisões de produto e de arquitetura: análises de impacto, métricas e documentação",
    p("- ") + "Trabalho perto de design, produto e back-end",
    p("- ") + "Uso IA no dia a dia e na rotina do time (code review automático no CI, ferramentas para agentes), sempre com olhar crítico",
    p("- ") + "Sou formada em Ciência da Computação e estudo ética e segurança em IA",
    "",
    H("## O que me move"),
    "",
    p("- ") + "Multidisciplinaridade e aprender sobre áreas diferentes",
    p("- ") + k("STEAM") + " e o quanto ela pode promover pluralidade e inclusão na tecnologia",
    p("- ") + "design enthusiast · post-it lover 🌻",
    "",
    H("## Voluntariado"),
    "",
    p("- ") + k("**Hamburgada do Bem**") + " (2025) · time de recreação com crianças",
    p("- ") + k("**ICPC · XXIV Maratona de Programação**") + " (2019) · organização e suporte",
    p("- ") + k("**Projeto Transformando Vidas**") + " (2018–2020) · direitos humanos, sustentabilidade e educação",
  ]);
}

function renderExperiencia() {
  const L = [p("[")];
  EXPERIENCE.forEach((e, i) => {
    L.push(I(1) + p("{"));
    L.push(I(2) + v('"empresa"') + p(": ") + s(`"${e.company}"`) + p(","));
    L.push(I(2) + v('"cargo"') + p(": ") + s(`"${e.role}"`) + p(","));
    L.push(I(2) + v('"periodo"') + p(": ") + s(`"${e.period}"`) + p(","));
    L.push(I(2) + v('"resumo"') + p(": ") + s(`"${e.summary}"`) + p(","));
    if (e.highlights.length) {
      L.push(I(2) + v('"destaques"') + p(": ["));
      e.highlights.forEach((x, j) => L.push(I(3) + s(`"${x}"`) + (j < e.highlights.length - 1 ? p(",") : "")));
      L.push(I(2) + p("],"));
    }
    L.push(I(2) + v('"stack"') + p(": [") + e.stack.map((x) => s(`"${x}"`)).join(p(", ")) + p("]"));
    L.push(I(1) + p(i < EXPERIENCE.length - 1 ? "}," : "}"));
  });
  L.push(p("]"));
  return code(L);
}

function renderProjetos() {
  const head = code([
    k("import") + " " + t("Foundation"),
    "",
    c("/// Alguns projetos que construí — no trabalho e na faculdade."),
    k("struct") + " " + t("Projeto") + p(": ") + t("Identifiable") + p(" {"),
    I(1) + k("let") + " " + v("nome") + p(": ") + t("String"),
    I(1) + k("let") + " " + v("stack") + p(": [") + t("String") + p("]"),
    p("}"),
    "",
    k("let") + " " + v("projetos") + p(": [") + t("Projeto") + p("] = ") + f("carregar") + p("() ") + c(`// ${PROJECTS.length} itens ↓`),
  ]);
  const cards = PROJECTS.map(
    (pr) => `
    <article class="card">
      <div class="card-top"><span class="pill">${langIcon(pr.tag)} ${esc(pr.tag)}</span></div>
      <h3>${esc(pr.name)}</h3>
      <p>${esc(pr.desc)}</p>
      <div class="chips">${pr.tech.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
    </article>`
  ).join("");
  return head + `<div class="cards">${cards}</div>`;
}

function renderStack() {
  const L = [
    c("// minha caixa de ferramentas 🧰"),
    k("const") + " " + v("stack") + p(" = <") + t("String") + p(", ") + t("String") + p(">{"),
  ];
  EXTENSIONS.forEach((e) => L.push(I(1) + s(`'${e.name}'`) + p(": ") + s(`'${e.desc}'`) + p(",")));
  L.push(p("};"));
  L.push("");
  L.push(t("void") + " " + f("main") + p("() {"));
  L.push(I(1) + f("print") + p("(") + s("'Sempre aprendendo algo novo ✨'") + p(");"));
  L.push(p("}"));
  return code(L);
}

function renderFormacao() {
  return code([
    v("graduacao") + p(":"),
    I(1) + v("curso") + p(": ") + s("Bacharelado em Ciência da Computação"),
    I(1) + v("instituicao") + p(": ") + s("Centro Universitário Senac"),
    I(1) + v("periodo") + p(": ") + n("2018") + p(" – ") + n("2026"),
    I(1) + v("tcc") + p(": ") + s("Identificação de discurso de ódio em memes com aprendizado multimodal"),
    I(1) + v("projetos_integradores") + p(":"),
    I(2) + p("- ") + s("Jogo educacional 2D de geografia brasileira (C + Allegro 5)"),
    I(2) + p("- ") + s("Jogo de tabuleiro Cartagena com jogador automatizado (C#)"),
    I(2) + p("- ") + s("Extração e visualização de dados do TMDB (Jupyter + JavaScript)"),
    I(2) + p("- ") + s("Computação gráfica (C++)"),
    I(2) + p("- ") + s("Simulação da propagação da COVID-19 (Python + Pygame)"),
    I(2) + p("- ") + s("Aplicações de inteligência artificial"),
    "",
    v("tecnico") + p(":"),
    I(1) + v("curso") + p(": ") + s("Técnico em Informática"),
    I(1) + v("instituicao") + p(": ") + s("Centro Universitário Senac"),
    I(1) + v("periodo") + p(": ") + n("2014") + p(" – ") + n("2016"),
    "",
    v("bolsas") + p(":"),
    I(1) + p("- ") + s("Programa de Bolsas Sociais Senac · Projeto Transformando Vidas"),
    "",
    v("idiomas") + p(":"),
    I(1) + v("portugues") + p(": ") + s("nativo"),
    I(1) + v("ingles") + p(": ") + s("intermediário"),
    I(1) + v("espanhol") + p(": ") + s("básico"),
  ]);
}

function renderContato() {
  const L = [c("/* bora conversar? clique nos links 💌 */"), ""];
  Object.entries(PROFILE.links).forEach(([name, url]) => {
    L.push(t(`.${name}`) + p(" {"));
    L.push(I(1) + v("link") + p(": ") + f("url") + p("(") + ln(url) + p(");"));
    L.push(p("}"));
    L.push("");
  });
  L.push(t(".disponibilidade") + p(" {"));
  L.push(I(1) + v("status") + p(": ") + n("aberta-a-conversas") + p(";"));
  L.push(I(1) + v("local") + p(": ") + s('"São Paulo, Brasil"') + p(";"));
  L.push(p("}"));
  return code(L);
}

function renderReadme() {
  return code([
    h("# ana-thayna"),
    "",
    "Portfólio inspirado no Visual Studio Code. Cada arquivo é uma seção.",
    "",
    h("## Atalhos"),
    "",
    p("- ") + k("Ctrl/⌘ + P") + " · abrir arquivo",
    p("- ") + k("Ctrl/⌘ + Shift + P") + " · paleta de comandos (ex.: trocar tema)",
    p("- ") + k("Ctrl/⌘ + `") + " · mostrar/ocultar terminal",
    p("- ") + k("Ctrl/⌘ + Shift + F") + " · pesquisar em todos os arquivos",
    "",
    h("## Terminal"),
    "",
    "Experimente " + s("`help`") + ", " + s("`whoami`") + ", " + s("`ls`") + ", " + s("`open projetos`") + " e " + s("`sudo hire-ana`") + ".",
    "",
    c("<!-- feito com HTML, CSS e JS puros, hospedado no GitHub Pages -->"),
  ]);
}

/* ===== estado das abas ===== */
let open = ["home"];
let active = "home";

function renderTree() {
  $("#fileTree").innerHTML = FILES.map(
    (x) => `<li><a href="#${x.id}" data-id="${x.id}" class="${x.id === active ? "on" : ""}">${iconHTML(x)}${esc(x.name)}</a></li>`
  ).join("");
}

function renderTabs() {
  $("#tabs").innerHTML = open
    .map((id) => {
      const x = byId[id];
      return `<div class="tab ${id === active ? "on" : ""}" data-id="${id}">
        ${iconHTML(x)}<span>${esc(x.name)}</span>
        <button class="tab-x" data-close="${id}" aria-label="Fechar ${esc(x.name)}">×</button></div>`;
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
  $("#breadcrumbs").innerHTML = `ana-thayna <span>›</span> ${iconHTML(x)} ${esc(x.name)}`;
  $("#sbLang").textContent = x.lang;
  document.title = `${x.name} — ana-thayna`;
  renderTabs();
  renderTree();
  if (push && location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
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
  const alreadyActive = btn.classList.contains("active");
  if (alreadyActive) {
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
  $("#extList").innerHTML = EXTENSIONS.map(
    (e) => `<li><span class="ext-ico" style="color:${e.color}">${e.icon ? `<i class="${e.icon}"></i>` : esc(e.name[0])}</span>
      <div><b>${esc(e.name)}</b><small>${esc(e.desc)}</small><em>${esc(e.by)}</em></div></li>`
  ).join("");
}

function buildCommits() {
  const msgs = [
    ["feat", "TotalPass: Mobile Developer Pleno", "2025"],
    ["feat", "enjoei: promoção para iOS Developer Pleno", "2022"],
    ["feat", "enjoei: iOS Developer Júnior", "2020"],
    ["feat", "enjoei: primeiro estágio iOS", "2020"],
    ["chore", "Sesc: estágio em TI", "2020"],
    ["docs", "Senac: início de Ciência da Computação", "2018"],
    ["chore", "Ecofuturo/Suzano: aprendiz", "2018"],
    ["init", "TomTom: primeiro emprego", "2017"],
  ];
  $("#commitList").innerHTML = msgs
    .map(([type, msg, y]) => `<li><span class="dot"></span><div><b class="ct-${type}">${type}:</b> ${esc(msg)}<small>${y}</small></div></li>`)
    .join("");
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
  if (q.length < 2) return (out.innerHTML = `<p class="muted small">Digite pelo menos 2 letras.</p>`);
  const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  let html = "", total = 0;
  FILES.forEach((x) => {
    const txt = plain[x.id];
    const hits = [...txt.matchAll(re)].slice(0, 4);
    if (!hits.length) return;
    total += hits.length;
    html += `<div class="sr-file">${iconHTML(x)}${esc(x.name)} <span class="badge">${hits.length}</span></div>`;
    hits.forEach((m) => {
      const a = Math.max(0, m.index - 24), b = Math.min(txt.length, m.index + m[0].length + 30);
      const snip = esc(txt.slice(a, m.index)) + `<mark>${esc(m[0])}</mark>` + esc(txt.slice(m.index + m[0].length, b));
      html += `<a class="sr-hit" href="#${x.id}">…${snip}…</a>`;
    });
  });
  out.innerHTML = total ? html : `<p class="muted small">Nenhum resultado.</p>`;
}

/* ===== terminal ===== */
const termOut = () => $("#termOut");
function print(html) {
  termOut().insertAdjacentHTML("beforeend", `<div>${html}</div>`);
  $("#termBody").scrollTop = 1e9;
}
const COMMANDS = {
  help: () =>
    print(`comandos: <b>whoami</b> · <b>ls</b> · <b>open &lt;arquivo&gt;</b> · <b>contato</b> · <b>stack</b> · <b>tema</b> · <b>date</b> · <b>clear</b>`),
  ls: () => print(FILES.map((x) => `<a href="#${x.id}" style="color:${x.icon[1]}">${esc(x.name)}</a>`).join("&nbsp;&nbsp;")),
  open: (arg) => {
    const x = FILES.find((y) => y.id === arg || y.name === arg || y.name.startsWith(arg || "§"));
    if (!x) return print(`<span class="err">arquivo não encontrado: ${esc(arg || "")}</span>`);
    openFile(x.id);
    print(`abrindo ${esc(x.name)}…`);
  },
  cat: (a) => COMMANDS.open(a),
  contato: () =>
    print(Object.entries(PROFILE.links).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" · ")),
  stack: () => print(EXTENSIONS.map((e) => e.name).join(" · ")),
  tema: () => toggleTheme(),
  date: () => print(new Date().toLocaleString("pt-BR")),
  clear: () => (termOut().innerHTML = ""),
  sudo: (a) =>
    print(a && a.includes("hire") ? `✨ permissão concedida! me chama no <a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a> 💜` : "ana não está no arquivo sudoers. este incidente será reportado 🙃"),
};
function runCommand(raw) {
  const line = raw.trim();
  print(`<span class="prompt">ana@thayna</span> <span class="path">~/portfolio</span> $ ${esc(line)}`);
  if (!line) return;
  const [cmd, ...rest] = line.split(/\s+/);
  const fn = COMMANDS[cmd.toLowerCase()];
  fn ? fn(rest.join(" ")) : print(`<span class="err">comando não encontrado: ${esc(cmd)}</span> — digite <b>help</b>`);
}

/* ===== tema ===== */
const THEMES = ["dark", "stars", "light"];
const THEME_NAMES = { dark: "Dark+", stars: "Estrelinhas ✨", light: "Light+" };
function setTheme(th) {
  document.body.dataset.theme = th;
  try { localStorage.setItem("theme", th); } catch (e) {}
}
function toggleTheme() {
  const next = THEMES[(THEMES.indexOf(document.body.dataset.theme) + 1) % THEMES.length];
  setTheme(next);
  print(`tema: ${THEME_NAMES[next]}`);
}

/* ===== paleta de comandos ===== */
let palItems = [], palSel = 0;
function paletteItems(q) {
  if (q.startsWith(">")) {
    const qq = q.slice(1).trim().toLowerCase();
    const cmds = [
      ...THEMES.map((th) => ({ label: `Tema: ${THEME_NAMES[th]}`, run: () => setTheme(th) })),
      { label: "Terminal: mostrar/ocultar", run: () => document.body.classList.toggle("term-hidden") },
      { label: "Abrir GitHub", run: () => window.open(PROFILE.links.github, "_blank") },
      { label: "Abrir LinkedIn", run: () => window.open(PROFILE.links.linkedin, "_blank") },
    ];
    return cmds.filter((x) => x.label.toLowerCase().includes(qq));
  }
  return FILES.filter((x) => x.name.toLowerCase().includes(q.toLowerCase())).map((x) => ({
    label: `${iconHTML(x)}${esc(x.name)}`, html: true, run: () => openFile(x.id),
  }));
}
function renderPalette() {
  palItems = paletteItems($("#paletteInput").value);
  palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
  $("#paletteList").innerHTML =
    palItems.map((x, i) => `<li class="${i === palSel ? "on" : ""}" data-i="${i}">${x.html ? x.label : esc(x.label)}</li>`).join("") ||
    `<li class="muted">Nenhum resultado</li>`;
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
  if (link) { e.preventDefault(); return openFile(link.getAttribute("href").slice(1)); }
  const act = e.target.closest(".act[data-panel]");
  if (act) return showPanel(act.dataset.panel);
  const li = e.target.closest("#paletteList li[data-i]");
  if (li) return runPalette(+li.dataset.i);
  if (e.target.id === "palette") closePalette();
});

$("#themeBtn").addEventListener("click", toggleTheme);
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
  else if (e.key === "Escape") closePalette();
});
window.addEventListener("hashchange", () => openFile(location.hash.slice(1) || "home", { push: false }));

/* ===== início ===== */
if ($("#age")) $("#age").textContent = age;
try { const th = localStorage.getItem("theme"); if (THEMES.includes(th)) document.body.dataset.theme = th; } catch (e) {}
if (window.innerWidth < 760) document.body.classList.add("term-hidden");
buildExtensions();
buildCommits();
indexFiles();
openFile(location.hash.slice(1) || "home", { push: false });
print(`Bem-vinda(o) ao portfólio da Ana 💜 digite <b>help</b> para ver os comandos.`);
