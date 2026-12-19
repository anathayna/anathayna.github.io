/* =========================================================
   🐸 cantinho secreto da Ana — edite os textos em TEXT
   ========================================================= */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const SPOTIFY = "https://open.spotify.com/user/22prktxbbzv476kqemxclmwri";

/* ===== conteúdo (pt / en) ===== */
const TEXT = {
  pt: {
    icPortfolio: "portfolio.exe", icWelcome: "leia-me.txt", icAbout: "sobre_mim.txt", icMusic: "musicas.wmp", icFavs: "favoritos.lnk", icWall: "mural.bmp", icTrash: "lixeira",
    wWelcome: "OLHA QUEM ACHOU O SEGREDO!", hello: "OLÁ!!!!",
    welcome1: "você achou meu cantinho secreto 🐸 aqui não tem currículo nem métricas, só as coisas que eu amo.",
    welcome2: "as janelas dá pra arrastar, minimizar e fechar. os adesivos também dá pra arrastar. fique à vontade!",
    notepad: "Bloco de Notas", mFile: "Arquivo", mEdit: "Editar", mFormat: "Formatar", mHelp: "Ajuda",
    wMusic: "Media Player da Ana", spotify: "ouvir no Spotify ↗", wFavs: "Meus favoritos", wWall: "mural.bmp - Paint",
    start: "iniciar", smPortfolio: "voltar ao portfólio", smLang: "English", smOff: "desligar",
    trashTitle: "Lixeira", trashText: "a lixeira está cheia de bugs antigos 🐛 melhor não abrir.",
    about: [
      ["nome", "Ana Thayna"], ["signo", "libra ♎"], ["mora em", "São Paulo 🇧🇷"], ["flor", "girassol 🌻"],
      ["hobbies", "desenhar ✏️ · dançar 💃"], ["também amo", "jogos de tabuleiro 🎲"],
      ["comidas", "comida japonesa 🍣 · hambúrguer 🍔"], ["personagem", "keroppi 🐸 (o sapinho da turma da hello kitty)"],
      ["coisas", "post-its · estrelinhas ✨"], ["orgulho", "🏳️‍🌈"],
    ],
    tabs: { movies: "Filmes", games: "Jogos", books: "Livros" },
    favs: {
      movies: [["🍃", "Studio Ghibli", "todos, sem exceção"], ["🎃", "O Estranho Mundo de Jack", "um clássico"], ["🐉", "Filmes de fantasia", "quanto mais mágico, melhor"], ["👻", "Filmes de terror", "de preferência com a luz apagada"]],
      games: [["🍄", "Super Mario", ""], ["🗡️", "Hollow Knight", ""], ["🎲", "Jogos de tabuleiro", "sempre topo uma partida"]],
      books: [["🏹", "Jogos Vorazes", "Suzanne Collins"], ["🪞", "A Passa-Espelhos", "Christelle Dabos"]],
    },
    genres: { kpop: "k-pop", emo: "emo", pop: "pop" },
    buttons: ["K-POP STAN", "EMO 4EVER", "POP DIVAS", "GHIBLI LOVER", "TERROR FAN", "FANTASIA!", "GAMER GIRL", "BOARD GAMES", "I ♥ SUSHI", "BURGER TIME", "FROG CLUB", "DESENHISTA", "DANCE BREAK", "LIBRA ♎", "MADE IN BR", "GIRASSOL"],
    blinkies: ["i ♥ meus post-its", "estrelinhas forever ✨", "k-pop + emo = eu", "em construção 🚧"],
    stamps: [["🌻", "girassóis"], ["🐸", "sapinhos"], ["🍣", "sushi"], ["🎲", "tabuleiro"]],
    secret: "SEGREDO!",
  },
  en: {
    icPortfolio: "portfolio.exe", icWelcome: "read-me.txt", icAbout: "about_me.txt", icMusic: "music.wmp", icFavs: "favorites.lnk", icWall: "wall.bmp", icTrash: "recycle bin",
    wWelcome: "LOOK WHO FOUND THE SECRET!", hello: "HELLO!!!!",
    welcome1: "you found my secret corner 🐸 no résumé or metrics here, just the things I love.",
    welcome2: "you can drag, minimize and close the windows. the stickers can be dragged too. make yourself at home!",
    notepad: "Notepad", mFile: "File", mEdit: "Edit", mFormat: "Format", mHelp: "Help",
    wMusic: "Ana's Media Player", spotify: "listen on Spotify ↗", wFavs: "My favorites", wWall: "wall.bmp - Paint",
    start: "start", smPortfolio: "back to portfolio", smLang: "Português", smOff: "turn off",
    trashTitle: "Recycle Bin", trashText: "the recycle bin is full of old bugs 🐛 better not open it.",
    about: [
      ["name", "Ana Thayna"], ["sign", "libra ♎"], ["lives in", "São Paulo 🇧🇷"], ["flower", "sunflower 🌻"],
      ["hobbies", "drawing ✏️ · dancing 💃"], ["also love", "board games 🎲"],
      ["food", "japanese food 🍣 · burgers 🍔"], ["character", "keroppi 🐸 (the little frog from hello kitty's friends)"],
      ["things", "post-its · little stars ✨"], ["pride", "🏳️‍🌈"],
    ],
    tabs: { movies: "Movies", games: "Games", books: "Books" },
    favs: {
      movies: [["🍃", "Studio Ghibli", "all of them, no exceptions"], ["🎃", "The Nightmare Before Christmas", "a classic"], ["🐉", "Fantasy movies", "the more magical, the better"], ["👻", "Horror movies", "preferably with the lights off"]],
      games: [["🍄", "Super Mario", ""], ["🗡️", "Hollow Knight", ""], ["🎲", "Board games", "always up for a match"]],
      books: [["🏹", "The Hunger Games", "Suzanne Collins"], ["🪞", "The Mirror Visitor", "Christelle Dabos"]],
    },
    genres: { kpop: "k-pop", emo: "emo", pop: "pop" },
    buttons: ["K-POP STAN", "EMO 4EVER", "POP DIVAS", "GHIBLI LOVER", "HORROR FAN", "FANTASY!", "GAMER GIRL", "BOARD GAMES", "I ♥ SUSHI", "BURGER TIME", "FROG CLUB", "I DRAW", "DANCE BREAK", "LIBRA ♎", "MADE IN BR", "SUNFLOWER"],
    blinkies: ["i ♥ my post-its", "little stars forever ✨", "k-pop + emo = me", "under construction 🚧"],
    stamps: [["🌻", "sunflowers"], ["🐸", "froggies"], ["🍣", "sushi"], ["🎲", "board games"]],
    secret: "SECRET!",
  },
};

const PLAYLIST = [
  ["BTS", "kpop"], ["TWICE", "kpop"], ["Stray Kids", "kpop"], ["Super Junior", "kpop"],
  ["My Chemical Romance", "emo"], ["Beyoncé", "pop"], ["Lady Gaga", "pop"],
];

/* cores dos botões 88x31 e blinkies */
const PALETTE = [
  ["#ff4fa3", "#7b1fa2"], ["#111", "#c2185b"], ["#ffb300", "#e91e63"], ["#43a047", "#1b5e20"], ["#212121", "#b71c1c"], ["#7e57c2", "#311b92"],
  ["#00bcd4", "#3f51b5"], ["#8d6e63", "#3e2723"], ["#ef5350", "#ffcdd2"], ["#ff9800", "#6d4c41"], ["#66bb6a", "#00695c"], ["#29b6f6", "#0d47a1"],
  ["#ec407a", "#4a148c"], ["#ab47bc", "#ffd54f"], ["#009c3b", "#ffdf00"], ["#fdd835", "#ef6c00"],
];

/* ===== idioma (o mesmo salvo pelo portfólio) ===== */
let LANG = "pt";
try { LANG = localStorage.getItem("lang") || ((navigator.language || "pt").startsWith("pt") ? "pt" : "en"); } catch (e) {}
if (!TEXT[LANG]) LANG = "pt";
const T = () => TEXT[LANG];

function render() {
  const t = T();
  document.documentElement.lang = LANG === "pt" ? "pt-BR" : "en";
  $$("[data-t]").forEach((el) => { if (t[el.dataset.t]) el.textContent = t[el.dataset.t]; });
  $("#langBtn").textContent = LANG === "pt" ? "EN" : "PT";
  $("#spotify").href = SPOTIFY;

  const w = Math.max(...t.about.map(([k]) => k.length)) + 3;
  $("#aboutText").innerHTML = t.about.map(([k, v]) => `<b>${esc(k)}</b> ${".".repeat(w - k.length)} ${esc(v)}`).join("\n");

  const b88 = t.buttons.map((txt, i) => {
    const [a, b] = PALETTE[i % PALETTE.length];
    return `<span class="b88" style="background:linear-gradient(135deg,${a},${b})">${esc(txt)}</span>`;
  });
  $("#welcomeButtons").innerHTML = b88.slice(0, 6).join("");
  $("#wall").innerHTML =
    b88.join("") +
    t.blinkies.map((txt, i) => `<span class="blink ${i % 2 ? "" : "anim"}" style="background:linear-gradient(90deg,${PALETTE[(i * 3) % 16][0]},${PALETTE[(i * 3 + 5) % 16][1]})">${esc(txt)}</span>`).join("") +
    t.stamps.map(([e, txt], i) => `<span class="stamp"><span style="background:${PALETTE[(i * 4 + 2) % 16][0]}">${e}</span><small>${esc(txt)}</small></span>`).join("");

  renderPlaylist();
  renderFavs();
  renderTasks();
  renderStickers();
}

/* ===== player ===== */
let track = 0, playing = true;
function renderPlaylist() {
  $("#playlist").innerHTML = PLAYLIST.map(([name, g], i) =>
    `<li class="${i === track ? "on" : ""}" data-i="${i}"><span>${i + 1}. ${esc(name)}</span><small>${esc(T().genres[g])}</small></li>`).join("");
  $("#nowPlaying").textContent = `♪ ${PLAYLIST[track][0]} ♪ ${PLAYLIST[track][0]} ♪`;
}
function setTrack(i) { track = (i + PLAYLIST.length) % PLAYLIST.length; renderPlaylist(); }
$("#playlist").addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) { setTrack(+li.dataset.i); setPlaying(true); } });
$("#prev").addEventListener("click", () => setTrack(track - 1));
$("#next").addEventListener("click", () => setTrack(track + 1));
function setPlaying(on) { playing = on; $(".player").classList.toggle("paused", !on); $("#play").textContent = on ? "⏸" : "▶"; }
$("#play").addEventListener("click", () => setPlaying(!playing));

/* ===== favoritos (abas) ===== */
let tab = "movies";
function renderFavs() {
  const t = T();
  $("#favTabs").innerHTML = Object.entries(t.tabs).map(([k, label]) => `<button role="tab" aria-selected="${k === tab}" data-tab="${k}">${esc(label)}</button>`).join("");
  $("#favPanel").innerHTML = t.favs[tab].map(([e, name, note]) =>
    `<div class="fav"><span class="e">${e}</span><div><b>${esc(name)}</b>${note ? `<small>${esc(note)}</small>` : ""}</div></div>`).join("");
}
$("#favTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; renderFavs(); } });

/* ===== adesivos (desenhos originais em SVG) ===== */
const SVG = {
  sunflower: `<svg width="86" height="86" viewBox="0 0 100 100">${Array.from({ length: 14 }, (_, i) => `<ellipse cx="50" cy="20" rx="9" ry="20" fill="#ffd21f" stroke="#e8a800" stroke-width="2" transform="rotate(${i * 25.7} 50 50)"/>`).join("")}<circle cx="50" cy="50" r="19" fill="#6b3b12"/><circle cx="50" cy="50" r="13" fill="#4a2508" opacity=".6"/></svg>`,
  star: `<svg width="70" height="70" viewBox="0 0 100 100"><path d="M50 4l13 30 32 3-24 21 7 32-28-17-28 17 7-32L5 37l32-3z" fill="#ffe04d" stroke="#f2a900" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="46" r="4"/><circle cx="60" cy="46" r="4"/><path d="M43 58q7 6 14 0" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  frog: `<svg width="92" height="80" viewBox="0 0 120 104"><ellipse cx="60" cy="96" rx="50" ry="8" fill="#2e7d32" opacity=".5"/><ellipse cx="60" cy="66" rx="46" ry="32" fill="#7cc242" stroke="#3d7a1c" stroke-width="3"/><circle cx="38" cy="38" r="14" fill="#7cc242" stroke="#3d7a1c" stroke-width="3"/><circle cx="82" cy="38" r="14" fill="#7cc242" stroke="#3d7a1c" stroke-width="3"/><circle cx="38" cy="38" r="5"/><circle cx="82" cy="38" r="5"/><path d="M40 70q20 14 40 0" stroke="#3d7a1c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="80" rx="22" ry="12" fill="#c8e6a0"/></svg>`,
  sushi: `<svg width="90" height="60" viewBox="0 0 120 80"><rect x="12" y="34" width="96" height="36" rx="16" fill="#fff" stroke="#ccc" stroke-width="3"/><path d="M8 36q52-38 104 0q-52 14-104 0z" fill="#ff7b4a" stroke="#e05a28" stroke-width="3"/><path d="M30 24l10 10M52 18l8 13M74 18l6 13M94 24l-2 10" stroke="#ffd2bd" stroke-width="4" stroke-linecap="round"/><rect x="52" y="30" width="16" height="42" fill="#1f3b2a"/></svg>`,
  burger: `<svg width="84" height="76" viewBox="0 0 110 100"><path d="M10 46q45-56 90 0z" fill="#f5a742" stroke="#c97a1c" stroke-width="3"/><circle cx="35" cy="30" r="2.5" fill="#fff6d5"/><circle cx="55" cy="22" r="2.5" fill="#fff6d5"/><circle cx="72" cy="32" r="2.5" fill="#fff6d5"/><path d="M6 50q12-8 24 0t24 0t24 0t26 0v6H6z" fill="#69c04a"/><rect x="8" y="56" width="94" height="10" fill="#ffd23f"/><rect x="10" y="64" width="90" height="14" rx="7" fill="#6b3a1f"/><path d="M12 80h86q0 14-14 14H26q-14 0-14-14z" fill="#f5a742" stroke="#c97a1c" stroke-width="3"/></svg>`,
  dice: `<svg width="66" height="66" viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="16" fill="#fff" stroke="#c22" stroke-width="5" transform="rotate(12 50 50)"/><g fill="#c22" transform="rotate(12 50 50)"><circle cx="32" cy="32" r="7"/><circle cx="68" cy="32" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="32" cy="68" r="7"/><circle cx="68" cy="68" r="7"/></g></svg>`,
  cd: `<svg width="130" height="130" viewBox="0 0 100 100"><defs><linearGradient id="cdg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#d9d9e8"/><stop offset=".3" stop-color="#ffd6f6"/><stop offset=".55" stop-color="#bde7ff"/><stop offset=".8" stop-color="#e6ffd1"/><stop offset="1" stop-color="#c9c9d9"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#cdg)" stroke="#999"/><circle cx="50" cy="50" r="30" fill="#fff" opacity=".85"/><circle cx="50" cy="50" r="9" fill="#e9e9f2" stroke="#999"/><circle cx="50" cy="50" r="4" fill="#2b6fd6"/><text x="50" y="32" font-family="Comic Sans MS, cursive" font-size="8" text-anchor="middle" fill="#c2185b">mixtape</text><text x="50" y="72" font-family="Comic Sans MS, cursive" font-size="8" text-anchor="middle" fill="#c2185b">da ana ♥</text></svg>`,
  ghost: `<svg width="64" height="76" viewBox="0 0 80 96"><path d="M8 40a32 32 0 0 1 64 0v48l-10-8-10 8-11-8-11 8-11-8-11 8z" fill="#fff" stroke="#9aa" stroke-width="3"/><ellipse cx="29" cy="42" rx="5" ry="7"/><ellipse cx="51" cy="42" rx="5" ry="7"/><ellipse cx="40" cy="60" rx="6" ry="4"/></svg>`,
  pencil: `<svg width="96" height="40" viewBox="0 0 120 50"><g transform="rotate(-12 60 25)"><rect x="18" y="14" width="78" height="22" fill="#ffcc33" stroke="#c99400" stroke-width="2"/><rect x="8" y="14" width="12" height="22" fill="#ff8fb1" stroke="#d35c84" stroke-width="2"/><path d="M96 14l20 11-20 11z" fill="#f4d7a7" stroke="#b08a50" stroke-width="2"/><path d="M110 22l6 3-6 3z" fill="#333"/></g></svg>`,
  heart: `<svg width="56" height="50" viewBox="0 0 13 12" shape-rendering="crispEdges"><path d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1z" fill="#ff3b6b"/><path d="M2 2h2v1H3v1H2z" fill="#fff"/></svg>`,
  postit: `<svg width="80" height="80" viewBox="0 0 100 100"><path d="M10 8h80v68L74 92H10z" fill="#fff475"/><path d="M90 76L74 92V76z" fill="#e6d84a"/><text x="50" y="44" font-family="Comic Sans MS, cursive" font-size="13" text-anchor="middle" fill="#333">post-it</text><text x="50" y="62" font-family="Comic Sans MS, cursive" font-size="13" text-anchor="middle" fill="#e91e63">lover ♥</text></svg>`,
};
const STICKERS = [
  ["sunflower", 66, 3, -8], ["star", 22, 3, 10], ["frog", 88, 30, 0], ["sushi", 9, 84, -6], ["burger", 32, 82, 8],
  ["dice", 58, 86, -10], ["cd", 76, 34, 0], ["ghost", 26, 22, 6], ["pencil", 46, 3, 0], ["heart", 92, 4, 12], ["postit", 4, 60, -5],
];
let stickersDone = false;
function renderStickers() {
  const box = $("#stickers");
  const label = box.querySelector(".label");
  if (label) label.textContent = `🐸 ${T().secret}`;
  if (stickersDone) return;
  stickersDone = true;
  box.innerHTML =
    STICKERS.map(([k, x, y, r]) => `<div class="stk" style="left:${x}%;top:${y}%;transform:rotate(${r}deg)">${SVG[k]}</div>`).join("") +
    `<div class="stk label" style="left:60%;top:20%">🐸 ${esc(T().secret)}</div>`;
  $$(".stk", box).forEach(makeDraggable);
}

/* ===== janelas ===== */
const wins = $$(".win[id^='w-']");
let z = 10;
const mobile = () => window.innerWidth < 760;
const openSet = new Set(wins.map((w) => w.id));

function focusWin(w) {
  w.style.zIndex = ++z;
  wins.forEach((o) => o.classList.toggle("inactive", o !== w));
  renderTasks();
}
function openWin(id) {
  const w = $("#w-" + id);
  openSet.add(w.id);
  w.hidden = false; w.classList.remove("min");
  focusWin(w);
  if (mobile()) w.scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderTasks() {
  const top = wins.filter((w) => !w.hidden).sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
  $("#tasks").innerHTML = wins.filter((w) => openSet.has(w.id)).map((w) => {
    const name = T()[{ "w-welcome": "icWelcome", "w-about": "icAbout", "w-music": "icMusic", "w-favs": "icFavs", "w-wall": "icWall" }[w.id]];
    return `<button data-task="${w.id}" class="${w === top ? "on" : ""}">${esc(name)}</button>`;
  }).join("");
}
$("#tasks").addEventListener("click", (e) => {
  const b = e.target.closest("[data-task]"); if (!b) return;
  const w = $("#" + b.dataset.task);
  if (w.hidden) { w.hidden = false; w.classList.remove("min"); focusWin(w); }
  else if (b.classList.contains("on")) { w.hidden = true; w.classList.add("min"); renderTasks(); }
  else focusWin(w);
});

wins.forEach((w) => {
  w.addEventListener("pointerdown", () => focusWin(w));
  $(".mn", w).addEventListener("click", (e) => { e.stopPropagation(); w.hidden = true; w.classList.add("min"); renderTasks(); });
  $(".mx", w).addEventListener("click", (e) => { e.stopPropagation(); w.classList.toggle("max"); });
  $(".x", w).addEventListener("click", (e) => { e.stopPropagation(); w.hidden = true; openSet.delete(w.id); renderTasks(); });
  const bar = $(".bar", w);
  bar.addEventListener("dblclick", () => !mobile() && w.classList.toggle("max"));
  bar.addEventListener("pointerdown", (e) => {
    if (mobile() || e.target.closest("button") || w.classList.contains("max")) return;
    dragStart(e, w, bar);
  });
});

/* arrastar (janelas e adesivos) */
function dragStart(e, el, handle) {
  const desk = $("#desktop").getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const dx = e.clientX - r.left, dy = e.clientY - r.top;
  el.style.right = "auto";
  handle.setPointerCapture(e.pointerId);
  const move = (ev) => {
    const x = Math.min(Math.max(ev.clientX - dx - desk.left, -r.width + 60), desk.width - 60);
    const y = Math.min(Math.max(ev.clientY - dy - desk.top, 0), desk.height - 30);
    el.style.left = x + "px"; el.style.top = y + "px";
  };
  const up = () => { handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", up); };
  handle.addEventListener("pointermove", move);
  handle.addEventListener("pointerup", up);
}
function makeDraggable(st) {
  st.addEventListener("pointerdown", (e) => { st.style.zIndex = 3; dragStart(e, st, st); });
}

/* ícones da área de trabalho */
$$("[data-open]").forEach((b) => b.addEventListener("click", () => openWin(b.dataset.open)));

/* lixeira */
function dialog(title, text) { $("#dlgTitle").textContent = title; $("#dlgText").textContent = text; $("#dialog").hidden = false; $("#dialog .xp-btn").focus(); }
$("#trash").addEventListener("click", () => dialog(T().trashTitle, T().trashText));
$$("[data-dlg-close]").forEach((b) => b.addEventListener("click", () => ($("#dialog").hidden = true)));

/* menu iniciar */
$("#startBtn").addEventListener("click", (e) => { e.stopPropagation(); $("#startMenu").hidden = !$("#startMenu").hidden; });
document.addEventListener("click", (e) => { if (!e.target.closest("#startMenu")) $("#startMenu").hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { $("#startMenu").hidden = true; $("#dialog").hidden = true; } });

/* idioma */
function toggleLang() {
  LANG = LANG === "pt" ? "en" : "pt";
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  render();
  tick();
}
$("#langBtn").addEventListener("click", toggleLang);
$("#smLang").addEventListener("click", toggleLang);

/* relógio */
function tick() { $("#clock").textContent = new Date().toLocaleTimeString(LANG === "pt" ? "pt-BR" : "en-US", { hour: "2-digit", minute: "2-digit" }); }
tick(); setInterval(tick, 20000);

render();
focusWin($("#w-welcome"));
}
