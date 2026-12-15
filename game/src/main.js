// Mothlight Market: six painted twin pictures, one moth, and every difference hiding
// in plain sight. This file wires the engine, painters, sound and DOM into the game.
import { LEVELS } from './levels.js';
import {
  createGame, markAt, useHint, tick, remaining, starRating, formatClock,
} from './engine.js';
import { PANEL_W, PANEL_H, rr, circle, line, text, glow } from './paint.js';
import { paintMarket, paintHarbor, paintGreenhouse } from './scenes-a.js';
import { paintCamp, paintBakery, paintObservatory } from './scenes-b.js';
import { SoundBox } from './audio.js';

const PAINTERS = {
  market: paintMarket, harbor: paintHarbor, greenhouse: paintGreenhouse,
  camp: paintCamp, bakery: paintBakery, observatory: paintObservatory,
};
const VIEW = { w: 1560, h: 600, panelW: 752, panelH: 554, y: 23, leftX: 16, rightX: 792 };
const $ = (id) => document.getElementById(id);
const canvas = $('stage');
const ctx = canvas.getContext('2d');
const sound = new SoundBox();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const store = loadStore();
let game = createGame(0, false);
let sceneLeft = null;
let sceneRight = null;
let lensOn = false;
let pointer = { x: -99, y: -99, panel: 0, inside: false };
let reticle = { x: 380, y: 280, panel: 0, shown: false };
let particles = [];
let foundAt = new Map();
let toastUntil = 0;
let lastHud = '';
let overlayMode = null;

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem('mothlight-market') || '{}');
  } catch {
    return {};
  }
}

function saveStore() {
  try {
    localStorage.setItem('mothlight-market', JSON.stringify(store));
  } catch { /* private mode: progress simply does not persist */ }
}

function renderScenes() {
  const painter = PAINTERS[game.level.id];
  sceneLeft = document.createElement('canvas');
  sceneRight = document.createElement('canvas');
  for (const [target, changed] of [
    [sceneLeft, new Set()],
    [sceneRight, new Set(game.level.diffs.map((diff) => diff.id))],
  ]) {
    target.width = PANEL_W;
    target.height = PANEL_H;
    painter(target.getContext('2d'), changed);
  }
}

function startLevel(index, relaxed = $('relaxedToggle').checked) {
  game = createGame(index, relaxed);
  foundAt = new Map();
  particles = [];
  lensOn = false;
  $('lensBtn').classList.remove('on');
  renderScenes();
  hideOverlay();
  announce(`${game.level.place}: find ${game.level.diffs.length} differences.`);
  syncHud(true);
}

function panelOrigin(panel) {
  return { x: panel === 0 ? VIEW.leftX : VIEW.rightX, y: VIEW.y };
}

function toPanel(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * VIEW.w;
  const y = ((clientY - rect.top) / rect.height) * VIEW.h;
  for (const panel of [0, 1]) {
    const origin = panelOrigin(panel);
    if (x >= origin.x && x <= origin.x + VIEW.panelW && y >= origin.y && y <= origin.y + VIEW.panelH) {
      return {
        panel,
        x: ((x - origin.x) / VIEW.panelW) * PANEL_W,
        y: ((y - origin.y) / VIEW.panelH) * PANEL_H,
        viewX: x,
        viewY: y,
      };
    }
  }
  return null;
}

function burst(panel, x, y) {
  const origin = panelOrigin(panel);
  const vx = origin.x + (x / PANEL_W) * VIEW.panelW;
  const vy = origin.y + (y / PANEL_H) * VIEW.panelH;
  for (let i = 0; i < 26; i += 1) {
    const angle = (i / 26) * Math.PI * 2;
    const speed = 60 + (i % 5) * 26;
    particles.push({
      x: vx, y: vy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 34,
      life: 0.85, hue: ['#ffd166', '#7df9d4', '#ff9ecb', '#fff3b0'][i % 4],
    });
  }
}

function doMark(x, y, panel) {
  const before = new Set(game.found);
  const result = markAt(game, x, y, panel);
  if (result === 'found') {
    const id = game.foundOrder[game.foundOrder.length - 1];
    const diff = game.level.diffs.find((item) => item.id === id);
    foundAt.set(id, game.elapsed);
    burst(0, diff.x, diff.y);
    burst(1, diff.x, diff.y);
    sound.found(game.streak);
    showToast(`✓ ${diff.label}`);
    announce(`${diff.label}. ${remaining(game)} left.`);
    if (game.status === 'won') onWin();
  } else if (result === 'wrong') {
    sound.wrong();
    showToast(game.relaxed ? '✗ They agree there' : '✗ −5 seconds');
    announce(game.message);
    if (game.status === 'lost') onLose();
  }
  void before;
  syncHud(true);
}

function onWin() {
  sound.win();
  const stars = starRating(game);
  store.stars = store.stars || {};
  store.stars[game.level.id] = Math.max(store.stars[game.level.id] || 0, stars);
  store.unlocked = Math.max(store.unlocked || 1, Math.min(LEVELS.length, game.levelIndex + 2));
  store.best = store.best || {};
  store.best[game.level.id] = Math.max(store.best[game.level.id] || 0, game.score);
  saveStore();
  const next = game.levelIndex + 1;
  showOverlay(`
    <div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <h2>${game.level.name} cleared!</h2>
    <p>Score <b>${game.score.toLocaleString()}</b> · time bonus ${game.timeBonus || 0} ·
       ${game.mistakes} wrong clicks · best streak ×${game.bestStreak}</p>
    <p>${next < LEVELS.length
      ? `Next: <b>${LEVELS[next].name}</b> — ${LEVELS[next].diffs.length} differences are hiding there.`
      : 'That was the last scene. The moths bow to you, champion spotter.'}</p>
    <div class="row">
      ${next < LEVELS.length ? '<button class="primary" data-act="next">Next scene →</button>' : ''}
      <button data-act="replay">Replay</button>
      <button data-act="atlas">Scene atlas</button>
    </div>`);
}

function onLose() {
  sound.lose();
  showOverlay(`
    <h2>The moths win this round</h2>
    <p>${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} stayed hidden in
       <b>${game.level.name}</b>. Score ${game.score.toLocaleString()}.</p>
    <p>Tip: sweep one picture corner to corner, then check the same corner in its twin.
       The magnifier and a hint or two are cheaper than a wrong click.</p>
    <div class="row">
      <button class="primary" data-act="replay">Try again</button>
      <button data-act="relaxed">Play relaxed</button>
      <button data-act="atlas">Scene atlas</button>
    </div>`);
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  toastUntil = performance.now() + 1900;
}

function announce(message) {
  $('status').textContent = message;
  $('message').textContent = message;
}

function showOverlay(html) {
  overlayMode = 'open';
  $('overlayCard').innerHTML = html;
  $('overlay').classList.remove('hidden');
  for (const button of $('overlayCard').querySelectorAll('button[data-act]')) {
    button.addEventListener('click', () => overlayAction(button.dataset.act, button.dataset.level));
  }
  for (const card of $('overlayCard').querySelectorAll('.card:not(.locked)')) {
    card.addEventListener('click', () => startLevel(Number(card.dataset.level)));
  }
}

function hideOverlay() {
  overlayMode = null;
  $('overlay').classList.add('hidden');
}

function overlayAction(action, level) {
  sound.click();
  if (action === 'next') startLevel(game.levelIndex + 1);
  else if (action === 'replay') startLevel(game.levelIndex);
  else if (action === 'relaxed') { $('relaxedToggle').checked = true; startLevel(game.levelIndex, true); }
  else if (action === 'atlas') showAtlas();
  else if (action === 'resume') { game.status = 'playing'; hideOverlay(); }
  else if (action === 'level') startLevel(Number(level));
  else if (action === 'close') hideOverlay();
}

function showAtlas() {
  const unlocked = shot ? LEVELS.length : (store.unlocked || 1);
  const totalStars = LEVELS.reduce((sum, level) => sum + ((store.stars || {})[level.id] || 0), 0);
  showOverlay(`
    <h2>✦ Mothlight Market ✦</h2>
    <p>Six twin pictures, ${LEVELS.reduce((sum, level) => sum + level.diffs.length, 0)} hidden
       differences, one very patient moth. Campaign stars: <b>${totalStars} / 18</b></p>
    <div class="howto">
      <div><b>👀</b>Click a difference in <b>either</b> picture — both twins get marked.</div>
      <div><b>🔥</b>Quick finds build your streak multiplier. Wrong clicks cost 5 seconds.</div>
      <div><b>💡</b>Hints make the moth circle a hiding spot. The lens zooms in close.</div>
    </div>
    <div class="atlas">
      ${LEVELS.map((level, index) => `
        <button class="card ${index >= unlocked ? 'locked' : ''}" data-level="${index}">
          <canvas width="380" height="280" data-thumb="${level.id}"></canvas>
          <h3>${index + 1}. ${level.name}</h3>
          <p>${level.blurb}</p>
          <div class="meta"><span>${level.diffs.length} differences</span>
          <span>${index >= unlocked ? '🔒 locked' : '★'.repeat((store.stars || {})[level.id] || 0) || 'not cleared'}</span></div>
        </button>`).join('')}
    </div>
    <div class="row"><button class="primary" data-act="close">Back to the hunt</button></div>`);
  for (const thumb of $('overlayCard').querySelectorAll('canvas[data-thumb]')) {
    const tctx = thumb.getContext('2d');
    tctx.save();
    tctx.scale(380 / PANEL_W, 280 / PANEL_H);
    PAINTERS[thumb.dataset.thumb](tctx, new Set());
    tctx.restore();
  }
}

function syncHud(force = false) {
  const left = remaining(game);
  const clock = game.relaxed ? '∞ relaxed' : formatClock(game.timeLeft);
  const key = [left, game.score, game.streak, clock, game.hintsLeft, game.level.id, game.status].join('|');
  if (!force && key === lastHud) return;
  lastHud = key;
  $('levelName').textContent = `Level ${game.levelIndex + 1} · ${game.level.name} — ${game.level.place}`;
  $('leftCount').textContent = left;
  $('score').textContent = game.score.toLocaleString();
  $('streak').textContent = `×${Math.max(1, game.streak)}`;
  $('hintCount').textContent = game.hintsLeft;
  $('hintBtn').disabled = game.hintsLeft <= 0 || game.status !== 'playing';
  $('timerText').textContent = clock;
  const fraction = game.relaxed ? 1 : game.timeLeft / game.level.time;
  $('timerFill').style.width = `${Math.max(0, fraction * 100)}%`;
  $('timerWrap').classList.toggle('low', !game.relaxed && game.timeLeft <= 30 && game.status === 'playing');
  $('foundDots').innerHTML = game.level.diffs.map((diff) =>
    `<span class="dot ${game.found.has(diff.id) ? 'found' : ''}">${game.found.has(diff.id) ? '✓' : ''}</span>`).join('');
}

function drawPanel(panel, image, label) {
  const origin = panelOrigin(panel);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, VIEW.panelW, VIEW.panelH, 20);
  ctx.clip();
  ctx.drawImage(image, origin.x, origin.y, VIEW.panelW, VIEW.panelH);
  // Found markers: a golden ring and check on both twins.
  for (const diff of game.level.diffs) {
    if (!game.found.has(diff.id)) continue;
    const x = origin.x + (diff.x / PANEL_W) * VIEW.panelW;
    const y = origin.y + (diff.y / PANEL_H) * VIEW.panelH;
    const age = game.elapsed - (foundAt.get(diff.id) ?? -9);
    const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.35 : 1;
    const r = Math.max(30, diff.r * 0.82) * pop;
    glow(ctx, x, y, r * 1.7, 'rgba(255,209,102,.45)');
    circle(ctx, x, y, r, null, '#ffd166');
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#fff3b0';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, x + r * 0.72, y - r * 0.72, 15, '#ffd166', '#7c2d12');
    text(ctx, '✓', x + r * 0.72, y - r * 0.71, 19, '#7c2d12');
  }
  // Hint: the moth circles one hiding difference.
  if (game.hintId && game.elapsed < game.hintUntil) {
    const diff = game.level.diffs.find((item) => item.id === game.hintId);
    const x = origin.x + (diff.x / PANEL_W) * VIEW.panelW;
    const y = origin.y + (diff.y / PANEL_H) * VIEW.panelH;
    const pulse = 78 + Math.sin(game.elapsed * 6) * 12;
    ctx.setLineDash([12, 10]);
    circle(ctx, x, y, pulse, null, '#7df9d4');
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#7df9d4';
    ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    const angle = game.elapsed * 2.6;
    text(ctx, '✦', x + Math.cos(angle) * pulse, y + Math.sin(angle) * pulse, 30, '#fef9c3');
  }
  // Wrong clicks flash a red cross where they landed.
  for (const mark of game.wrongMarks) {
    if (mark.panel !== panel) continue;
    const x = origin.x + (mark.x / PANEL_W) * VIEW.panelW;
    const y = origin.y + (mark.y / PANEL_H) * VIEW.panelH;
    const fade = 1 - (game.elapsed - mark.at) / 1.1;
    ctx.globalAlpha = Math.max(0, fade);
    line(ctx, x - 18, y - 18, x + 18, y + 18, '#ef4444', 8);
    line(ctx, x + 18, y - 18, x - 18, y + 18, '#ef4444', 8);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, VIEW.panelW, VIEW.panelH, 20);
  ctx.strokeStyle = 'rgba(255,233,184,.65)';
  ctx.lineWidth = 3;
  ctx.stroke();
  rr(ctx, origin.x + 14, origin.y + 12, 118, 34, 17, 'rgba(20,10,40,.78)');
  text(ctx, label, origin.x + 73, origin.y + 30, 19, '#ffe9b8');
}

function drawLens() {
  if (!lensOn || !pointer.inside) return;
  const image = pointer.panel === 0 ? sceneLeft : sceneRight;
  const origin = panelOrigin(pointer.panel);
  const viewX = origin.x + (pointer.x / PANEL_W) * VIEW.panelW;
  const viewY = origin.y + (pointer.y / PANEL_H) * VIEW.panelH;
  const radius = 118;
  const zoom = 2.1;
  ctx.save();
  ctx.beginPath();
  ctx.arc(viewX, viewY, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#1d1238';
  ctx.fillRect(viewX - radius, viewY - radius, radius * 2, radius * 2);
  ctx.drawImage(image,
    pointer.x - (radius / zoom) * (PANEL_W / VIEW.panelW),
    pointer.y - (radius / zoom) * (PANEL_H / VIEW.panelH),
    ((radius * 2) / zoom) * (PANEL_W / VIEW.panelW),
    ((radius * 2) / zoom) * (PANEL_H / VIEW.panelH),
    viewX - radius, viewY - radius, radius * 2, radius * 2);
  ctx.restore();
  circle(ctx, viewX, viewY, radius, null, '#ffd166');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(viewX, viewY, radius, 0, Math.PI * 2); ctx.stroke();
  line(ctx, viewX + radius * 0.72, viewY + radius * 0.72, viewX + radius * 1.18, viewY + radius * 1.18, '#92400e', 16);
  line(ctx, viewX - 14, viewY, viewX + 14, viewY, 'rgba(255,243,176,.9)', 3);
  line(ctx, viewX, viewY - 14, viewX, viewY + 14, 'rgba(255,243,176,.9)', 3);
}

function drawReticle() {
  if (!reticle.shown) return;
  const origin = panelOrigin(reticle.panel);
  const x = origin.x + (reticle.x / PANEL_W) * VIEW.panelW;
  const y = origin.y + (reticle.y / PANEL_H) * VIEW.panelH;
  circle(ctx, x, y, 26, null, '#7df9d4');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#7df9d4';
  ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
  line(ctx, x - 38, y, x - 14, y, '#7df9d4', 4);
  line(ctx, x + 14, y, x + 38, y, '#7df9d4', 4);
  line(ctx, x, y - 38, x, y - 14, '#7df9d4', 4);
  line(ctx, x, y + 14, x, y + 38, '#7df9d4', 4);
}

function draw(now) {
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  bg.addColorStop(0, '#2a1a52');
  bg.addColorStop(1, '#1a0f36');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  drawPanel(0, sceneLeft, 'ORIGINAL');
  drawPanel(1, sceneRight, 'THE TWIN');
  // Centre divider with the moth emblem.
  rr(ctx, 772, 23, 16, VIEW.panelH, 8, '#3b2566');
  circle(ctx, 780, 300, 30, '#ffb454', '#ffe9b8');
  text(ctx, '✦', 780, 301, 32, '#2a1608');
  drawLens();
  drawReticle();
  for (const particle of particles) {
    ctx.globalAlpha = Math.max(0, particle.life / 0.85);
    circle(ctx, particle.x, particle.y, 4.5, particle.hue);
  }
  ctx.globalAlpha = 1;
  if (performance.now() > toastUntil) $('toast').classList.remove('show');
  void now;
}

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  if (!shot) {
    const was = game.status;
    tick(game, dt);
    if (was === 'playing' && game.status === 'lost') onLose();
    for (const particle of particles) {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 130 * dt;
      particle.life -= dt;
    }
    particles = particles.filter((particle) => particle.life > 0);
  }
  draw(now);
  syncHud();
  requestAnimationFrame(frame);
}

canvas.addEventListener('pointermove', (event) => {
  const point = toPanel(event.clientX, event.clientY);
  if (point) pointer = { ...point, inside: true };
  else pointer.inside = false;
});
canvas.addEventListener('pointerleave', () => { pointer.inside = false; });
canvas.addEventListener('click', (event) => {
  if (overlayMode) return;
  const point = toPanel(event.clientX, event.clientY);
  if (point) doMark(point.x, point.y, point.panel);
});

function toggleLens() {
  lensOn = !lensOn;
  $('lensBtn').classList.toggle('on', lensOn);
  announce(lensOn ? 'Magnifier on — move over a picture to zoom in.' : 'Magnifier off.');
}

function pauseGame() {
  if (game.status !== 'playing') return;
  game.status = 'paused';
  showOverlay(`
    <h2>Paused</h2>
    <p>The twins wait patiently. ${remaining(game)} differences still hide in ${game.level.name}.</p>
    <div class="row">
      <button class="primary" data-act="resume">Keep hunting</button>
      <button data-act="replay">Restart scene</button>
      <button data-act="atlas">Scene atlas</button>
    </div>`);
}

$('hintBtn').addEventListener('click', () => {
  const diff = useHint(game);
  if (diff) { sound.hint(); announce(game.message); syncHud(true); }
});
$('lensBtn').addEventListener('click', toggleLens);
$('pauseBtn').addEventListener('click', pauseGame);
$('menuBtn').addEventListener('click', showAtlas);
$('soundBtn').addEventListener('click', () => {
  sound.muted = !sound.muted;
  $('soundBtn').textContent = sound.muted ? '✕' : '♪';
  $('soundBtn').classList.toggle('on', sound.muted);
});
$('relaxedToggle').addEventListener('change', (event) => {
  startLevel(game.levelIndex, event.target.checked);
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'escape') { overlayMode ? hideOverlay() : showAtlas(); return; }
  if (overlayMode) return;
  if (key === 'h') $('hintBtn').click();
  else if (key === 'm') toggleLens();
  else if (key === 'p') pauseGame();
  else if (key === 'r') startLevel(game.levelIndex);
  else if (key >= '1' && key <= '6') {
    const index = Number(key) - 1;
    if (index < (store.unlocked || 1) || shot) startLevel(index);
  } else if (key.startsWith('arrow') || key === 'enter' || key === 'tab') {
    event.preventDefault();
    reticle.shown = true;
    const step = event.shiftKey ? 42 : 18;
    if (key === 'arrowleft') reticle.x = Math.max(8, reticle.x - step);
    if (key === 'arrowright') reticle.x = Math.min(PANEL_W - 8, reticle.x + step);
    if (key === 'arrowup') reticle.y = Math.max(8, reticle.y - step);
    if (key === 'arrowdown') reticle.y = Math.min(PANEL_H - 8, reticle.y + step);
    if (key === 'tab') reticle.panel = reticle.panel === 0 ? 1 : 0;
    if (key === 'enter') doMark(reticle.x, reticle.y, reticle.panel);
  }
});

/** Screenshot staging: real game states, frozen mid-hunt so the frame reads at a glance. */
function stageShot(name) {
  const stage = (levelIndex, foundCount, timeLeft, score, streak, message) => {
    game = createGame(levelIndex, false);
    renderScenes();
    game.elapsed = 64;
    for (const diff of game.level.diffs.slice(0, foundCount)) {
      game.found.add(diff.id);
      game.foundOrder.push(diff.id);
      foundAt.set(diff.id, 40);
    }
    game.timeLeft = timeLeft;
    game.score = score;
    game.streak = streak;
    game.bestStreak = streak;
    announce(message);
    syncHud(true);
  };
  if (name === 'scene') {
    const index = Math.max(0, Math.min(5, Number(params.get('level') || 0)));
    stage(index, 3, 140, 1200, 3, 'Scene check.');
  } else if (name === 'harbor') {
    stage(1, 3, 118, 1450, 3, 'The lighthouse went dark — 5 still hiding. Hint circling, lens on the sail.');
    game.hintsLeft = 2;
    game.hintId = 'buoy';
    game.hintUntil = 9999;
    lensOn = true;
    $('lensBtn').classList.add('on');
    pointer = { x: 372, y: 250, panel: 1, inside: true };
    showToast('✓ A sail stripe changed');
    toastUntil = performance.now() + 999999;
  } else if (name === 'observatory') {
    stage(5, 6, 96, 3200, 4, 'Six found in the final scene — four quiet lies remain.');
    showToast('✓ The planet lost its ring');
    toastUntil = performance.now() + 999999;
  } else if (name === 'atlas') {
    stage(0, 0, 180, 0, 1, 'Choose a scene.');
    store.stars = { market: 3, harbor: 2, greenhouse: 3 };
    showAtlas();
  } else {
    stage(0, 4, 132, 1850, 4, 'Four found — three still hiding among the lanterns.');
    showToast('✓ A moth arrived  +350');
    toastUntil = performance.now() + 999999;
  }
  syncHud(true);
}

if (shot) stageShot(shot);
else {
  renderScenes();
  announce('Find 7 differences between the twins. Click either picture to mark one.');
  syncHud(true);
}
requestAnimationFrame(frame);
