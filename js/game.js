/* =========================================================
   Mini game: snake 🐍 — 5 fases, pegue as estrelinhas ✨
   Leve: só redesenha quando a cobrinha anda; parado = 0 quadros.
   ========================================================= */
{
  const COLS = 15, ROWS = 21, CELL = 16, W = COLS * CELL, H = ROWS * CELL;

  /* ---------- fases ----------
     goal: estrelas para passar · speed: ms por passo (menor = mais rápido)
     wrap: atravessa as bordas · walls: obstáculos [x, y] */
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const hLine = (y, x1, x2) => range(x1, x2).map((x) => [x, y]);
  const vLine = (x, y1, y2) => range(y1, y2).map((y) => [x, y]);
  const LEVELS = [
    { goal: 5, speed: 150, wrap: false, walls: [] },
    { goal: 6, speed: 135, wrap: false, walls: [...vLine(3, 4, 16), ...vLine(11, 4, 16)] },
    { goal: 7, speed: 125, wrap: false,
      walls: [...hLine(6, 4, 6), ...hLine(6, 8, 10), ...hLine(14, 4, 6), ...hLine(14, 8, 10),
              ...vLine(4, 7, 9), ...vLine(4, 11, 13), ...vLine(10, 7, 9), ...vLine(10, 11, 13)] },
    { goal: 8, speed: 115, wrap: true, walls: [...hLine(5, 0, 5), ...hLine(5, 9, 14), ...hLine(15, 0, 5), ...hLine(15, 9, 14)] },
    { goal: 10, speed: 105, wrap: false,
      walls: [...hLine(10, 2, 5), ...hLine(10, 9, 12), ...vLine(2, 3, 7), ...vLine(12, 3, 7), ...vLine(2, 13, 17), ...vLine(12, 13, 17)] },
  ];

  const $id = (id) => document.getElementById(id);
  const canvas = $id("snake"), ctx = canvas.getContext("2d");
  const overlay = $id("gameOverlay"), msg = $id("gameMsg"), startBtn = $id("gameStart");
  const secretBtn = $id("gameSecret");
  secretBtn.addEventListener("click", () => window.goSecret && window.goSecret());
  const foodLeft = $id("foodLeft"), bestEl = $id("gameBest"), levelEl = $id("gameLevel");

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = W + "px"; canvas.style.height = H + "px";
  ctx.scale(dpr, dpr);

  /* camada fixa (grade + obstáculos), desenhada uma vez por fase/tema */
  const bg = document.createElement("canvas");
  bg.width = W * dpr; bg.height = H * dpr;
  const bgx = bg.getContext("2d");
  bgx.scale(dpr, dpr);

  let C = {}; /* cores do tema, lidas só quando o tema muda */
  let level = 0, wallSet, snake, dir, queue, food, eaten, speed;
  let state = "idle"; /* idle · playing · paused · over · next · won */
  let msgFn = () => "", btnKey = "gameStart";
  let raf = 0, acc = 0, last = 0;

  let best = 1;
  try { best = Math.max(1, +localStorage.getItem("snake-best-level") || 1); } catch (e) {}

  const key = (x, y) => y * COLS + x;
  const T = () => (typeof U === "function" ? U() : {});

  function readColors() {
    const cs = getComputedStyle(document.body), g = (v) => cs.getPropertyValue(v).trim();
    C = { head: g("--f"), star: g("--k"), wall: g("--v"), dot: g("--line"), bg: g("--bg") };
  }

  function paintStatic() {
    bgx.clearRect(0, 0, W, H);
    bgx.fillStyle = C.dot; bgx.globalAlpha = 0.18;
    for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) bgx.fillRect(x * CELL + 7.5, y * CELL + 7.5, 1, 1);
    bgx.globalAlpha = 0.75; bgx.fillStyle = C.wall;
    LEVELS[level].walls.forEach(([x, y]) => { bgx.beginPath(); bgx.roundRect(x * CELL + 1.5, y * CELL + 1.5, CELL - 3, CELL - 3, 3); bgx.fill(); });
    bgx.globalAlpha = 1;
    if (LEVELS[level].wrap) { /* bordas tracejadas = dá para atravessar */
      bgx.strokeStyle = C.wall; bgx.setLineDash([4, 5]); bgx.lineWidth = 1.5;
      bgx.strokeRect(1, 1, W - 2, H - 2); bgx.setLineDash([]);
    }
  }

  function star(x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i - Math.PI / 2, rr = i % 2 ? r * 0.38 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bg, 0, 0, W, H);
    /* estrelinha: brilho só com 2 camadas, sem shadowBlur (que é caro) */
    const fx = food.x * CELL + 8, fy = food.y * CELL + 8;
    ctx.fillStyle = C.star;
    ctx.globalAlpha = 0.22; star(fx, fy, 11);
    ctx.globalAlpha = 1; star(fx, fy, 8);
    /* cobrinha */
    ctx.fillStyle = C.head;
    const n = snake.length;
    for (let i = n - 1; i >= 0; i--) {
      const s = snake[i], pad = i ? 2 : 1;
      ctx.globalAlpha = 1 - (i / n) * 0.75;
      ctx.beginPath(); ctx.roundRect(s.x * CELL + pad, s.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, i ? 3 : 5); ctx.fill();
    }
    ctx.globalAlpha = 1;
    /* olhinhos */
    const h = snake[0], ex = dir.y ? [5, 11] : [dir.x > 0 ? 10 : 6, dir.x > 0 ? 10 : 6], ey = dir.x ? [5, 11] : [dir.y > 0 ? 10 : 6, dir.y > 0 ? 10 : 6];
    ctx.fillStyle = C.bg;
    for (let i = 0; i < 2; i++) ctx.fillRect(h.x * CELL + ex[i] - 1, h.y * CELL + ey[i] - 1, 2.4, 2.4);
  }

  function placeFood() {
    const busy = new Set(snake.map((s) => key(s.x, s.y)));
    do food = { x: (Math.random() * COLS) | 0, y: (Math.random() * ROWS) | 0 };
    while (busy.has(key(food.x, food.y)) || wallSet.has(key(food.x, food.y)));
  }

  function renderHud() {
    const L = LEVELS[level], u = T();
    foodLeft.style.gridTemplateColumns = `repeat(${Math.min(L.goal, 5)}, 14px)`;
    foodLeft.innerHTML = Array.from({ length: L.goal }, (_, i) => `<span class="${i < eaten ? "" : "on"}"></span>`).join("");
    levelEl.textContent = `${u.gameLevel || "fase"} ${level + 1}/${LEVELS.length} · ${(u.gameLevels || [])[level] || ""}`;
    bestEl.textContent = `${u.gameLevel || "fase"} ${best}`;
  }

  function loadLevel(i) {
    level = i;
    const L = LEVELS[i];
    wallSet = new Set(L.walls.map(([x, y]) => key(x, y)));
    snake = [16, 17, 18, 19].map((y) => ({ x: 7, y }));
    dir = { x: 0, y: -1 }; queue = []; eaten = 0; speed = L.speed;
    placeFood(); paintStatic(); renderHud(); draw();
  }

  /* ---------- overlay (textos seguem o idioma) ---------- */
  function setOverlay(fn, bKey) {
    msgFn = fn; btnKey = bKey; secretBtn.hidden = true;
    overlay.hidden = !bKey;
    if (bKey) { msg.textContent = fn(); startBtn.textContent = T()[bKey] || bKey; }
  }
  const lvlTitle = () => `${(T().gameLevel || "fase").toUpperCase()} ${level + 1} · ${(T().gameLevels || [])[level] || ""}`;

  /* ---------- loop: só existe enquanto se joga ---------- */
  function loop(now) {
    raf = 0;
    if (state !== "playing") return;
    acc += Math.min(now - last, 250); last = now;
    let moved = false;
    while (acc >= speed && state === "playing") { acc -= speed; step(); moved = true; }
    if (moved) draw();
    if (state === "playing") raf = requestAnimationFrame(loop);
  }
  function run() {
    state = "playing"; setOverlay(() => "", null);
    acc = 0; last = performance.now();
    if (!raf) raf = requestAnimationFrame(loop);
    canvas.focus({ preventScroll: true });
  }
  function pause() {
    if (state !== "playing") return;
    state = "paused";
    setOverlay(lvlTitle, "gameResume");
  }

  function step() {
    if (queue.length) dir = queue.shift();
    const L = LEVELS[level];
    let x = snake[0].x + dir.x, y = snake[0].y + dir.y;
    if (L.wrap) { x = (x + COLS) % COLS; y = (y + ROWS) % ROWS; }
    else if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return lose();
    const ate = x === food.x && y === food.y;
    const body = ate ? snake : snake.slice(0, -1);
    if (wallSet.has(key(x, y)) || body.some((s) => s.x === x && s.y === y)) return lose();
    snake.unshift({ x, y });
    if (!ate) { snake.pop(); return; }
    eaten++;
    speed = Math.max(70, speed - 4);
    renderHud();
    if (eaten >= L.goal) return levelDone();
    placeFood();
  }

  function saveBest(n) {
    if (n <= best) return;
    best = n;
    try { localStorage.setItem("snake-best-level", best); } catch (e) {}
    renderHud();
  }
  function lose() {
    state = "over"; draw();
    setOverlay(() => `GAME OVER! · ${lvlTitle()}`, "gameRetry");
  }
  function levelDone() {
    draw();
    if (level === LEVELS.length - 1) {
      state = "won"; saveBest(LEVELS.length);
      setOverlay(() => T().gameWinAll || "🌻", "gameAgain");
      secretBtn.hidden = false; /* 🐸 prêmio: o cantinho secreto */
    } else {
      state = "next"; saveBest(level + 2);
      setOverlay(() => `${T().gameWin || "✨"} → ${(T().gameLevels || [])[level + 1] || ""}`, "gameNext");
    }
  }

  function onButton() {
    if (state === "paused") return run();
    if (state === "next") { loadLevel(level + 1); return run(); }
    if (state === "won") { loadLevel(0); return run(); }
    if (state === "over") { loadLevel(level); return run(); }
    run(); /* idle */
  }

  function turn(name) {
    const nd = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } }[name];
    const ref = queue.length ? queue[queue.length - 1] : dir;
    if ((nd.x === -ref.x && nd.y === -ref.y) || (nd.x === ref.x && nd.y === ref.y)) return;
    if (queue.length < 3) queue.push(nd);
  }

  /* ---------- controles ---------- */
  const KEYS = { arrowup: "up", arrowdown: "down", arrowleft: "left", arrowright: "right", w: "up", s: "down", a: "left", d: "right" };
  const hidden = () => document.body.classList.contains("game-hidden");
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || hidden()) return;
    if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) return;
    const name = KEYS[(e.key || "").toLowerCase()];
    if (name && state === "playing") { e.preventDefault(); turn(name); }
    else if ((e.key === "Enter" || e.key === " ") && document.activeElement === canvas && state !== "playing") { e.preventDefault(); onButton(); }
    else if (e.key === "p" && (state === "playing" || state === "paused")) state === "playing" ? pause() : run();
  });
  document.querySelectorAll(".pad [data-dir]").forEach((b) =>
    b.addEventListener("click", () => (state === "playing" ? turn(b.dataset.dir) : onButton()))
  );
  startBtn.addEventListener("click", onButton);
  let touch = null;
  canvas.addEventListener("touchstart", (e) => { touch = e.touches[0]; }, { passive: true });
  canvas.addEventListener("touchend", (e) => {
    if (!touch || state !== "playing") return;
    const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 18) turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
    touch = null;
  });
  canvas.tabIndex = 0;

  /* pausa sozinho: painel escondido, aba em segundo plano */
  document.addEventListener("layoutchange", (e) => { if (!e.detail.layRight) pause(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  /* tema mudou → relê cores e redesenha uma vez */
  new MutationObserver(() => { readColors(); paintStatic(); draw(); })
    .observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  /* idioma mudou → atualiza textos */
  document.addEventListener("langchange", () => { renderHud(); if (btnKey) setOverlay(msgFn, btnKey); });

  readColors();
  loadLevel(0);
  setOverlay(() => T().gameHint || "", "gameStart");
}
