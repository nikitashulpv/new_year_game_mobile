/* ===========================================================
   enhance.js — визуальный апгрейд игры «Ариша ❤ Никита»
   Подключается ОДНОЙ строкой перед </body>:
   <script src="enhance.js"></script>
   =========================================================== */

/* ---------- 1. CSS ---------- */
(function () {
  const css = `
  .game-wrapper::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:6;
    background:radial-gradient(ellipse at center,transparent 55%,rgba(25,10,40,.42) 100%)}
  .top-hud,.bottom-bar{z-index:10}
  @keyframes fxFade{from{opacity:0}to{opacity:1}}
  @keyframes fxPop{0%{opacity:0;transform:scale(.86) translateY(14px)}100%{opacity:1;transform:none}}
  @keyframes fxBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.28)}30%{transform:scale(1)}45%{transform:scale(1.18)}}
  @keyframes fxFloaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes fxGlow{0%,100%{filter:drop-shadow(0 0 6px rgba(245,197,66,.35))}50%{filter:drop-shadow(0 0 20px rgba(255,110,140,.8))}}
  @keyframes fxPulse{0%,100%{box-shadow:inset -3px -3px 0 rgba(0,0,0,.18),0 3px 0 #2b2118,0 0 0 0 rgba(245,197,66,.6)}
    50%{box-shadow:inset -3px -3px 0 rgba(0,0,0,.18),0 3px 0 #2b2118,0 0 0 12px rgba(245,197,66,0)}}
  @keyframes fxRise{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:.85}90%{opacity:.6}
    100%{transform:translateY(-115vh) rotate(30deg);opacity:0}}
  @keyframes fxHeartbeatStage{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}

  .overlay{background:radial-gradient(circle at 50% 38%,#43306b 0%,#1c1733 55%,#090912 100%);
    overflow:hidden;transition:opacity .35s ease}
  .overlay.fading{opacity:0}
  .overlay>*{position:relative;z-index:2}
  .start-pin-svg{width:68px;height:68px;animation:fxFloaty 2.6s ease-in-out infinite}
  .title-banner{animation:fxGlow 3.2s ease-in-out infinite}
  .title-heart{display:inline-block;animation:fxBeat 1.3s infinite;color:#ff4d4f}
  .subtitle{text-shadow:0 0 14px rgba(255,200,220,.55)}
  #startBtn{animation:fxPulse 1.8s infinite}

  .btn-pixel{transition:transform .12s,filter .2s}
  .btn-pixel:hover:not(:disabled){filter:brightness(1.1);transform:translateY(-2px)}
  .btn-pixel:active:not(:disabled){transform:translateY(3px)}

  .hud-box,.name-plate,.season-badge{background:rgba(255,250,235,.93);backdrop-filter:blur(3px)}
  .heart-icon{display:inline-block;animation:fxBeat 1.15s infinite}
  .months-grid-hud button{transition:transform .15s,color .2s}
  .months-grid-hud button:hover{transform:scale(1.18)}
  #seasonIcon{display:inline-block;animation:fxFloaty 3s ease-in-out infinite}
  .bottom-bar{background:rgba(20,14,34,.55);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(6px);box-shadow:0 6px 24px rgba(0,0,0,.4)}

  .modal{backdrop-filter:blur(5px);animation:fxFade .25s ease}
  .calendar-card,.memory-postcard{animation:fxPop .38s cubic-bezier(.2,1.25,.4,1);
    box-shadow:0 24px 60px rgba(0,0,0,.6),inset 0 0 0 2px rgba(255,255,255,.55)}
  .calendar-card{background:linear-gradient(160deg,#fffaf0 0%,#f6e9cf 100%)}
  .memory-postcard{background:linear-gradient(160deg,#ffffff 0%,#fbf3e4 100%)}
  .polaroid-frame{transform:rotate(-1.6deg);box-shadow:0 8px 18px rgba(60,30,10,.3);transition:transform .3s}
  .polaroid-frame:hover{transform:rotate(0) scale(1.02)}
  .memory-media-box{box-shadow:inset 0 0 14px rgba(0,0,0,.5)}
  .memory-media-box img,.memory-media-box video{animation:fxFade .45s ease}
  .polaroid-caption{font-family:'Caveat',cursive;font-size:18px;margin-top:6px;color:#4a3b2c}
  .memory-date{font-family:'Press Start 2P',monospace;font-size:7px;color:#8a7965;margin:8px 0}
  .postcard-actions{display:flex;align-items:center;gap:8px}
  .slide-switcher{align-items:center;gap:6px;font-family:'Press Start 2P',monospace;font-size:8px}
  .slide-btn{font-family:'Press Start 2P',monospace;font-size:9px;background:#f5c542;border:2px solid #2b2118;
    border-radius:4px;padding:6px 8px;cursor:pointer;box-shadow:0 2px 0 #2b2118}
  .slide-btn:active{transform:translateY(2px);box-shadow:none}
  .day-cell{transition:transform .15s,box-shadow .15s}
  .day-cell.has-memory:hover{transform:translateY(-3px) scale(1.08);box-shadow:0 6px 0 #9e273c,0 0 16px rgba(224,79,103,.6)}
  .day-cell.has-memory .day-center-heart{animation:fxBeat 1.6s infinite}
  .cal-title{letter-spacing:1px}
  #letterModal .calendar-card{background:linear-gradient(160deg,#fff7f3 0%,#fbe4e4 100%)}
  #letterModal .memory-note{min-height:120px}

  .finale-overlay{overflow:hidden;background:radial-gradient(circle at 50% 45%,#3a2250 0%,#14101f 60%,#06060c 100%)}
  .finale-overlay>*{position:relative;z-index:2}
  .finale-overlay>.fh{position:absolute}
  .finale-title{animation:fxGlow 3s ease-in-out infinite;line-height:1.5}
  .heart-collage-stage{animation:fxHeartbeatStage 1.8s ease-in-out infinite 6s}
  .collage-card{box-shadow:0 3px 8px rgba(0,0,0,.5);cursor:pointer}
  .collage-card.visible:hover{transform:translate(-50%,-50%) scale(2.6) rotate(0deg)!important;z-index:999!important}

  .fh{position:absolute;bottom:-40px;pointer-events:none;z-index:1;opacity:0;animation:fxRise linear infinite;filter:drop-shadow(0 0 6px rgba(255,120,160,.6))}
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // плавающие сердечки на стартовом экране и в финале
  function floatHearts(el, n) {
    const icons = ['❤', '💖', '✨', '💗', '💕'];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'fh';
      s.textContent = icons[i % icons.length];
      s.style.left = Math.random() * 96 + '%';
      s.style.fontSize = (10 + Math.random() * 18) + 'px';
      s.style.animationDuration = (7 + Math.random() * 7) + 's';
      s.style.animationDelay = (-Math.random() * 12) + 's';
      el.appendChild(s);
    }
  }
  floatHearts(document.getElementById('startOverlay'), 18);
  floatHearts(document.getElementById('finaleOverlay'), 22);
})();

/* ---------- 2. Письмо печатается по буквам ---------- */
(function () {
  const p = document.querySelector('#letterModal .memory-note');
  const box = p.parentElement;
  const full = p.textContent;
  let timer = null;
  const finish = () => { clearInterval(timer); p.textContent = full; };
  document.getElementById('openLetterBtn').addEventListener('click', () => {
    clearInterval(timer);
    let i = 0;
    p.textContent = '';
    box.scrollTop = 0;
    timer = setInterval(() => {
      i += 2;
      p.textContent = full.slice(0, i);
      box.scrollTop = box.scrollHeight;
      if (i >= full.length) clearInterval(timer);
    }, 32);
  });
  p.addEventListener('click', finish); // тап — показать всё сразу
  document.getElementById('closeLetterBtn').addEventListener('click', finish);
})();

/* ---------- 3. Новый рендер мира ---------- */
const fxHex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const fxLerpHex = (a, b, k) => {
  const A = fxHex(a), B = fxHex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
const FX_KEYS = ['bgColor', 'roadColor', 'roadEdge', 'pineLight', 'pineDark', 'pineCap', 'roundTreeColor', 'roundTreeCap'];
const fxS = Object.assign({}, SEASONS.winter);               // плавно смешанные цвета сезона
const FX_TINT = { winter: [110, 150, 235, .13], spring: [255, 190, 220, .07], summer: [255, 225, 120, .09], autumn: [255, 135, 40, .14] };
let fxTint = FX_TINT.winter.slice();

// текстура травы
const fxTile = document.createElement('canvas'); fxTile.width = fxTile.height = 96;
(function () {
  const c = fxTile.getContext('2d');
  for (let i = 0; i < 150; i++) {
    c.fillStyle = Math.random() > .5 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.08)';
    c.fillRect(Math.floor(Math.random() * 96), Math.floor(Math.random() * 96), Math.random() > .7 ? 2 : 1, 1);
  }
})();
const fxPat = ctx.createPattern(fxTile, 'repeat');
const fxSky = ctx.createLinearGradient(0, 0, 0, 270);
fxSky.addColorStop(0, 'rgba(255,255,255,.16)'); fxSky.addColorStop(.5, 'rgba(255,255,255,0)'); fxSky.addColorStop(1, 'rgba(10,0,40,.16)');
const fxClouds = Array.from({ length: 9 }, (_, i) => ({ x: i * 480, y: 20 + Math.random() * 230, w: 50 + Math.random() * 60, s: 4 + Math.random() * 6 }));

// светлячки / пыльца
const fxFlies = Array.from({ length: 26 }, () => ({ x: Math.random() * 480, y: Math.random() * 270, p: Math.random() * 6.28 }));

// звук прибытия
let fxAC = null, fxWasWalking = false, fxHeartT = 0;
function fxChime() {
  if (fxMuted) return;
  try {
    fxAC = fxAC || new (window.AudioContext || window.webkitAudioContext)();
    [659, 880, 1319].forEach((f, i) => {
      const o = fxAC.createOscillator(), g = fxAC.createGain(), s = fxAC.currentTime + i * .09;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.05, s + .02); g.gain.exponentialRampToValueAtTime(.001, s + .55);
      o.connect(g); g.connect(fxAC.destination); o.start(s); o.stop(s + .6);
    });
  } catch (e) {}
}

// речь с печатной машинкой
let fxLast = '', fxT0 = 0;
function fxWrap(text, maxW) {
  const L = []; let cur = '';
  text.split(' ').forEach(w => {
    const n = cur ? cur + ' ' + w : w;
    if (ctx.measureText(n).width > maxW && cur) { L.push(cur); cur = w; } else cur = n;
  });
  if (cur) L.push(cur);
  return L;
}
function fxBubble(x, y, text, t) {
  if (text !== fxLast) { fxLast = text; fxT0 = t; }
  if (!text) return;
  const age = t - fxT0, pop = Math.min(1, age * 5);
  ctx.save();
  ctx.font = "bold 9px 'Rubik', sans-serif";
  const lines = fxWrap(text, 190), lh = 12;
  const bw = Math.round(Math.max(...lines.map(l => ctx.measureText(l).width)) + 20), bh = lines.length * lh + 10;
  const fl = Math.round(Math.sin(t * 2.5) * 1.5);
  const bx = Math.round(Math.min(Math.max(x - bw / 2, 4), canvas.width - bw - 4));
  const by = Math.round(y - 34 - bh + fl);
  const ox = x, oy = by + bh + 4;
  ctx.translate(ox, oy); ctx.scale(.6 + .4 * pop, .6 + .4 * pop); ctx.translate(-ox, -oy);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(bx + 2, by + 3, bw, bh);
  ctx.fillStyle = '#2b2118'; ctx.fillRect(bx + 1, by, bw - 2, bh); ctx.fillRect(bx, by + 1, bw, bh - 2);
  ctx.fillStyle = '#fffdf7'; ctx.fillRect(bx + 2, by + 1, bw - 4, bh - 2); ctx.fillRect(bx + 1, by + 2, bw - 2, bh - 4);
  const tx = Math.round(Math.min(Math.max(x, bx + 8), bx + bw - 8));
  ctx.fillStyle = '#2b2118'; ctx.fillRect(tx - 3, by + bh, 7, 1); ctx.fillRect(tx - 2, by + bh + 1, 5, 1); ctx.fillRect(tx - 1, by + bh + 2, 3, 2);
  ctx.fillStyle = '#fffdf7'; ctx.fillRect(tx - 2, by + bh, 5, 1); ctx.fillRect(tx - 1, by + bh + 1, 3, 1); ctx.fillRect(tx, by + bh + 2, 1, 1);
  ctx.fillStyle = '#221c16'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  let chars = Math.floor(age * 38);
  lines.forEach((l, i) => {
    ctx.fillText(l.slice(0, Math.max(0, chars)), bx + 10, by + 5 + lh * i + lh / 2 + 1);
    chars -= l.length + 1;
  });
  ctx.restore();
}

function fxStationFx(sx, y, visited, active, t) {
  if (!visited && !active) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const r = active ? 34 + Math.sin(t * 3) * 4 : 22;
  const g = ctx.createRadialGradient(sx, y - 14, 2, sx, y - 14, r);
  g.addColorStop(0, active ? 'rgba(255,210,90,.38)' : 'rgba(255,90,110,.2)'); g.addColorStop(1, 'rgba(255,200,100,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, y - 14, r, 0, 6.283); ctx.fill();
  if (active) for (let i = 0; i < 4; i++) {
    const a = t * 1.4 + i * 1.57, px = sx + Math.cos(a) * 16, py = y - 16 + Math.sin(a * 1.3) * 10;
    ctx.fillStyle = `rgba(255,240,170,${.5 + .5 * Math.sin(t * 6 + i)})`; ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
  }
  ctx.restore();
}

function renderWorld(nowMs) {
  const t = nowMs / 1000, T = getSeason(currentMonthIdx), W = canvas.width, H = canvas.height;

  // плавная смена сезона
  FX_KEYS.forEach(k => fxS[k] = fxLerpHex(fxS[k], T[k], .08));
  fxS.id = T.id; fxS.particleType = T.particleType; fxS.particleColor = T.particleColor;
  const tn = FX_TINT[T.id]; fxTint = fxTint.map((v, i) => v + (tn[i] - v) * .05);
  fxNight += (FX_NIGHT_BY_MONTH[currentMonthIdx] - fxNight) * .02;

  // земля
  ctx.fillStyle = fxS.bgColor; ctx.fillRect(0, 0, W, H);
  const targetCamX = playerPos.x - W * 0.36;
  camX += (targetCamX - camX) * 0.1;
  camX = Math.max(0, Math.min(WORLD_WIDTH - W, camX));
  ctx.save(); ctx.translate(-(Math.floor(camX) % 96), 0); ctx.fillStyle = fxPat; ctx.fillRect(0, 0, W + 96, H); ctx.restore();
  ctx.fillStyle = fxSky; ctx.fillRect(0, 0, W, H);

  // дорога
  const x0 = Math.floor(camX / 4) * 4;
  ctx.fillStyle = fxS.roadEdge;
  for (let x = x0; x < camX + W + 8; x += 4) ctx.fillRect(Math.round(x - camX), Math.round(getRoadY(x) - 18), 5, 36);
  ctx.fillStyle = fxS.roadColor;
  for (let x = x0; x < camX + W + 8; x += 4) ctx.fillRect(Math.round(x - camX), Math.round(getRoadY(x) - 14), 5, 28);
  for (let x = x0; x < camX + W + 8; x += 4) {
    const sx = Math.round(x - camX), ry = Math.round(getRoadY(x));
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(sx, ry - 14, 5, 1);
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(sx, ry + 13, 5, 1);
    if (x % 32 < 16) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(sx, ry, 5, 1); }
    if ((x * 7) % 13 === 0) { ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(sx, ry + ((x * 31) % 22) - 11, 2, 1); }
  }

  grassDecorations.forEach(o => {
    const sx = o.x - camX; if (sx < -15 || sx > W + 15) return;
    drawGrassDecor(sx, o.y + Math.round(Math.sin(t * 2 + o.x) * .6), o.color, fxS);
  });

  // объекты (деревья слегка качаются)
  bgObjects.forEach(o => {
    const sx = o.x - camX; if (sx < -80 || sx > W + 80) return;
    if (o.type === 'pine' || o.type === 'roundTree') {
      ctx.save(); ctx.translate(Math.round(sx), Math.round(o.y));
      ctx.transform(1, 0, Math.sin(t * 1.3 + o.x * .05) * .035, 1, 0, 0);
      (o.type === 'pine' ? drawPineTree : drawRoundTree)(0, 0, o.scale, fxS);
      ctx.restore();
    } else if (o.type === 'lamp') {
      drawLamp(sx, o.y, t);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(sx, o.y - 22, 1, sx, o.y - 22, 46);
      g.addColorStop(0, 'rgba(255,200,90,.16)'); g.addColorStop(1, 'rgba(255,200,90,0)');
      ctx.fillStyle = g; ctx.fillRect(sx - 46, o.y - 70, 92, 92); ctx.restore();
    } else if (o.type === 'house') drawHouse(sx, o.y);
    else if (o.type === 'yearSign') drawYearSign(sx, o.y);
  });

  // станции-сердечки
  checkpoints.forEach((cp, idx) => {
    const sx = cp.x - camX; if (sx < -50 || sx > W + 50) return;
    fxStationFx(sx, cp.y, visitedMonths.has(idx), idx === currentMonthIdx, t);
    drawHeartStation(sx, cp.y, idx, visitedMonths.has(idx), idx === currentMonthIdx, t);
  });

  fxDrawItems(t);
  // герои
  const ax = playerPos.x - camX - 9, nx = playerPos.x - camX + 9;
  const bobA = isWalking ? Math.abs(Math.sin(walkPhase)) * 1.1 : (Math.sin(t * 2) > 0 ? 0 : 1);
  const bobN = isWalking ? Math.abs(Math.sin(walkPhase + 1.4)) * 1.1 : (Math.sin(t * 2 + .8) > 0 ? 0 : 1);
  const fA = isWalking && Math.sin(walkPhase) > 0 ? ARISHA_STEP : ARISHA_IDLE;
  let fN = NIKITA_IDLE;
  if (isWalking) { const s = Math.sin(walkPhase + 1.4); fN = s > .25 ? NIKITA_STEP_A : s < -.25 ? NIKITA_STEP_B : NIKITA_IDLE; }
  drawSprite(fA, ax, playerPos.y - bobA - fxHop(t, 0), facingLeft);
  drawSprite(fN, nx, playerPos.y - bobN - fxHop(t, .12), facingLeft);

  // сердечки над парой
  if (gameStarted) {
    if (!isWalking && t > fxHeartT) { arrivalHearts.push({ x: playerPos.x, y: playerPos.y - 26, vy: -.3, life: 1 }); fxHeartT = t + 2.2 + Math.random() * 2; }
    if (isWalking && Math.random() < .025) arrivalHearts.push({ x: playerPos.x, y: playerPos.y - 24, vy: -.4, life: .9 });
    if (fxWasWalking && !isWalking) { fxChime(); fxOnArrive(currentMonthIdx); }
  }
  fxStepCheck();
  fxWasWalking = isWalking;
  updateAndDrawEffects(camX);

  // тени облаков
  ctx.fillStyle = 'rgba(10,10,50,.07)';
  fxClouds.forEach(c => {
    const cx = ((c.x + t * c.s) % (WORLD_WIDTH + 300)) - 150 - camX;
    if (cx < -130 || cx > W + 130) return;
    ctx.beginPath(); ctx.ellipse(cx, c.y, c.w, c.w * .38, 0, 0, 6.283); ctx.ellipse(cx + c.w * .5, c.y + 4, c.w * .6, c.w * .28, 0, 0, 6.283); ctx.fill();
  });

  // частицы сезона
  if (fxS.particleType === 'none') {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    fxFlies.forEach(f => {
      f.x += Math.sin(t * .8 + f.p) * .25; f.y += Math.cos(t * .6 + f.p * 2) * .2;
      if (f.x < 0) f.x = W; if (f.x > W) f.x = 0; if (f.y < 0) f.y = H; if (f.y > H) f.y = 0;
      const a = .35 + .65 * Math.max(0, Math.sin(t * 2 + f.p * 3));
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 6);
      g.addColorStop(0, `rgba(255,240,120,${a})`); g.addColorStop(1, 'rgba(255,240,120,0)');
      ctx.fillStyle = g; ctx.fillRect(f.x - 6, f.y - 6, 12, 12);
    });
    ctx.restore();
  } else updateAndDrawParticles(fxS);

  // солнечный свет + цветовой тон сезона
  const lg = ctx.createRadialGradient(W * .9, -20, 10, W * .9, -20, 300);
  lg.addColorStop(0, 'rgba(255,240,200,.2)'); lg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = `rgba(${fxTint[0] | 0},${fxTint[1] | 0},${fxTint[2] | 0},${fxTint[3].toFixed(3)})`; ctx.fillRect(0, 0, W, H);

  fxNightPass(t, W, H);
  fxDrawEvents(t, W, H);

  if (gameStarted && !isWalking && currentSpeech) fxBubble(playerPos.x - camX, playerPos.y, currentSpeech, t);
  else fxLast = '';

  requestAnimationFrame(renderWorld);
}

/* ===========================================================
   ЧАСТЬ 2: ночь, особые дни, поиск предметов, салют в финале
   =========================================================== */

// ✏️ Текст подарка за найденные предметы — поменяй на свой
const FX_PRIZE_TEXT = "Ты нашла все спрятанные штучки!🥹 Ты самая большая умничка на свете, ты со всем справишься и у тебя все получится!!!";

(function () {
  const css = `
  @keyframes fxToastIn{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}12%{opacity:1;transform:translate(-50%,0) scale(1.06)}20%{transform:translate(-50%,0) scale(1)}
    85%{opacity:1;transform:translate(-50%,0) scale(1)}100%{opacity:0;transform:translate(-50%,-22px) scale(1)}}
  .fx-toast{position:absolute;left:50%;top:20%;transform:translateX(-50%);z-index:80;pointer-events:none;text-align:center;
    background:linear-gradient(160deg,#fff7d6,#ffd9e2);border:3px solid #2b2118;border-radius:6px;padding:12px 18px;
    box-shadow:0 6px 0 rgba(0,0,0,.4),0 0 30px rgba(255,120,160,.6);animation:fxToastIn 3.6s ease forwards;max-width:90%}
  .fx-toast b{display:block;font-family:'Press Start 2P',monospace;font-size:clamp(9px,2.4vw,13px);color:#c2185b;line-height:1.6}
  .fx-toast i{display:block;font-family:'Caveat',cursive;font-style:normal;font-size:20px;color:#4a3b2c;margin-top:2px}
  #fxFire{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
  @keyframes fxLetter{from{opacity:0;transform:translateY(44px) scale(.3) rotate(-12deg)}to{opacity:1;transform:none}}
  @keyframes fxNYOut{to{opacity:0;transform:scale(1.25) translateY(-30px)}}
  #fxNY{position:absolute;left:0;right:0;top:34%;text-align:center;z-index:3;pointer-events:none;font-family:'Press Start 2P',monospace;
    font-size:clamp(16px,5vw,38px);color:#ffd43b;text-shadow:0 0 22px #ff4d4f,3px 3px 0 #8b1e24;line-height:1.5;display:none}
  #fxNY.show{display:block}
  #fxNY.out{animation:fxNYOut 1.3s ease forwards}
  #fxNY span{display:inline-block;opacity:0;animation:fxLetter .6s cubic-bezier(.2,1.6,.4,1) forwards}
  #fxBadge{pointer-events:auto;cursor:pointer}
  #fxBadge.done{color:#d32f2f;animation:fxBeat 1.4s infinite}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();

/* ---------- Смена дня и ночи ---------- */
const FX_NIGHT_BY_MONTH = [0, 0, 0, 0, 0, 0, 0, 0, .05, .2, .45, .85];
let fxNight = 0, fxShoot = null, fxShootT = 4;
const fxStars = Array.from({ length: 80 }, () => ({ x: Math.random() * 480, y: Math.random() * 160, p: Math.random() * 6.28, s: Math.random() > .82 ? 2 : 1 }));
function fxGlowAt(x, y, r, rgb, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a.toFixed(3)})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function fxNightPass(t, W, H) {
  const n = fxNight; if (n < .01) return;
  ctx.fillStyle = `rgba(${Math.round(35 + (1 - n) * 40)},${Math.round(25 + (1 - n) * 10)},${Math.round(85 + (1 - n) * 20)},${(.62 * n).toFixed(3)})`;
  ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  bgObjects.forEach(o => {
    const sx = o.x - camX; if (sx < -90 || sx > W + 90) return;
    if (o.type === 'lamp') fxGlowAt(sx, o.y - 23, 58, '255,205,100', .55 * n);
    else if (o.type === 'house') {
      const f = .88 + .12 * Math.sin(t * 2 + o.x);
      fxGlowAt(sx - 8, o.y - 2, 42, '255,190,90', .3 * n * f);
      ctx.fillStyle = `rgba(255,205,110,${(.9 * n * f).toFixed(3)})`; ctx.fillRect(Math.round(sx - 13), Math.round(o.y - 6), 9, 9);
    }
  });
  checkpoints.forEach((cp, i) => { const sx = cp.x - camX; if (sx > -50 && sx < W + 50) fxGlowAt(sx, cp.y - 14, 34, '255,110,140', .3 * n); });
  fxGlowAt(playerPos.x - camX, playerPos.y - 10, 44, '255,200,140', .2 * n);
  if (n > .15) {
    fxStars.forEach(s => {
      const a = n * (.35 + .65 * Math.max(0, Math.sin(t * 1.6 + s.p * 5)));
      ctx.fillStyle = `rgba(255,255,240,${a.toFixed(3)})`; ctx.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s);
    });
    if (n > .5) {
      if (!fxShoot && t > fxShootT) { fxShoot = { x: 60 + Math.random() * 300, y: 10 + Math.random() * 50, l: 1 }; fxShootT = t + 5 + Math.random() * 5; }
      if (fxShoot) {
        fxShoot.x += 5; fxShoot.y += 2.2; fxShoot.l -= .03;
        for (let k = 0; k < 8; k++) { ctx.fillStyle = `rgba(255,255,255,${Math.max(0, fxShoot.l - k * .1).toFixed(3)})`; ctx.fillRect(Math.round(fxShoot.x - k * 4), Math.round(fxShoot.y - k * 1.8), 2, 1); }
        if (fxShoot.l <= 0) fxShoot = null;
      }
    }
  }
  ctx.restore();
}

/* ---------- Конфетти / шарики / торт ---------- */
const fxConf = [], fxAmb = [];
let fxAmbT = 0;
const FX_COL = ['#ff5c8a', '#ffd43b', '#4fc3f7', '#9be564', '#c77dff', '#ff9f43'], FX_PINK = ['#ff4d6d', '#ff8fab', '#ffc2d1'];
function fxPiece(arr, x, y, vx, vy) { arr.push({ x, y, vx, vy, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: FX_COL[Math.random() * 6 | 0], h: Math.random() < .4, life: 1 }); }
function fxConfetti(n, x, y, spread) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = Math.random() * spread; fxPiece(fxConf, x, y, Math.cos(a) * v, Math.sin(a) * v - 1.5); } }
function fxStep(c, arr, H) {
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 9px Rubik, sans-serif';
  for (let i = arr.length - 1; i >= 0; i--) {
    const p = arr[i]; p.vy += .06; p.vy = Math.min(p.vy, 1.6); p.x += p.vx + Math.sin(p.y / 12 + p.r) * .3; p.y += p.vy; p.vx *= .985; p.r += p.vr; p.life -= .006;
    if (p.life <= 0 || p.y > H + 10) { arr.splice(i, 1); continue; }
    c.globalAlpha = Math.min(1, p.life * 2); c.fillStyle = p.c; c.save(); c.translate(p.x, p.y); c.rotate(p.r);
    if (p.h) c.fillText('♥', 0, 0); else c.fillRect(-2, -1, 4, 2);
    c.restore();
  }
  c.restore();
}
function fxCake(sx, y, t) {
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(sx - 10, y + 3, 20, 2);
  ctx.fillStyle = '#e8e6f0'; ctx.fillRect(sx - 11, y + 1, 22, 3);
  ctx.fillStyle = '#f09ab0'; ctx.fillRect(sx - 8, y - 5, 16, 7);
  ctx.fillStyle = '#fff'; ctx.fillRect(sx - 8, y - 8, 16, 4); ctx.fillRect(sx - 6, y - 4, 2, 3); ctx.fillRect(sx + 2, y - 4, 2, 2);
  ctx.fillStyle = '#e53935'; ctx.fillRect(sx - 4, y - 10, 2, 2); ctx.fillRect(sx + 3, y - 10, 2, 2);
  ctx.fillStyle = '#4fc3f7'; ctx.fillRect(sx - 1, y - 13, 2, 5);
  const fl = Math.sin(t * 12) > 0;
  ctx.fillStyle = '#ffd43b'; ctx.fillRect(sx - 1, y - 16, 2, fl ? 3 : 2); ctx.fillStyle = '#ff9800'; ctx.fillRect(sx - 1, y - 15, 2, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; fxGlowAt(sx, y - 15, 16, '255,200,80', .35); ctx.restore();
}
const FX_EVENTS = {
  1: { t: '14 ФЕВРАЛЯ ❤', s: 'тот самый день', kind: 'hearts' },
  3: { t: 'С ДНЁМ РОЖДЕНИЯ, АРИША!', s: '7 апреля', kind: 'balloons' },
  5: { t: 'С ДНЁМ РОЖДЕНИЯ, НИКИТА!', s: '14 июня', kind: 'balloons' }
};
function fxDrawEvents(t, W, H) {
  fxDrawBirds(t, W);
  [3, 5].forEach(i => { const cp = checkpoints[i], sx = Math.round(cp.x - camX + 30); if (sx > -20 && sx < W + 20) fxCake(sx, Math.round(cp.y + 8), t); });
  const ev = FX_EVENTS[currentMonthIdx];
  if (ev && gameStarted && !isWalking && t > fxAmbT) {
    fxAmbT = t + (ev.kind === 'balloons' ? .45 : .3);
    fxAmb.push({ x: Math.random() * W, y: H + 20, v: .35 + Math.random() * .5, p: Math.random() * 6.28, k: ev.kind,
      c: ev.kind === 'hearts' ? FX_PINK[Math.random() * 3 | 0] : FX_COL[Math.random() * 6 | 0], s: 10 + Math.random() * 12 });
  }
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = fxAmb.length - 1; i >= 0; i--) {
    const b = fxAmb[i]; b.y -= b.v; const x = b.x + Math.sin(t * 1.5 + b.p) * 8;
    if (b.y < -30) { fxAmb.splice(i, 1); continue; }
    if (b.k === 'balloons') {
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(x, b.y + 9); ctx.lineTo(x + Math.sin(t + b.p) * 3, b.y + 26); ctx.stroke();
      ctx.fillStyle = b.c; ctx.beginPath(); ctx.ellipse(x, b.y, 6.5, 8, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(Math.round(x - 3), Math.round(b.y - 5), 2, 3);
    } else { ctx.globalAlpha = .8; ctx.fillStyle = b.c; ctx.font = `${Math.round(b.s)}px sans-serif`; ctx.fillText('♥', x, b.y); ctx.globalAlpha = 1; }
  }
  ctx.restore();
  fxStep(ctx, fxConf, H);
}

/* ---------- Тосты ---------- */
function fxToast(title, sub, ms) {
  const d = document.createElement('div'); d.className = 'fx-toast';
  d.innerHTML = `<b>${title}</b>${sub ? `<i>${sub}</i>` : ''}`;
  document.querySelector('.game-wrapper').appendChild(d); setTimeout(() => d.remove(), ms || 3700);
}
function fxOnArrive(idx) {
  const ev = FX_EVENTS[idx]; if (!ev) return;
  fxToast(ev.t, ev.s);
  fxConfetti(90, canvas.width / 2, -4, 3.2);
  setTimeout(() => fxConfetti(60, canvas.width * .25, -4, 2.5), 400);
  setTimeout(() => fxConfetti(60, canvas.width * .75, -4, 2.5), 700);
}

/* ---------- Спрятанные предметы ---------- */
const FX_ITEMS = [
  { e: '🐱', n: 'котика из котокафе' }, { e: '🥐', n: 'тот самый синабончик' }, { e: '🐛', n: 'червячка' },
  { e: '🐀', n: 'крыску' }, { e: '🧣', n: 'шарфик' }
].map((it, i) => {
  const x = Math.round((checkpoints[1 + 2 * i].x + checkpoints[2 + 2 * i].x) / 2);
  return Object.assign(it, { x, y: Math.round(getRoadY(x) + (i % 2 ? 1 : -1) * (46 + (i * 7) % 12)) });
});
let fxFound = new Set();
try { fxFound = new Set(JSON.parse(localStorage.getItem('fxFound') || '[]')); } catch (e) {}
const fxBadge = document.createElement('div');
fxBadge.className = 'season-badge'; fxBadge.id = 'fxBadge';
document.querySelector('.right-hud').appendChild(fxBadge);
function fxUpdBadge() { fxBadge.textContent = `🔍 ${fxFound.size}/${FX_ITEMS.length}`; fxBadge.classList.toggle('done', fxFound.size === FX_ITEMS.length); }
fxUpdBadge();

const fxPrize = document.createElement('div');
fxPrize.id = 'fxPrizeModal'; fxPrize.className = 'modal hidden'; fxPrize.style.zIndex = 70;
fxPrize.innerHTML = `<div class="calendar-card" style="max-width:420px;text-align:center;background:linear-gradient(160deg,#fff7f3,#ffe0e8)">
  <h2 class="cal-title" style="color:#d32f2f">ТАЙНЫЙ ПОДАРОК 🎁</h2><p class="memory-note" style="font-size:23px;margin:16px 0"></p>
  <button class="btn-pixel">ОБНИМАЮ 💖</button></div>`;
fxPrize.querySelector('p').textContent = FX_PRIZE_TEXT;
fxPrize.querySelector('button').onclick = () => fxPrize.classList.add('hidden');
document.querySelector('.game-wrapper').appendChild(fxPrize);
function fxOpenPrize() { fxPrize.classList.remove('hidden'); fxConfetti(120, canvas.width / 2, -4, 3.5); }
fxBadge.addEventListener('click', () => { if (fxFound.size === FX_ITEMS.length) fxOpenPrize(); else fxToast('Ищи на карте ✨', `осталось найти: ${FX_ITEMS.length - fxFound.size}`); });

function fxDrawItems(t) {
  fxCats.forEach(c => { fxCatUpdate(c); fxDrawCat(c, t); });
  FX_ITEMS.forEach((it, i) => {
    if (fxFound.has(i)) return;
    const sx = it.x - camX; if (sx < -20 || sx > canvas.width + 20) return;
    const bob = Math.sin(t * 2 + i) * 1.5;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(sx, it.y + 2, 6, 2, 0, 0, 6.283); ctx.fill();
    ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(it.e, sx, it.y - 6 + bob);
    const a = Math.max(0, Math.sin(t * 2.2 + i * 2));
    if (a > .1) { ctx.fillStyle = `rgba(255,250,200,${a.toFixed(2)})`; const px = Math.round(sx + 7), py = Math.round(it.y - 15 + bob); ctx.fillRect(px - 2, py, 5, 1); ctx.fillRect(px, py - 2, 1, 5); }
  });
}
canvas.addEventListener('click', e => {
  if (!gameStarted) return;
  const r = canvas.getBoundingClientRect(), s = Math.max(r.width / canvas.width, r.height / canvas.height);
  const ox = (r.width - canvas.width * s) / 2, oy = (r.height - canvas.height * s) / 2;
  const wx = (e.clientX - r.left - ox) / s + camX, wy = (e.clientY - r.top - oy) / s;
  FX_ITEMS.forEach((it, i) => {
    if (fxFound.has(i) || Math.hypot(wx - it.x, wy - (it.y - 6)) > 17) return;
    fxFound.add(i); try { localStorage.setItem('fxFound', JSON.stringify([...fxFound])); } catch (er) {}
    fxUpdBadge(); fxChime();
    for (let k = 0; k < 5; k++) arrivalHearts.push({ x: it.x + (Math.random() - .5) * 16, y: it.y - 10, vy: -.4 - Math.random() * .3, life: 1 });
    fxConfetti(30, it.x - camX, it.y - 8, 2.2);
    if (fxFound.size === FX_ITEMS.length) { fxToast('Нашла всё! 🎉', 'тебя ждёт подарок'); setTimeout(fxOpenPrize, 1800); }
    else fxToast(`Нашла ${it.n}!`, `${fxFound.size} из ${FX_ITEMS.length}`);
  });
});
document.getElementById('startBtn').addEventListener('click', () => {
  setTimeout(() => fxToast('Найди 5 спрятанных штучек ✨', 'они разбросаны по карте', 4600), 1400);
});

/* ---------- Финал: салют, конфетти, «С Новым годом!» ---------- */
const fxFinale = document.getElementById('finaleOverlay');
const fxFc = document.createElement('canvas'); fxFc.id = 'fxFire'; fxFinale.insertBefore(fxFc, fxFinale.firstChild);
const fxNY = document.createElement('div'); fxNY.id = 'fxNY'; fxFinale.appendChild(fxNY);
const fxF = fxFc.getContext('2d');
let fxRockets = [], fxSparks = [], fxFall = [], fxFireOn = false, fxNextRocket = 0;
function fxNewYear() {
  fxNY.className = ''; void fxNY.offsetWidth;
  fxNY.className = 'show';
  setTimeout(() => { fxNY.classList.add('out'); }, 5200);
  setTimeout(() => { fxNY.className = ''; }, 6600);
}
function fxLaunch(W, H) { fxRockets.push({ x: W * (.12 + Math.random() * .76), y: H, ty: H * (.12 + Math.random() * .3), vy: -(4 + Math.random() * 2), h: Math.random() * 360 }); }
function fxExplode(r) {
  const heart = Math.random() < .35, n = heart ? 48 : 70 + (Math.random() * 30 | 0);
  for (let i = 0; i < n; i++) {
    let vx, vy;
    if (heart) { const a = i / n * 6.283; vx = 16 * Math.pow(Math.sin(a), 3) * .17; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .17; }
    else { const a = Math.random() * 6.283, v = 1 + Math.random() * 3.2; vx = Math.cos(a) * v; vy = Math.sin(a) * v; }
    fxSparks.push({ x: r.x, y: r.y, vx, vy, h: heart ? 345 + Math.random() * 20 : r.h + Math.random() * 40, life: 1 });
  }
}
function fxFireLoop(ms) {
  if (fxFinale.classList.contains('hidden')) { fxFireOn = false; return; }
  const W = fxFinale.clientWidth, H = fxFinale.clientHeight;
  if (fxFc.width !== W || fxFc.height !== H) { fxFc.width = W; fxFc.height = H; }
  const t = ms / 1000;
  fxF.globalCompositeOperation = 'destination-out'; fxF.fillStyle = 'rgba(0,0,0,.2)'; fxF.fillRect(0, 0, W, H);
  fxF.globalCompositeOperation = 'lighter';
  if (t > fxNextRocket) { fxLaunch(W, H); fxNextRocket = t + .6 + Math.random() * 1.1; }
  for (let i = fxRockets.length - 1; i >= 0; i--) {
    const r = fxRockets[i]; r.y += r.vy; r.vy *= .992;
    fxF.fillStyle = `hsl(${r.h},100%,75%)`; fxF.fillRect(r.x, r.y, 2, 6);
    if (r.y <= r.ty) { fxExplode(r); fxRockets.splice(i, 1); }
  }
  for (let i = fxSparks.length - 1; i >= 0; i--) {
    const s = fxSparks[i]; s.vy += .04; s.vx *= .985; s.vy *= .985; s.x += s.vx; s.y += s.vy; s.life -= .011;
    if (s.life <= 0) { fxSparks.splice(i, 1); continue; }
    fxF.fillStyle = `hsla(${s.h},100%,65%,${s.life.toFixed(2)})`; fxF.fillRect(s.x, s.y, 2.2, 2.2);
  }
  fxF.globalCompositeOperation = 'source-over';
  if (Math.random() < .35) { fxPiece(fxFall, Math.random() * W, -6, (Math.random() - .5) * .6, .3); fxFall[fxFall.length - 1].life = 6; }
  fxStep(fxF, fxFall, H);
  requestAnimationFrame(fxFireLoop);
}
function fxStartFinale() {
  if (fxFireOn) return; fxFireOn = true; fxRockets = []; fxSparks = [];
  fxNewYear();
  const W = fxFinale.clientWidth, H = fxFinale.clientHeight;
  for (let i = 0; i < 5; i++) setTimeout(() => fxLaunch(W, H), i * 280);
  requestAnimationFrame(fxFireLoop);
}
new MutationObserver(() => { if (!fxFinale.classList.contains('hidden')) fxStartFinale(); else fxFireOn = false; })
  .observe(fxFinale, { attributes: true, attributeFilter: ['class'] });
document.getElementById('replayHeartBtn').addEventListener('click', fxNewYear);

/* ===========================================================
   ЧАСТЬ 3: загрузка, коты, птицы, звуки, прыжки героев
   =========================================================== */

/* ---------- Экран загрузки ---------- */
(function () {
  const st = document.createElement('style');
  st.textContent = `
  #fxLoader{position:absolute;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;
    background:radial-gradient(circle at 50% 40%,#43306b 0%,#1c1733 55%,#090912 100%);transition:opacity .6s ease;padding:16px;text-align:center}
  #fxLoader.out{opacity:0;pointer-events:none}
  #fxLoader svg{width:78px;height:70px;shape-rendering:crispEdges;animation:fxBeat 1.1s infinite;filter:drop-shadow(0 0 14px rgba(255,77,79,.7))}
  .fxl-title{font-family:'Press Start 2P',monospace;font-size:clamp(12px,3.4vw,18px);color:#f2b700;text-shadow:2px 2px 0 #8b1e24}
  .fxl-text{font-family:'Caveat',cursive;font-size:24px;color:#f3f6fc;min-height:30px}
  .fxl-bar{width:min(260px,70vw);height:16px;border:3px solid #f5c542;background:#1a1530;padding:2px;box-shadow:0 0 14px rgba(245,197,66,.3)}
  .fxl-bar i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,#ff4d4f 0 8px,#ff8a8c 8px 10px)}
  .fxl-pct{font-family:'Press Start 2P',monospace;font-size:10px;color:#ffd43b}
  .fxl-skip{display:none}
  #fxMute{padding:8px 10px}
  `;
  document.head.appendChild(st);

  const L = document.createElement('div'); L.id = 'fxLoader';
  L.innerHTML = `<svg viewBox="0 0 11 10"><path d="M1 1h3v1h3V1h3v3H9v2H8v1H7v1H6v1H5V8H4V7H3V6H2V4H1V1z" fill="#ff4d4f"/><rect x="2" y="2" width="1" height="1" fill="#ffb3b4"/></svg>
    <div class="fxl-title">АРИША ❤ НИКИТА</div><div class="fxl-text">собираем воспоминания…</div>
    <div class="fxl-bar"><i></i></div><div class="fxl-pct">0%</div>
    <button class="btn-pixel btn-secondary fxl-skip">ПРОПУСТИТЬ ▶</button>`;
  document.querySelector('.game-wrapper').appendChild(L);
  const bar = L.querySelector('i'), pct = L.querySelector('.fxl-pct'), txt = L.querySelector('.fxl-text'), skip = L.querySelector('.fxl-skip');

  const srcs = [];
  MEMORIES_DATA.forEach(m => Object.values(m.days).forEach(day => (Array.isArray(day) ? day : [day]).forEach(e => { if (e.type === 'image') srcs.push(e.src); })));
  srcs.push('photos/cat1.jpg', 'photos/cat2.jpg');
  let done = 0, shown = 0, finished = false;
  const t0 = performance.now(), queue = srcs.slice();
  const next = () => {
    const src = queue.shift(); if (!src) return;
    const im = new Image(); im.onload = im.onerror = () => { done++; next(); }; im.src = src;
  };
  for (let i = 0; i < 6; i++) next();
  const finish = () => { if (finished) return; finished = true; clearInterval(iv); L.classList.add('out'); setTimeout(() => L.remove(), 800); };
  skip.onclick = finish;
  const iv = setInterval(() => {
    const target = done / srcs.length;
    shown += (target - shown) * .15 + .002;
    if (shown > target) shown = target;
    const p = Math.min(100, Math.round(shown * 100));
    bar.style.width = p + '%'; pct.textContent = p + '%';
    txt.textContent = p < 45 ? 'собираем воспоминания…' : p < 85 ? 'расставляем звёзды…' : 'почти готово ❤';
    if (performance.now() - t0 > 7000) skip.style.display = 'inline-flex';
    if (done >= srcs.length && shown >= target - .004 && performance.now() - t0 > 1500) finish();
  }, 60);
})();

/* ---------- Звук ---------- */
let fxMuted = false, fxNoiseBuf = null, fxAmbOn = false, fxWindG = null, fxCrG = null, fxStepK = 0;
function fxA() {
  try { fxAC = fxAC || new (window.AudioContext || window.webkitAudioContext)(); if (fxAC.state === 'suspended') fxAC.resume(); return fxAC; } catch (e) { return null; }
}
function fxNoise() {
  const a = fxA();
  if (!fxNoiseBuf) { const b = a.createBuffer(1, a.sampleRate * 2, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; fxNoiseBuf = b; }
  return fxNoiseBuf;
}
function fxStepSnd(season) {
  if (fxMuted) return; const a = fxA(); if (!a) return;
  const P = { winter: ['bandpass', 2600, 1.2, .09, .08], spring: ['lowpass', 900, .7, .05, .09], summer: ['lowpass', 1100, .7, .05, .09], autumn: ['bandpass', 1800, .6, .08, .14] }[season];
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = fxNoise(); f.type = P[0]; f.frequency.value = P[1] * (.85 + Math.random() * .3); f.Q.value = P[2];
  g.gain.setValueAtTime(P[3], a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + P[4]);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime, Math.random() * 1.5, P[4] + .02);
}
function fxStepCheck() {
  const k = Math.floor(walkPhase / Math.PI);
  if (isWalking && k !== fxStepK && gameStarted) fxStepSnd(fxS.id);
  fxStepK = k;
}
function fxTone(f0, f1, dur, gain, type) {
  if (fxMuted) return; const a = fxA(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), n = a.currentTime;
  o.type = type || 'sine'; o.frequency.setValueAtTime(f0, n); o.frequency.exponentialRampToValueAtTime(f1, n + dur);
  g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(gain, n + .015); g.gain.exponentialRampToValueAtTime(.001, n + dur);
  o.connect(g); g.connect(a.destination); o.start(n); o.stop(n + dur + .02);
}
function fxMeow(k) {
  if (fxMuted) return; const a = fxA(); if (!a) return;
  const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(), n = a.currentTime;
  o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 1800;
  o.frequency.setValueAtTime(520 * k, n); o.frequency.linearRampToValueAtTime(900 * k, n + .13); o.frequency.linearRampToValueAtTime(480 * k, n + .45);
  g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(.05, n + .05); g.gain.linearRampToValueAtTime(.035, n + .25); g.gain.exponentialRampToValueAtTime(.001, n + .5);
  o.connect(f); f.connect(g); g.connect(a.destination); o.start(n); o.stop(n + .55);
}
function fxChirp() {
  const k = 2 + (Math.random() * 3 | 0);
  for (let i = 0; i < k; i++) setTimeout(() => { const f = 2600 + Math.random() * 900; fxTone(f, f + 700, .07, .018, 'sine'); }, i * 110);
}
function fxAmbientStart() {
  const a = fxA(); if (!a || fxAmbOn) return; fxAmbOn = true;
  const s = a.createBufferSource(), f = a.createBiquadFilter();
  s.buffer = fxNoise(); s.loop = true; f.type = 'lowpass'; f.frequency.value = 500;
  fxWindG = a.createGain(); fxWindG.gain.value = 0;
  const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = .12; lg.gain.value = 200; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
  s.connect(f); f.connect(fxWindG); fxWindG.connect(a.destination); s.start();
  const o = a.createOscillator(), am = a.createGain(), m = a.createOscillator(), mg = a.createGain();
  o.frequency.value = 4300; am.gain.value = 0; m.type = 'sine'; m.frequency.value = 8; mg.gain.value = .5;
  m.connect(mg); mg.connect(am.gain); fxCrG = a.createGain(); fxCrG.gain.value = 0;
  o.connect(am); am.connect(fxCrG); fxCrG.connect(a.destination); o.start(); m.start();
  setInterval(() => {
    if (!fxWindG) return;
    const wind = { winter: .06, spring: .025, summer: .012, autumn: .045 }[fxS.id] || .02;
    const cr = Math.min(.016, (fxS.id === 'summer' ? .01 : 0) + (fxNight > .3 ? .012 : 0));
    fxWindG.gain.setTargetAtTime(fxMuted ? 0 : wind, a.currentTime, .6);
    fxCrG.gain.setTargetAtTime(fxMuted ? 0 : cr, a.currentTime, .6);
  }, 500);
  (function loop() {
    setTimeout(() => {
      if (!fxMuted && gameStarted && fxNight < .4 && (fxS.id === 'spring' || fxS.id === 'summer' || (fxS.id === 'autumn' && Math.random() < .3))) fxChirp();
      loop();
    }, 2500 + Math.random() * 4000);
  })();
}
document.getElementById('startBtn').addEventListener('click', () => { fxA(); fxAmbientStart(); });
const fxMuteBtn = document.createElement('button');
fxMuteBtn.id = 'fxMute'; fxMuteBtn.className = 'btn-pixel btn-secondary'; fxMuteBtn.textContent = '🔊';
fxMuteBtn.onclick = () => { fxMuted = !fxMuted; fxMuteBtn.textContent = fxMuted ? '🔇' : '🔊'; const m = document.getElementById('bgMusic'); if (m) m.muted = fxMuted; };
document.getElementById('bottomBar').appendChild(fxMuteBtn);

/* ---------- Прыжки героев и котиков по тапу ---------- */
let fxHopT = -99;
const fxHop = (t, d) => { const p = (t - fxHopT - d) / .5; return p > 0 && p < 1 ? Math.sin(p * Math.PI) * 11 : 0; };

/* ---------- Коты ---------- */
// ✏️ Подписи к фото и места на карте можно менять здесь
const FX_CATS = [
  { photo: 'photos/cat1.jpg', cap: 'маруська 😼', ax: 440, off: 38, fold: true, k: .85,
    P: { B: '#b08a5a', D: '#4a3320', W: '#e8d9b8', E: '#f2c230', N: '#d99a8a', O: '#2a1b10' } },
  { photo: 'photos/cat2.jpg', cap: 'тимосавеле 😼', ax: 1700, off: -40, white: true, k: 1.1,
    P: { B: '#a3a9ae', D: '#565c62', W: '#ffffff', E: '#d4d36a', N: '#e08a8a', O: '#23262a' } }
].map(c => Object.assign(c, { x: c.ax, tx: c.ax, state: 'sit', timer: 100 + Math.random() * 200, face: 1, hop: 0, say: 0, taps: 0, phase: Math.random() * 6 }));

function fxCatUpdate(c) {
  if (c.state === 'sit') {
    if (Math.abs(playerPos.x - c.x) < 90) c.face = playerPos.x > c.x ? 1 : -1;
    if (--c.timer <= 0) { c.tx = c.ax + (Math.random() * 2 - 1) * 70; c.state = 'walk'; }
  } else {
    const dx = c.tx - c.x; c.face = dx > 0 ? 1 : -1; c.x += Math.sign(dx) * .4; c.phase += .3;
    if (Math.abs(dx) < 1) { c.state = 'sit'; c.timer = 150 + Math.random() * 300; }
  }
}
function fxDrawCat(c, t) {
  const sx = Math.round(c.x - camX); if (sx < -30 || sx > canvas.width + 30) return;
  const y0 = Math.round(getRoadY(c.x) + c.off), P = c.P, hp = c.hop ? (t - c.hop) / .5 : 1;
  const hy = hp < 1 ? Math.round(Math.sin(hp * Math.PI) * 12) : 0, walk = c.state === 'walk', lift = walk && Math.sin(c.phase) > 0;
  const r = (col, x, y, w, h) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };
  ctx.save(); ctx.translate(sx, y0);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 0, 9, 2.4, 0, 0, 6.283); ctx.fill();
  ctx.translate(0, -hy); ctx.scale(c.face, 1);
  for (let i = 0; i < 6; i++) { const wag = Math.round(Math.sin(t * 3 + c.phase + i * .7) * (1 + i * .3)); r(i > 3 ? P.D : P.B, -9 - Math.min(i, 2) + wag, Math.round(-9 - i * 1.4), 2, 2); }
  r(P.B, -7, lift ? -3 : -4, 2, lift ? 3 : 4); r(P.O, -8, -10, 13, 7); r(P.B, -7, -9, 11, 5);
  r(P.D, -5, -9, 1, 3); r(P.D, -2, -9, 1, 3); r(P.D, 1, -9, 1, 3);
  if (c.white) { r(P.W, -6, -5, 10, 1); r(P.W, 2, -8, 2, 3); }
  r(P.B, 2, lift ? -4 : -3, 2, lift ? 4 : 3); r(c.white ? P.W : P.B, 2, -1, 2, 1);
  r(P.O, 3, -16, 9, 8); r(P.B, 4, -15, 7, 6);
  if (c.fold) { r(P.D, 3, -17, 3, 2); r(P.D, 9, -17, 3, 2); r(P.D, 6, -15, 1, 2); r(P.D, 8, -15, 1, 1); r(P.D, 5, -14, 2, 1); r(P.D, 8, -14, 2, 1); }
  else { r(P.O, 3, -19, 3, 3); r(P.O, 9, -19, 3, 3); r(P.B, 4, -18, 1, 2); r(P.B, 10, -18, 1, 2); r(P.W, 7, -15, 1, 2); }
  if (((t * .6 + c.phase) % 5) < .15) { r(P.O, 5, -13, 2, 1); r(P.O, 8, -13, 2, 1); }
  else { r(P.E, 5, -13, 2, 2); r(P.E, 8, -13, 2, 2); r(P.O, 6, -13, 1, 2); r(P.O, 9, -13, 1, 2); }
  r(P.N, 7, -11, 1, 1); r(P.W, 6, -10, 3, 1);
  ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fillRect(10, -11, 3, 1); ctx.fillRect(10, -9, 3, 1);
  ctx.restore();
  if (c.say > t) {
    ctx.save(); ctx.font = "bold 8px 'Rubik', sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = Math.round(ctx.measureText('мяу!').width) + 10, by = y0 - 34 - hy;
    ctx.fillStyle = '#2b2118'; ctx.fillRect(sx - w / 2 - 1, by - 1, w + 2, 13); ctx.fillStyle = '#fffdf7'; ctx.fillRect(sx - w / 2, by, w, 11);
    ctx.fillStyle = '#221c16'; ctx.fillText('мяу!', sx, by + 6); ctx.restore();
  }
}

const fxCatModal = document.createElement('div');
fxCatModal.className = 'modal hidden'; fxCatModal.style.zIndex = 70;
fxCatModal.innerHTML = `<div class="calendar-card" style="max-width:340px;align-items:center;text-align:center">
  <div class="polaroid-frame" style="width:100%"><img style="width:100%;max-height:52vh;object-fit:cover;display:block"><div class="polaroid-caption" style="margin:8px 0 2px"></div></div>
  <button class="btn-pixel" style="margin-top:12px">ЗАКРЫТЬ</button></div>`;
fxCatModal.querySelector('button').onclick = () => fxCatModal.classList.add('hidden');
document.querySelector('.game-wrapper').appendChild(fxCatModal);

canvas.addEventListener('click', e => {
  if (!gameStarted) return;
  const rc = canvas.getBoundingClientRect(), s = Math.max(rc.width / canvas.width, rc.height / canvas.height);
  const wx = (e.clientX - rc.left - (rc.width - canvas.width * s) / 2) / s + camX, wy = (e.clientY - rc.top - (rc.height - canvas.height * s) / 2) / s;
  const now = performance.now() / 1000;
  for (const c of fxCats) {
    const y0 = getRoadY(c.x) + c.off;
    if (Math.abs(wx - c.x) < 13 && wy > y0 - 24 && wy < y0 + 5) {
      c.hop = now; c.say = now + 1.3; c.taps++; fxMeow(c.k);
      for (let i = 0; i < 3; i++) arrivalHearts.push({ x: c.x + (Math.random() - .5) * 10, y: y0 - 18, vy: -.4 - Math.random() * .3, life: 1 });
      if (c.taps % 3 === 0) setTimeout(() => {
        fxCatModal.querySelector('img').src = c.photo; fxCatModal.querySelector('.polaroid-caption').textContent = c.cap; fxCatModal.classList.remove('hidden');
      }, 500);
      return;
    }
  }
  if (Math.abs(wx - playerPos.x) < 20 && wy > playerPos.y - 27 && wy < playerPos.y + 3) {
    fxHopT = now; fxTone(520, 780, .12, .04, 'square');
    arrivalHearts.push({ x: playerPos.x, y: playerPos.y - 26, vy: -.45, life: 1 });
  }
});
const fxCats = FX_CATS;

/* ---------- Птицы ---------- */
const fxBirds = []; let fxBirdT = 4;
function fxDrawBirds(t, W) {
  if (gameStarted && fxS.id !== 'winter' && fxNight < .5 && t > fxBirdT && fxBirds.length === 0) {
    fxBirdT = t + 9 + Math.random() * 12; const dir = Math.random() < .5 ? 1 : -1, base = 25 + Math.random() * 80, n = 3 + (Math.random() * 3 | 0);
    for (let i = 0; i < n; i++) fxBirds.push({ x: dir > 0 ? -12 - i * 15 : W + 12 + i * 15, y: base + (i % 2 ? 6 : -4) + i * 2, v: dir * (.9 + Math.random() * .2), p: Math.random() * 6 });
    fxChirp();
  }
  fxBirds.forEach(b => {
    b.x += b.v; const up = Math.sin(t * 14 + b.p) > 0, x = Math.round(b.x), y = Math.round(b.y + Math.sin(t * 2 + b.p) * 2);
    ctx.fillStyle = 'rgba(0,0,30,.12)'; ctx.fillRect(x - 1, y + 38, 3, 1);
    ctx.fillStyle = 'rgba(40,36,60,.9)'; ctx.fillRect(x - 1, y, 3, 1);
    if (up) { ctx.fillRect(x - 3, y - 1, 2, 1); ctx.fillRect(x + 2, y - 1, 2, 1); } else { ctx.fillRect(x - 3, y + 1, 2, 1); ctx.fillRect(x + 2, y + 1, 2, 1); }
  });
  for (let i = fxBirds.length - 1; i >= 0; i--) if (fxBirds[i].x < -60 || fxBirds[i].x > W + 60) fxBirds.splice(i, 1);
}
