/* WAVING, rebuilt. UI and drawing; the maths lives in physics.js. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { PI } = Physics;
const QB = { grey: '#c0c0c0', green: '#00ff00', red: '#ff0000', yellow: '#ffff00' };
const PHASES = [['None', 0], ['+π/2', PI / 2], ['+π/3', PI / 3], ['+π/4', PI / 4], ['+3π/4', 3 * PI / 4], ['+π', PI]];
/* DATA.TXT, last written 6 May 1998: "",1,5,1,2,9 */
const DATA_TXT = { width: 1, spacing: 5, lambda: 1, slits: 2, i0: 9 };

const S = { a1: 3, f1: 2, a2: 2, f2: 3, phase: 1, terms: 1, shape: 'square', ...DATA_TXT, pw: 1, ps: 5, pl: 1 };
let traces = [], pen = '#ff8000', hits = [], tries = 0, timer = 0, firing = null;
let plotted = { ...S };            // what the scopes show; follows S when live
const retro = () => document.documentElement.dataset.look === '1998';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- drawing surface with VB-style Scale (x0,y0)-(x1,y1) ---------- */
function surface(cv, x0, y0, x1, y1) {
  const w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return null;
  const r = retro() ? 1 : devicePixelRatio || 1;
  cv.width = Math.round(w * r); cv.height = Math.round(h * r);
  const c = cv.getContext('2d'), W = cv.width, H = cv.height;
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  const X = x => (x - x0) / (x1 - x0) * (W - 1), Y = y => (y - y0) / (y1 - y0) * (H - 1);
  return {
    c, W, H, r,
    line(ax, ay, bx, by, col, lw = 1) {
      c.strokeStyle = col; c.lineWidth = lw * r; c.beginPath();
      c.moveTo(Math.round(X(ax)) + .5, Math.round(Y(ay)) + .5);
      c.lineTo(Math.round(X(bx)) + .5, Math.round(Y(by)) + .5); c.stroke();
    },
    dot(x, y, col, s = 1) { c.fillStyle = col; const d = s * r; c.fillRect(Math.round(X(x)), Math.round(Y(y)), d, d); },
    /* The original drew every curve with PSet, one pixel per sample. */
    curve(pts, col, lw = 1.75) {
      if (retro()) { for (const p of pts) this.dot(p[0], p[1], col); return; }
      c.strokeStyle = col; c.lineWidth = lw * r; c.lineJoin = 'round'; c.beginPath();
      pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); c.stroke();
    },
    text(t, x, y, col, align = 'left', dy = 0) {
      c.fillStyle = col; c.font = `${12 * r}px ${getComputedStyle(document.body).fontFamily}`;
      c.textAlign = align; c.textBaseline = 'middle'; c.fillText(t, X(x), Y(y) + dy * r);
    }
  };
}
const sample = (a, b, step, f) => {
  const out = [], n = Math.round((b - a) / step);
  for (let i = 0; i <= n; i++) { const x = a + i * step; out.push([x, f(x)]); }
  return out;
};

/* ---------- Superposition ---------- */
function waveScope(cv, size, f, col) {
  const g = surface(cv, -5, size, 5, -size); if (!g) return;
  const lineCol = retro() ? QB.grey : '#8a8a8a', k = size / 5;
  g.line(-5, 0, 5, 0, lineCol); g.line(0, size, 0, -size, lineCol);
  for (let v = -4; v <= 4; v++) { g.line(v, -.2 * k, v, .2 * k, lineCol); g.line(-.1, v * k, .2, v * k, lineCol); }
  if (!retro()) { g.text(String(4 * k), .3, 4 * k, '#b5b5b5'); g.text(String(-4 * k), .3, -4 * k, '#b5b5b5'); }
  g.curve(sample(-5, 5, .005, f), col);
}
function drawSuper() {
  const p = plotted, ph = PHASES[p.phase][1];
  const w1 = x => Physics.wave(p.a1, p.f1, ph, x), w2 = x => Physics.wave(p.a2, p.f2, 0, x);
  waveScope($('#wave1'), 5, w1, QB.yellow);
  waveScope($('#wave2'), 5, w2, QB.green);
  /* Two amplitudes of 5 make 10, which ran off the original's ±5 box. */
  waveScope($('#result'), retro() ? 5 : 10, x => w1(x) + w2(x), QB.red);
  const g = surface($('#lissajous'), -5, 5, 5, -5);
  if (g) g.curve(sample(-5, 5, .005, w1).map(([x, y]) => [y, w2(x)]), '#8080ff');
  const amp = Physics.resultant(p.a1, p.f1, p.a2, p.f2, ph);
  $('#resAmp').textContent = 'Amplitude: ' + (amp === null ? 'N/A' : amp.toFixed(2));
  drawPhasor();
}
function drawPhasor() {
  const same = S.f1 === S.f2;
  $('#mnuPhasors').disabled = !same;
  $('#mnuPhasors').title = same ? '' : 'Give both waves the same frequency to draw phasors';
  if (!same) $('#phasorWin').hidden = true;
  if ($('#phasorWin').hidden) return;
  const g = surface($('#phasor'), -9, 9, 9, -1); if (!g) return;
  const ax = retro() ? '#ff8000' : '#8a8a8a', P = PHASES[S.phase][1];
  for (let x = -8; x <= 8; x++) g.line(x, -.2, x, .2, ax);
  for (let y = 0; y <= 8; y++) g.line(-.1, y, .2, y, ax);
  const lw = retro() ? 1 : 3, x = S.a1 + S.a2 * Math.cos(P), y = S.a2 * Math.sin(P);
  g.line(0, 0, S.a1, 0, QB.yellow, lw); g.line(S.a1, 0, x, y, QB.green, lw); g.line(0, 0, x, y, QB.red, lw);
  $('#phA1').textContent = 'Amplitude 1: ' + S.a1;
  $('#phA2').textContent = 'Amplitude 2: ' + S.a2;
  $('#phP').textContent = 'Phase: ' + Math.round(P * 180 / PI) + ' degrees';
  $('#phR').textContent = 'Resultant: ' + Math.hypot(x, y).toFixed(2);
}

/* ---------- Fourier ---------- */
function drawFourier() {
  const g = surface($('#fourierPlot'), 0, 1, 1, -1); if (!g) return;
  if (!retro()) g.line(0, 0, 1, 0, '#555');
  g.curve(Physics.fourier(S.shape, S.terms), QB.yellow);
}

/* ---------- Diffraction ---------- */
const slitParams = () => ({ width: S.width, spacing: S.spacing, lambda: S.lambda, slits: S.slits, i0: S.i0 });
const PALETTE = ['#ff8000', '#00ffff', '#ff80ff', '#80ff80', '#8080ff', '#ffff80'];
function drawDiffrac() {
  const shown = traces.filter(t => retro() || !t.seed);
  if (!retro()) shown.push({ ...slitParams(), kind: 'pattern', col: '#ffffff' });
  /* The original clipped at 70. Today's look grows the axis to fit. */
  const peak = Math.max(0, ...shown.map(t => t.i0 * t.slits ** 2));
  let top = 70, tick = 10;
  if (!retro() && peak > 66) {
    const raw = peak * 1.08 / 6, mag = 10 ** Math.floor(Math.log10(raw));
    tick = [1, 2, 5, 10].map(m => m * mag).find(m => m >= raw); top = peak * 1.08;
  }
  const g = surface($('#pattern'), -70, top, 70, -top / 14); if (!g) return;
  const ax = retro() ? QB.grey : '#8a8a8a';
  g.line(-70, 0, 70, 0, ax); g.line(0, top, 0, 0, ax);
  for (let v = tick; v < top - tick * .4; v += tick) {
    g.line(-2, v, 2, v, ax);
    if (!retro()) g.text(v.toLocaleString('en'), 2.8, v, '#b5b5b5');
  }
  if (!retro()) for (const d of [-60, -40, -20, 20, 40, 60]) { g.line(d, 0, d, -top / 90, ax); g.text(d + '°', d, 0, '#b5b5b5', 'center', 12); }
  for (const t of shown) g.curve(sample(-70, 70, .05, x => Physics[t.kind === 'env' ? 'envelope' : 'intensity'](t, x)), t.col);
}
function addTrace(kind, col) { traces.push({ ...slitParams(), kind, col }); drawDiffrac(); }
async function askTrace(kind) {
  if (!retro()) return addTrace(kind, PALETTE[traces.filter(t => !t.seed).length % PALETTE.length]);
  const col = await pickColor();
  if (col) { pen = col; addTrace(kind, col); }
}
function load(o) { Object.assign(S, o); syncSliders(); }

/* ---------- Photons ---------- */
const photonParams = () => ({ width: S.pw, spacing: S.ps, lambda: S.pl });
let scr = null;
const spot = h => scr && scr.dot(h[0], h[1], QB.yellow, retro() ? 1 : 1.5);
function drawProb() {
  const g = surface($('#prob'), -60, 1, 60, -.05); if (!g) return;
  if (!retro() && hits.length) {     // where photons really landed, in 1 degree bins
    const bins = new Array(120).fill(0);
    for (const h of hits) { const b = Math.floor(h[0] + 60); if (b < 120) bins[b]++; }
    const per = tries / 121;
    bins.forEach((n, i) => { const v = Math.min(1, n / per); if (n) g.line(i - 59.5, 0, i - 59.5, v, '#8a7a00', 1.4); });
  }
  const p = { ...(firing && retro() ? firing : photonParams()), slits: 2, i0: .25 };
  g.curve(sample(-60, 60, .05, x => Physics.intensity(p, x)), QB.green, 1.5);
}
function drawPhotons() { scr = surface($('#screen'), -60, 1, 60, 0); hits.forEach(spot); drawProb(); count(); }
function count() {
  $('#count').textContent = tries ? `${hits.length.toLocaleString('en')} photons on the screen` : '';
}
function fire() {
  stop(); hits = []; tries = 0; firing = photonParams(); drawPhotons();
  const step = () => {
    for (let i = 0; i < 120 && tries < Physics.PHOTON.tries; i++, tries++) {
      const h = Physics.photon(firing); if (h) { hits.push(h); spot(h); }
    }
    if (tries % 1200 === 0) drawProb();
    count();
    timer = tries < Physics.PHOTON.tries ? requestAnimationFrame(step) : 0;
  };
  timer = requestAnimationFrame(step);
}
function stop() { cancelAnimationFrame(timer); timer = 0; }

/* ---------- Start panel, today's look: a double slit filling in once ---------- */
let heroTimer = 0;
function hero() {
  cancelAnimationFrame(heroTimer);
  if (retro()) return;
  const g = surface($('#hero'), -45, 1, 45, 0); if (!g) return;
  let n = 0; const p = { width: 1, spacing: 5, lambda: 1 };
  const step = () => {
    for (let i = 0; i < (still ? 60000 : 250); i++, n++) { const h = Physics.photon(p); if (h) g.dot(h[0], h[1], '#ffff00', 1.5); }
    if (n < 60000) heroTimer = requestAnimationFrame(step);
  };
  step();
}

/* ---------- controls ---------- */
const sliders = {};
for (const el of $$('.sl')) {
  const { k, l, min, max, c, big } = el.dataset;
  el.innerHTML = `<div class="sb"><button tabindex="-1" aria-hidden="true">◄</button>
    <input type="range" min="${min}" max="${max}" step="1" aria-label="${l}"><button tabindex="-1" aria-hidden="true">►</button></div>
    <output class="read ${c}"></output>`;
  const inp = el.querySelector('input'), [dec, inc] = el.querySelectorAll('button');
  sliders[k] = { inp, out: el.querySelector('output'), label: l, el };
  inp.addEventListener('input', () => { S[k] = +inp.value; changed(k); });
  dec.onclick = () => { S[k] = Math.max(+min, S[k] - 1); changed(k); };
  inc.onclick = () => { S[k] = Math.min(+max, S[k] + 1); changed(k); };
}
function syncSliders() {
  for (const k in sliders) {
    const s = sliders[k], off = k === 'spacing' && S.slits === 1;
    s.inp.value = S[k];
    s.inp.disabled = off; s.el.querySelectorAll('button').forEach(b => b.disabled = off);
    s.inp.style.setProperty('--p', (S[k] - s.inp.min) / (s.inp.max - s.inp.min));
    s.out.textContent = k === 'terms' ? `${S.terms} term(s)` : `${s.label}: ${off ? 'N/A' : S[k]}`;
  }
  $('#cmdEnv').disabled = S.slits < 2;
}
function changed(k) {
  syncSliders();
  if (['a1', 'a2', 'f1', 'f2', 'phase'].includes(k)) {
    if (!retro()) { plotted = { ...S }; drawSuper(); } else drawPhasor();
  } else if (k === 'terms' || k === 'shape') drawFourier();
  else if (['pw', 'ps', 'pl'].includes(k)) {
    if (retro()) return;           // the original only read these on Start
    if (timer) fire(); else { hits = []; tries = 0; drawPhotons(); }
  } else if (retro()) {
    if (k === 'slits') addTrace('pattern', pen);   // hsbNumberOfSlits_Scroll drew as you dragged
  } else drawDiffrac();
}
$('#phases').innerHTML = PHASES.map(([t], i) =>
  `<label class="opt"><input type="radio" name="phase" value="${i}"${i === S.phase ? ' checked' : ''}>${t}</label>`).join('');
$('#phases').onchange = e => { S.phase = +e.target.value; changed('phase'); };
$$('[name=shape]').forEach(r => r.onchange = () => { S.shape = r.value; changed('shape'); });

/* ---------- windows ---------- */
$$('.form').forEach(f => {
  const t = document.createElement('div'); t.className = 'title';
  t.innerHTML = `<i class="sys"></i><span>${f.dataset.title}</span>`; f.prepend(t);
});
$$('.float .title').forEach(t => {
  const win = t.parentElement;
  t.onpointerdown = e => {
    if (e.target.tagName === 'BUTTON') return;
    const r = win.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    t.setPointerCapture(e.pointerId);
    t.onpointermove = m => {
      win.style.left = Math.max(60 - r.width, Math.min(innerWidth - 60, m.clientX - dx)) + 'px';
      win.style.top = Math.max(0, Math.min(innerHeight - 40, m.clientY - dy)) + 'px';
      win.style.right = win.style.bottom = 'auto';
    };
    t.onpointerup = t.onpointercancel = () => t.onpointermove = null;
  };
});
function message(cap, text) { $('#msgCap').textContent = cap; $('#msgText').textContent = text; $('#msg').showModal(); }

/* The 48 basic colours of the Windows colour dialog */
const BASIC = ('ff8080 ffff80 80ff80 00ff80 80ffff 0080ff ff80c0 ff80ff ff0000 ffff00 80ff00 00ff40 00ffff 0080c0 8080c0 ff00ff ' +
  '804040 ff8040 00ff00 008080 004080 8080ff 800040 ff0080 800000 ff8000 008000 008040 0000ff 0000a0 800080 8000ff ' +
  '400000 804000 004000 004040 000080 000040 400040 400080 000000 808000 808040 808080 408080 c0c0c0 400040 ffffff').split(' ');
$('#swatches').innerHTML = BASIC.map((c, i) =>
  `<label><input type="radio" name="sw" value="#${c}"${c === 'ff0000' ? ' checked' : ''} aria-label="#${c}"><i style="background:#${c}"></i></label>`).join('');
function pickColor() {
  const d = $('#color'); d.returnValue = ''; d.showModal();
  return new Promise(ok => d.addEventListener('close', () => ok(d.returnValue ? $('[name=sw]:checked').value : null), { once: true }));
}

/* ---------- help ---------- */
let trail = [], opener = null;
const CAPS = { super: 'SuperHelp', diffrac: 'DiffracHelp', poster: 'Computer Assisted Learning' };
function help(ref, back) {
  const [file, topic] = ref.split(':'), t = HELP[file][topic]; if (!t) return;
  if (!back && trail.at(-1) !== ref) trail.push(ref);
  $('#helpCap').textContent = CAPS[file];
  $('#helpBody').innerHTML = `<h2>${t.title}</h2>${t.html}`;
  $('#helpBody').dataset.file = file; $('#helpBack').disabled = trail.length < 2;
  if ($('#helpWin').hidden) opener = document.activeElement;
  $('#helpWin').hidden = false; $('#helpBody').scrollTop = 0; $('#helpBody').focus({ preventScroll: true });
}
$('#helpBody').onclick = e => {
  const a = e.target.closest('a[data-t]'); if (!a) return; e.preventDefault();
  const file = $('#helpBody').dataset.file, id = a.dataset.t;
  if (!id.startsWith('x_popup')) return help(file + ':' + id);
  const host = a.closest('p'), open = host.nextElementSibling;
  if (open?.classList.contains('pop')) { const same = open.dataset.id === id; open.remove(); if (same) return; }
  const d = document.createElement('div'); d.className = 'pop'; d.dataset.id = id;
  d.innerHTML = HELP[file][id].html; host.after(d);
};
const closeHelp = () => { $('#helpWin').hidden = true; trail = []; opener?.focus(); };

/* ---------- commands ---------- */
const acts = {
  welcome: () => message('Welcome!', 'Welcome to Waving. We suggest that you start with Wave Superposition and then move on to Diffraction/Interference. You are strongly advised to check the help files as they constitute an important part of this project.'),
  hello: () => message('HELLO!', "Welcome to Wave Superposition. In order to obtain any results, choose values (amplitude, frequency and phase) for waves 1 and 2 and click the 'Plot' button."),
  plot: () => { plotted = { ...S }; drawSuper(); },
  phasors: () => { $('#phasorWin').hidden = false; drawPhasor(); },
  closePhasor: () => $('#phasorWin').hidden = true,
  closeHelp,
  helpContents: () => help($('#helpBody').dataset.file + ':contents'),
  helpBack: () => { trail.pop(); help(trail.at(-1), true); },
  drawPattern: () => askTrace('pattern'), drawEnv: () => askTrace('env'),
  clear: () => { traces = []; drawDiffrac(); },
  reset: () => { load({ width: 1, spacing: 1, lambda: 1, slits: 1, i0: 1 }); traces = []; drawDiffrac(); },
  save: () => {
    try { localStorage.setItem('waving.data', JSON.stringify(slitParams())); message('Diffraction', 'Settings saved.'); }
    catch { message('Diffraction', 'This browser blocks storage for this page, so the settings were not saved.'); }
  },
  recall: () => {
    let d = null; try { d = JSON.parse(localStorage.getItem('waving.data')); } catch {}
    load({ ...DATA_TXT, ...d }); drawDiffrac();
  },
  fire, stop
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-help]'); if (!b || b.disabled) return;
  if (b.dataset.help) { trail = []; help(b.dataset.help); } else acts[b.dataset.act]();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('dialog[open]')) {
    if (!$('#helpWin').hidden) closeHelp(); else $('#phasorWin').hidden = true;
  }
  if (e.key === 'F1') { e.preventDefault(); $('.form:not([hidden]) [data-help]').click(); }
});

/* ---------- navigation and look ---------- */
const DRAW = { start: hero, super: drawSuper, fourier: drawFourier, diffrac: drawDiffrac, photons: drawPhotons };
let view = 'start';
function route() {
  const id = location.hash.slice(1); view = DRAW[id] ? id : 'start';
  $$('.form').forEach(f => f.hidden = f.id !== view);
  if (view !== 'super') $('#phasorWin').hidden = true;
  if (view !== 'photons') stop();
  document.title = view === 'start' ? 'Waving' : $('#' + view).dataset.title + ' - Waving';
  scrollTo(0, 0); DRAW[view]();
}
function setLook(v) {
  document.documentElement.dataset.look = v; $(`[name=look][value="${v}"]`).checked = true;
  $('#cmdPattern').textContent = v === '1998' ? 'Draw Pattern' : 'Keep Pattern';
  $('#cmdEnv').textContent = v === '1998' ? 'Draw Envelope' : 'Keep Envelope';
  plotted = { ...S }; try { localStorage.setItem('waving.look', v); } catch {}
  DRAW[view]();
}
$$('[name=look]').forEach(r => r.onchange = () => setLook(r.value));
addEventListener('hashchange', route);
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { DRAW[view](); drawPhasor(); }, 80); });

traces = [{ ...slitParams(), kind: 'pattern', col: '#ff0000', seed: true }];
syncSliders();
let look = '1998'; try { look = localStorage.getItem('waving.look') || look; } catch {}
route(); setLook(look);
})();
