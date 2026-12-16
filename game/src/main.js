// The Night Post Office, deep-atlas edition — game state, five modes (Cozy,
// Classic, Blitz, Marathon, Daily), input, timer, tiered hints, magnifier,
// the named-shift ledger, atlas progress and overlays. Painting lives in
// paint.js; this file only decides what a click means.

import { SCENES, PICTURE_W, PICTURE_H, totalDiffs, atlasProgress } from './scenes.js';
import { paintScene } from './paint.js';
import {
  setSoundEnabled, soundEnabled, playFind, playMiss, playHint,
  playTick, playComplete, playTimeUp, playClick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  chapters: $('chapters'), sceneName: $('scene-name'), counter: $('counter'), dots: $('dots'),
  timer: $('timer'), timerChip: $('timer-chip'), score: $('score'), streak: $('streak'),
  streakChip: $('streak-chip'), accuracy: $('accuracy'), atlas: $('atlas'),
  timefill: $('timefill'), atlasfill: $('atlasfill'),
  message: $('message'), hintBtn: $('hint-btn'), hintsLeft: $('hints-left'),
  lensBtn: $('lens-btn'), pauseBtn: $('pause-btn'), restartBtn: $('restart-btn'),
  soundBtn: $('sound-btn'), overlay: $('overlay-card'), cardTitle: $('card-title'),
  cardBody: $('card-body'), cardStars: $('card-stars'),
  cardPrimary: $('card-primary'), cardSecondary: $('card-secondary'),
  cardTertiary: $('card-tertiary'), pauseVeil: $('pause-veil'),
  leftCard: $('left-card'), rightCard: $('right-card'),
  checklistItems: $('checklist-items'), checklistCount: $('checklist-count'),
  dailyBtn: $('daily-btn'),
};
const panels = [
  { side: 'left', canvas: $('left'), overlay: $('left-overlay'), alt: false, card: els.leftCard },
  { side: 'right', canvas: $('right'), overlay: $('right-overlay'), alt: true, card: els.rightCard },
];
for (const panel of panels) {
  panel.ctx = panel.canvas.getContext('2d');
  panel.octx = panel.overlay.getContext('2d');
}

// Five ways to hunt the same atlas. Cozy is for slow evenings, Blitz for
// people who sort parcels at a sprint, Classic is the house rules, Marathon
// runs all eighteen chapters back to back on one running score, and Daily
// (the fifth button) deals today's seeded chapter under Classic rules.
const MODES = {
  cozy: {
    label: 'Cozy', timeMult: 2, hints: 6, missPenalty: 0, hintCost: 0, scoreMult: 1,
    blurb: 'Cozy mode: double time, six free hints, misses cost nothing.',
  },
  classic: {
    label: 'Classic', timeMult: 1, hints: 3, missPenalty: 5, hintCost: 40, scoreMult: 1,
    blurb: 'Classic mode: a miss costs 5 seconds, a hint 40 points.',
  },
  blitz: {
    label: 'Blitz', timeMult: 0.5, hints: 1, missPenalty: 10, hintCost: 80, scoreMult: 2,
    blurb: 'Blitz mode: half the time, double score, misses cost 10 seconds.',
  },
  marathon: {
    label: 'Marathon', timeMult: 1, hints: 2, missPenalty: 5, hintCost: 40, scoreMult: 1,
    blurb: 'Marathon mode: all 18 chapters back to back, one running score, two hints a chapter.',
  },
};
const MODE_ORDER = ['cozy', 'classic', 'blitz', 'marathon'];

const state = {
  sceneIndex: 0,
  mode: 'classic',
  found: new Set(),
  revealed: false,
  hints: 3,
  misses: 0,
  clicks: 0,
  streak: 0,
  bestStreak: 0,
  score: 0,
  timeLeft: 0,
  timeTotal: 1,
  playing: false,
  paused: false,
  finished: false,
  lens: false,
  reticle: { panel: 0, x: PICTURE_W / 2, y: PICTURE_H / 2, visible: false },
  hintPulse: null,
  hintTarget: -1,
  hintStage: 0,
  dailyChapter: -1,
  missMarks: [],
  foundPulse: null,
  particles: [],
  starsByScene: {},
  bestFoundByScene: {},
  totalScore: 0,
};
let lastTickSecond = -1;
let rafId = null;
let lastFrame = 0;

function scene() {
  return SCENES[state.sceneIndex];
}

function mode() {
  return MODES[state.mode];
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function buildChapters() {
  els.chapters.innerHTML = '';
  SCENES.forEach((sc, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const stars = state.starsByScene[i] || 0;
    btn.className = 'chapter-btn' + (i === state.sceneIndex ? ' active' : '')
      + (stars > 0 ? ' done' : '');
    const best = Math.min(sc.diffs.length, state.bestFoundByScene[i] || 0);
    btn.innerHTML = `${i + 1}. ${sc.short} <span class="prog">${best}/${sc.diffs.length}</span>`
      + (stars > 0 ? ` <span class="stars">${'★'.repeat(stars)}</span>` : '');
    btn.title = `${sc.chapter} · ${sc.name} · ${sc.difficulty} · ${sc.diffs.length} differences`;
    btn.addEventListener('click', () => { playClick(); startScene(i, true); });
    els.chapters.appendChild(btn);
  });
}

function paintPanels() {
  for (const panel of panels) paintScene(panel.ctx, scene().id, panel.alt);
}

function drawFoundMarkers(ctx, now) {
  let n = 0;
  for (const index of state.found) {
    n += 1;
    const d = scene().diffs[index];
    const pulse = state.foundPulse && state.foundPulse.index === index
      ? Math.max(0, 1 - (now - state.foundPulse.at) / 650) : 0;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 + pulse * 16, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(233,161,59,${0.95 - pulse * 0.4})`;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,248,234,.85)';
    ctx.lineWidth = 2;
    ctx.stroke();
    const bx = d.x + d.r * 0.62;
    const by = d.y - d.r * 0.62;
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#e9a13b';
    ctx.fill();
    ctx.strokeStyle = '#fff8ea';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#3a2405';
    ctx.fillText(String(n), bx, by + 0.5);
  }
}

function drawRevealedMarkers(ctx) {
  if (!state.revealed) return;
  scene().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(142,202,230,.95)';
    ctx.lineWidth = 3.4;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  });
}

function drawParticles(ctx, now) {
  state.particles = state.particles.filter((p) => now - p.at < 750);
  for (const p of state.particles) {
    const t = (now - p.at) / 750;
    const x = p.x + p.vx * t * 60;
    const y = p.y + p.vy * t * 60 + t * t * 42;
    ctx.beginPath();
    ctx.arc(x, y, 3.4 * (1 - t) + 0.8, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 1 - t;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function burst(x, y) {
  const colors = ['#f6c453', '#ef7fa8', '#8ecae6', '#b7e4a8', '#fff8ea'];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 0.7 + Math.random() * 1.5;
    state.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 0.7,
      at: performance.now(), color: colors[i % colors.length],
    });
  }
}

function drawOverlays(now) {
  for (const panel of panels) {
    const ctx = panel.octx;
    ctx.clearRect(0, 0, PICTURE_W, PICTURE_H);
    drawFoundMarkers(ctx, now);
    drawRevealedMarkers(ctx);
    drawParticles(ctx, now);
    if (state.hintPulse && now - state.hintPulse.at < 2600) {
      const d = scene().diffs[state.hintPulse.index];
      const t = (now - state.hintPulse.at) / 2600;
      const base = state.hintStage >= 3 ? 34 : state.hintStage === 2 ? 50 : 72;
      const r = base + Math.sin(t * Math.PI * 5) * 8;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(142,202,230,${0.95 * (1 - t)})`;
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const mark of state.missMarks) {
      if (mark.panel !== panel.side) continue;
      const age = now - mark.at;
      if (age > 750) continue;
      const a = 1 - age / 750;
      ctx.strokeStyle = `rgba(198,69,60,${a})`;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mark.x - 13, mark.y - 13);
      ctx.lineTo(mark.x + 13, mark.y + 13);
      ctx.moveTo(mark.x + 13, mark.y - 13);
      ctx.lineTo(mark.x - 13, mark.y + 13);
      ctx.stroke();
    }
    if (state.reticle.visible && panels[state.reticle.panel] === panel && state.playing) {
      const { x, y } = state.reticle;
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.strokeStyle = '#c6453c';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 20.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,248,234,.9)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = '#c6453c';
      ctx.fillRect(x - 1.6, y - 1.6, 3.2, 3.2);
    }
    if (state.lens && panel.lensAt && state.playing && !state.paused) {
      const { x, y } = panel.lensAt;
      const R = 74;
      const zoom = 2.1;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(panel.canvas,
        x - R / zoom, y - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
        x - R, y - R, R * 2, R * 2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(x, y, R, 0, Math.PI * 2);
      ctx.strokeStyle = '#5a3d22';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, R + 4, 0, Math.PI * 2);
      ctx.strokeStyle = '#c9a45c';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + R * 0.72, y + R * 0.72);
      ctx.lineTo(x + R * 1.22, y + R * 1.22);
      ctx.strokeStyle = '#5a3d22';
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }
}

function updateHud() {
  const sc = scene();
  const total = sc.diffs.length;
  const found = state.found.size;
  els.sceneName.textContent = `${sc.chapter} · ${sc.name} · ${sc.difficulty}`;
  els.counter.textContent = `${found} of ${total} found · ${total - found} remain`;
  els.dots.innerHTML = sc.diffs.map((_, i) => `<span class="dot${state.found.has(i) ? ' found' : ''}"></span>`).join('');
  els.timer.textContent = formatTime(state.timeLeft);
  els.timerChip.classList.toggle('danger', state.playing && state.timeLeft <= 20);
  els.score.textContent = String(state.score);
  els.streak.textContent = `×${state.streak}`;
  els.streakChip.classList.toggle('hot', state.streak >= 3);
  els.accuracy.textContent = state.clicks === 0 ? '—'
    : `${Math.round(((state.clicks - state.misses) / state.clicks) * 100)}%`;
  const atlasFound = atlasProgress(state.bestFoundByScene);
  els.atlas.textContent = `${atlasFound}/${totalDiffs()}`;
  els.atlasfill.style.width = `${(atlasFound / totalDiffs()) * 100}%`;
  const pct = Math.max(0, Math.min(100, (state.timeLeft / state.timeTotal) * 100));
  els.timefill.style.width = `${pct}%`;
  els.timefill.classList.toggle('low', state.timeLeft <= 20);
  els.hintsLeft.textContent = `(${state.hints})`;
  els.hintBtn.disabled = !state.playing || state.hints <= 0 || found >= total;
  els.pauseBtn.textContent = state.paused ? '▶ Resume ' : '⏸ Pause ';
  const kbd = document.createElement('kbd');
  kbd.textContent = 'P';
  els.pauseBtn.appendChild(kbd);
  els.pauseVeil.hidden = !state.paused;
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode);
  });
}

function say(text) {
  els.message.textContent = text;
}

function showCard({ title, body, stars = '', primary, secondary = null, tertiary = null, onPrimary, onSecondary = null, onTertiary = null }) {
  els.cardTitle.textContent = title;
  els.cardBody.textContent = body;
  els.cardStars.textContent = stars;
  els.cardPrimary.textContent = primary;
  els.cardSecondary.hidden = !secondary;
  if (secondary) els.cardSecondary.textContent = secondary;
  els.cardTertiary.hidden = !tertiary;
  if (tertiary) els.cardTertiary.textContent = tertiary;
  els.overlay.hidden = false;
  els.cardPrimary.onclick = () => { els.overlay.hidden = true; onPrimary(); };
  els.cardSecondary.onclick = onSecondary ? () => { els.overlay.hidden = true; onSecondary(); } : null;
  els.cardTertiary.onclick = onTertiary ? () => { els.overlay.hidden = true; onTertiary(); } : null;
}

// The shift ledger: every difference in this chapter by name and type.
// Unfound shifts show only their type, so the ledger is a fair checklist;
// found ones are ticked off with their full name.
function renderChecklist() {
  const sc = scene();
  els.checklistItems.innerHTML = sc.diffs.map((d, i) => {
    const found = state.found.has(i) || state.revealed;
    const text = found ? d.label : 'still hiding…';
    return `<li class="${state.found.has(i) ? 'found' : ''}" title="${d.label}">`
      + `<span class="box">${state.found.has(i) ? '☑' : '☐'}</span> `
      + `<span class="type">${d.type}</span> ${text}</li>`;
  }).join('');
  els.checklistCount.textContent = `${state.found.size}/${sc.diffs.length} ticked off`
    + ` · atlas ${atlasProgress(state.bestFoundByScene)}/${totalDiffs()}`;
}

function recordBestFound() {
  const i = state.sceneIndex;
  state.bestFoundByScene[i] = Math.max(state.bestFoundByScene[i] || 0, state.found.size);
}

function startScene(index, announce) {
  state.sceneIndex = index;
  state.found = new Set();
  state.revealed = false;
  state.hints = mode().hints;
  state.misses = 0;
  state.clicks = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.score = 0;
  state.timeTotal = Math.max(45, Math.round(scene().seconds * mode().timeMult));
  state.timeLeft = state.timeTotal;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.hintPulse = null;
  state.hintTarget = -1;
  state.hintStage = 0;
  state.missMarks = [];
  state.foundPulse = null;
  state.particles = [];
  lastTickSecond = -1;
  buildChapters();
  paintPanels();
  renderChecklist();
  updateHud();
  drawOverlays(performance.now());
  if (announce) say(scene().intro);
}

function rankTitle() {
  const cleared = Object.keys(state.starsByScene).length;
  const perfect = Object.values(state.starsByScene).filter((s) => s === 3).length;
  if (cleared === SCENES.length && perfect >= 12) return 'Postmaster of the Night';
  if (cleared === SCENES.length) return 'Keeper of the Atlas';
  if (cleared >= 12) return 'Senior Night Clerk';
  if (cleared >= 6) return 'Night Clerk';
  return 'Apprentice Sorter';
}

function completeScene() {
  state.playing = false;
  state.finished = true;
  recordBestFound();
  const perfect = state.misses === 0;
  const timeBonus = Math.round(state.timeLeft) * 5 * mode().scoreMult;
  const perfectBonus = perfect ? 300 * mode().scoreMult : 0;
  state.score += timeBonus + perfectBonus;
  state.totalScore += state.score;
  if (state.dailyChapter === state.sceneIndex) {
    try {
      const key = `night-post-daily-${state.sceneIndex}`;
      const prev = Number(localStorage.getItem(key) || 0);
      if (state.score > prev) localStorage.setItem(key, String(state.score));
    } catch { /* storage unavailable */ }
  }
  playComplete(perfect);
  const accuracy = state.clicks === 0 ? 100 : Math.round(((state.clicks - state.misses) / state.clicks) * 100);
  const starCount = perfect && state.hints === mode().hints ? 3 : accuracy >= 75 ? 2 : 1;
  state.starsByScene[state.sceneIndex] = Math.max(state.starsByScene[state.sceneIndex] || 0, starCount);
  buildChapters();
  renderChecklist();
  updateHud();
  const stars = '★'.repeat(starCount) + '☆'.repeat(3 - starCount);
  const last = state.sceneIndex === SCENES.length - 1;
  if (state.mode === 'marathon' && !last) {
    // Marathon: no card between chapters, the running score carries on.
    const next = state.sceneIndex + 1;
    startScene(next, false);
    say(`Chapter cleared ${stars} — marathon score ${state.totalScore}. `
      + `${SCENES[next].chapter}: ${SCENES[next].name}. ${SCENES[next].intro}`);
    return;
  }
  const cleared = Object.keys(state.starsByScene).length;
  const allDone = cleared === SCENES.length;
  showCard({
    title: perfect ? 'A perfect hunt!' : 'Chapter complete!',
    body: `Every shift in ${scene().name} is marked. Score ${state.score} `
      + `(time bonus +${timeBonus}${perfect ? `, perfect-hunt bonus +${perfectBonus}` : ''}), `
      + `accuracy ${accuracy}%, best streak ×${state.bestStreak}, ${mode().label} mode. `
      + `Atlas: ${atlasProgress(state.bestFoundByScene)}/${totalDiffs()} shifts, ${cleared} of ${SCENES.length} chapters cleared.`
      + (allDone ? ` The whole atlas is yours — grand total ${state.totalScore}. Rank: ${rankTitle()}. Mabel approves.` : ''),
    stars,
    primary: last ? 'Back to Chapter 1' : 'Next chapter →',
    secondary: 'Replay chapter',
    onPrimary: () => startScene(last ? 0 : state.sceneIndex + 1, true),
    onSecondary: () => startScene(state.sceneIndex, true),
  });
}

function timeUp() {
  state.playing = false;
  state.finished = true;
  recordBestFound();
  playTimeUp();
  updateHud();
  const remain = scene().diffs.length - state.found.size;
  showCard({
    title: 'The last post has gone',
    body: `Time ran out in ${scene().name} with ${remain} shift${remain === 1 ? '' : 's'} still hiding. `
      + `You marked ${state.found.size} of ${scene().diffs.length} for ${state.score} points in ${mode().label} mode. `
      + 'Reveal the rest to study them, or hunt again while they are fresh.',
    primary: 'Try again',
    secondary: 'Next chapter →',
    tertiary: 'Reveal the rest',
    onPrimary: () => startScene(state.sceneIndex, true),
    onSecondary: () => startScene((state.sceneIndex + 1) % SCENES.length, true),
    onTertiary: () => {
      state.revealed = true;
      say('The blue dashed rings show the shifts that got away. Restart when ready.');
      drawOverlays(performance.now());
    },
  });
}

function markAt(panel, x, y) {
  if (!state.playing || state.paused) return;
  const diffs = scene().diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  const already = diffs.some((d, i) => state.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r);
  if (best === -1 && already) {
    say('That one is already marked. Keep hunting.');
    return;
  }
  state.clicks += 1;
  if (best >= 0) {
    state.found.add(best);
    recordBestFound();
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = (100 + (state.streak - 1) * 25) * mode().scoreMult;
    state.score += gained;
    state.foundPulse = { index: best, at: performance.now() };
    burst(diffs[best].x, diffs[best].y);
    playFind(state.streak);
    const remain = diffs.length - state.found.size;
    say(`Found it — ${diffs[best].label}. +${gained} points${remain ? `, ${remain} to go.` : '.'}`);
    if (state.hintTarget === best) { state.hintTarget = -1; state.hintStage = 0; }
    renderChecklist();
    updateHud();
    drawOverlays(performance.now());
    if (remain === 0) completeScene();
  } else {
    state.misses += 1;
    state.streak = 0;
    const penalty = mode().missPenalty;
    state.timeLeft = Math.max(0, state.timeLeft - penalty);
    state.missMarks.push({ panel: panel.side, x, y, at: performance.now() });
    panel.card.classList.remove('shake');
    void panel.card.offsetWidth;
    panel.card.classList.add('shake');
    playMiss();
    say(penalty > 0
      ? `Nothing shifted there — minus ${penalty} seconds. Compare the same spot on both pictures.`
      : 'Nothing shifted there. Cozy mode forgives you — compare the same spot on both pictures.');
    updateHud();
    drawOverlays(performance.now());
    if (state.timeLeft <= 0) timeUp();
  }
}

// Tiered hints: the first hint rings a wide area, the second narrows the
// ring on the same shift and names its type, the third names the shift
// itself. Each tier spends one hint.
function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const unfound = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (unfound.length === 0) return;
  if (state.hintTarget < 0 || state.found.has(state.hintTarget) || state.hintStage >= 3) {
    state.hintTarget = unfound[Math.floor(Math.random() * unfound.length)];
    state.hintStage = 0;
  }
  state.hintStage += 1;
  state.hints -= 1;
  state.score = Math.max(0, state.score - mode().hintCost);
  state.hintPulse = { index: state.hintTarget, at: performance.now() };
  playHint();
  const diff = scene().diffs[state.hintTarget];
  const cost = mode().hintCost > 0 ? ` (−${mode().hintCost} points)` : '';
  if (state.hintStage === 1) {
    say(`Hint 1 of 3: the blue ring circles one hiding shift${cost}. Hint again to narrow it.`);
  } else if (state.hintStage === 2) {
    say(`Hint 2 of 3: tighter ring — this shift is a ${diff.type} difference${cost}.`);
  } else {
    say(`Hint 3 of 3: it is ${diff.label}${cost}. Click it to tick it off.`);
  }
  updateHud();
}

// Daily Shift: one seeded chapter per calendar day, same for every player
// who opens the game that day, under Classic rules. The day's best score is
// kept in localStorage when the browser allows it.
function dailyChapterIndex(date) {
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 2166136261;
  for (const ch of key) {
    hash ^= ch.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % SCENES.length;
}

function startDaily() {
  const index = dailyChapterIndex(new Date());
  state.dailyChapter = index;
  state.mode = 'classic';
  playClick();
  startScene(index, false);
  let best = '';
  try {
    const saved = localStorage.getItem(`night-post-daily-${index}`);
    if (saved) best = ` Your best on this chapter: ${saved}.`;
  } catch { /* storage unavailable; the hunt still runs */ }
  say(`Daily Shift — today's seeded chapter is ${SCENES[index].chapter}: `
    + `${SCENES[index].name}, ${SCENES[index].diffs.length} named shifts, Classic rules.${best}`);
  updateHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  say(state.paused ? 'Paused. The pictures wait, politely.' : 'Back to the hunt.');
  updateHud();
  drawOverlays(performance.now());
}

function setMode(next, restart) {
  if (!MODES[next] || next === state.mode) return;
  state.mode = next;
  playClick();
  say(MODES[next].blurb);
  if (restart) startScene(state.sceneIndex, false);
  updateHud();
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000 || 0);
  lastFrame = now;
  if (state.playing && !state.paused) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastTickSecond) {
      lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      updateHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      updateHud();
      timeUp();
    }
  }
  drawOverlays(now);
  rafId = requestAnimationFrame(frame);
}

function pointerPos(panel, event) {
  const rect = panel.canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PICTURE_W,
    y: ((event.clientY - rect.top) / rect.height) * PICTURE_H,
  };
}

for (const panel of panels) {
  panel.canvas.addEventListener('click', (event) => {
    const pos = pointerPos(panel, event);
    markAt(panel, pos.x, pos.y);
  });
  panel.canvas.addEventListener('pointermove', (event) => {
    panel.lensAt = pointerPos(panel, event);
  });
  panel.canvas.addEventListener('pointerleave', () => { panel.lensAt = null; });
}

els.hintBtn.addEventListener('click', useHint);
els.pauseBtn.addEventListener('click', togglePause);
els.restartBtn.addEventListener('click', () => { playClick(); startScene(state.sceneIndex, true); });
els.lensBtn.addEventListener('click', () => {
  state.lens = !state.lens;
  els.lensBtn.setAttribute('aria-pressed', String(state.lens));
  say(state.lens ? 'Magnifier out — hover either picture to zoom in.' : 'Magnifier away.');
});
els.soundBtn.addEventListener('click', () => {
  const on = !soundEnabled();
  setSoundEnabled(on);
  els.soundBtn.setAttribute('aria-pressed', String(on));
  els.soundBtn.textContent = on ? '🔊 Sound' : '🔇 Muted';
  if (on) playClick();
});
document.querySelectorAll('.mode-btn[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode, true));
});
els.dailyBtn.addEventListener('click', startDaily);

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'p') { togglePause(); return; }
  if (key === 'r') { startScene(state.sceneIndex, true); return; }
  if (key === 'm') { els.lensBtn.click(); return; }
  if (key === 'd') {
    const next = MODE_ORDER[(MODE_ORDER.indexOf(state.mode) + 1) % MODE_ORDER.length];
    setMode(next, true);
    return;
  }
  if (key === '[' || key === ']') {
    state.reticle.panel = key === '[' ? 0 : 1;
    state.reticle.visible = true;
    say(`Reticle on the ${key === '[' ? 'left' : 'right'} picture. Arrows move, Enter marks.`);
    return;
  }
  const step = event.shiftKey ? 26 : 13;
  const moves = {
    arrowleft: [-step, 0], arrowright: [step, 0],
    arrowup: [0, -step], arrowdown: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    state.reticle.visible = true;
    state.reticle.x = Math.max(8, Math.min(PICTURE_W - 8, state.reticle.x + moves[key][0]));
    state.reticle.y = Math.max(8, Math.min(PICTURE_H - 8, state.reticle.y + moves[key][1]));
    return;
  }
  if ((key === 'enter' || key === ' ') && state.reticle.visible) {
    event.preventDefault();
    markAt(panels[state.reticle.panel], state.reticle.x, state.reticle.y);
  }
});

// Screenshot presets (?shot=1..4): a hunt mid-way in four different chapters,
// markers on, several still hiding, atlas partly filled — so a still frame
// shows the whole game at a glance. Normal play never uses them.
function applyShotPreset(n) {
  const presets = [
    { scene: 17, found: [0, 2, 4, 6, 8, 11], time: 118, score: 940, streak: 6, hints: 1, hintIndex: 12, mode: 'marathon', cleared: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
    { scene: 10, found: [0, 1, 3, 6, 8], time: 104, score: 650, streak: 5, hints: 2, hintIndex: 13, mode: 'classic', cleared: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { scene: 13, found: [0, 1, 3, 5, 7, 9, 11], time: 47, score: 1680, streak: 7, hints: 0, hintIndex: 13, mode: 'blitz', cleared: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { scene: 14, found: [0, 2, 4, 7, 9, 12], time: 231, score: 825, streak: 6, hints: 4, hintIndex: 5, mode: 'cozy', cleared: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
  ];
  const preset = presets[Math.min(presets.length - 1, Math.max(0, n - 1))];
  state.mode = preset.mode;
  for (const i of preset.cleared) {
    state.starsByScene[i] = i % 3 === 0 ? 3 : 2;
    state.bestFoundByScene[i] = SCENES[i].diffs.length;
  }
  startScene(preset.scene, false);
  state.found = new Set(preset.found);
  recordBestFound();
  state.timeLeft = preset.time;
  state.score = preset.score;
  state.streak = preset.streak;
  state.bestStreak = preset.streak;
  state.hints = preset.hints;
  state.clicks = preset.found.length + 1;
  state.misses = 1;
  state.hintPulse = { index: preset.hintIndex, at: performance.now() - 500 };
  state.hintTarget = preset.hintIndex;
  state.hintStage = 2;
  buildChapters();
  renderChecklist();
  say(`Found it — ${scene().diffs[preset.found[preset.found.length - 1]].label}. `
    + `${scene().diffs.length - state.found.size} still hiding.`);
  updateHud();
  drawOverlays(performance.now());
}

const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot'));
if (shot >= 1 && shot <= 4) {
  applyShotPreset(shot);
} else {
  startScene(0, false);
  state.playing = false;
  updateHud();
  showCard({
    title: 'The Night Post Office',
    body: 'Eighteen chapters, 224 named shifts of eleven types. In each chapter the '
      + 'right-hand picture remembers the left one slightly wrong — click every difference '
      + 'on either picture before the last post leaves, from the Sorting Room through the '
      + 'deep atlas to the Grand Sorting Hall. The shift ledger ticks each one off by name. '
      + 'Pick Cozy, Classic, Blitz or Marathon above, or take today\'s Daily Shift. '
      + 'Chapter 1: The Sorting Room.',
    primary: 'Start the hunt',
    onPrimary: () => startScene(0, true),
  });
}
rafId = requestAnimationFrame(frame);
