/* 움직이는 그림 엔진: 상태(st)를 단계별로 부드럽게 바꾸면서 SVG를 다시 그린다. */
const W = 600, H = 380;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const range = n => Array.from({ length: n }, (_, i) => i);
const sum = a => a.reduce((x, y) => x + y, 0);
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const fx = (v, d = 2) => { const s = String(+(+v).toFixed(d)); return s === '-0' ? '0' : s.replace('-', '−'); };
const tx = (v, d = 2) => fx(v, d).replace('−', '-');
const par = (v, d = 2) => (v < 0 ? `(${tx(v, d)})` : tx(v, d));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- SVG 도우미 ---------- */
const A = o => Object.entries(o || {}).map(([k, v]) => (v == null ? '' : ` ${k}="${v}"`)).join('');
const T = (x, y, s, o = {}) => { const { z = 19, f = 'var(--ink)', a = 'middle', b = 500, ...r } = o;
  return `<text x="${r2(x)}" y="${r2(y)}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="${b}"${A(r)}>${esc(s)}</text>`; };
const R = (x, y, w, h, f, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(0, w))}" height="${r2(Math.max(0, h))}" fill="${f}"${A(o)}/>`;
const C = (x, y, r, f, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(Math.max(0, r))}" fill="${f}"${A(o)}/>`;
const L = (x1, y1, x2, y2, s = 'var(--line)', w = 2, o = {}) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"${A(o)}/>`;
const P = (d, f = 'none', s = 'none', w = 2, o = {}) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${A(o)}/>`;
const G = (t, inner, op) => `<g${t ? ` transform="${t}"` : ''}${op == null ? '' : ` opacity="${r2(op)}"`}>${inner}</g>`;
const chip = (x, y, s, o = {}) => { const { f = 'var(--soft)', c = 'var(--ink)', z = 19, op, h = 36, w } = o; const ww = w || tw(s, z) + 26;
  return G('', R(x - ww / 2, y - h / 2, ww, h, f, { rx: h / 2 }) + T(x, y + z * .35, s, { z, f: c, b: 600 }), op); };
const tw = (s, z = 19) => sum([...String(s)].map(c => (/[가-힣ㄱ-ㅎ]/.test(c) ? .93 : /[ .,:'|il]/.test(c) ? .3 : .6))) * z;
const arrow = (x1, y1, x2, y2, s = 'var(--ink)', w = 3, o = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), n = 7 + w * 1.6, d = Math.hypot(x2 - x1, y2 - y1);
  if (d < 2) return ''; const bx = x2 - Math.cos(a) * n * .7, by = y2 - Math.sin(a) * n * .7;
  return L(x1, y1, bx, by, s, w, o) + P(`M${r2(x2)} ${r2(y2)}L${r2(x2 - n * Math.cos(a - .45))} ${r2(y2 - n * Math.sin(a - .45))}L${r2(x2 - n * Math.cos(a + .45))} ${r2(y2 - n * Math.sin(a + .45))}Z`, s, 'none', 0, o.opacity == null ? {} : { opacity: o.opacity }); };
const curve = (f, x0, x1, X, Y, n = 80) => range(n + 1).map(i => { const x = lerp(x0, x1, i / n); return (i ? 'L' : 'M') + r2(X(x)) + ' ' + r2(Y(f(x))); }).join('');
const axes = (x0, y0, x1, y1, xl, yl) => arrow(x0, y0, x1, y0, 'var(--mut)', 2) + arrow(x0, y0, x0, y1, 'var(--mut)', 2) + (xl ? T(x1, y0 + 24, xl, { z: 17, f: 'var(--mut)', a: 'end' }) : '') + (yl ? T(x0 + 8, y1 + 8, yl, { z: 17, f: 'var(--mut)', a: 'start' }) : '');
/* 길잡이 로봇 */
const bot = (x, y, s = 1, o = {}) => { const { look = 0, happy = 1, f = 'var(--c)', wave = 0 } = o;
  return G(`translate(${r2(x)} ${r2(y)}) scale(${s})`,
    L(0, -46, 0, -60, 'var(--ink)', 3) + C(0, -63, 5, 'var(--b)') +
    L(-27, 14, -40, 26, f, 8) + L(27, 14, 40, 26 - 34 * wave, f, 8) +
    R(-22, 2, 44, 36, f, { rx: 10 }) + R(-12, 12, 24, 12, 'var(--paper)', { rx: 4, opacity: .85 }) +
    R(-32, -46, 64, 48, f, { rx: 16 }) + R(-24, -38, 48, 31, 'var(--paper)', { rx: 11 }) +
    C(-10 + look * 4, -24, 4.5, 'var(--ink)') + C(10 + look * 4, -24, 4.5, 'var(--ink)') +
    P(happy > 0 ? 'M-7 -15Q0 -10 7 -15' : 'M-7 -12Q0 -17 7 -12', 'none', 'var(--ink)', 2.5) +
    R(-16, 38, 11, 9, 'var(--ink)', { rx: 3 }) + R(5, 38, 11, 9, 'var(--ink)', { rx: 3 })); };

/* ---------- 수식 ---------- */
const texCache = new Map();
const tex = (s, block) => { const k = (block ? 'B' : 'I') + s; if (!texCache.has(k)) { if (texCache.size > 4000) texCache.clear();
  texCache.set(k, katex.renderToString(s, { displayMode: !!block, throwOnError: false, strict: false, trust: false })); } return texCache.get(k); };

/* ---------- 장면 등록과 실행 ---------- */
const SCENES = {};
const scene = (id, def) => { SCENES[id] = { id, st: {}, ctl: [], ...def }; };
const copy = o => JSON.parse(JSON.stringify(o));
const mix = (a, b, t) => (typeof a === 'number' && typeof b === 'number' ? (t >= 1 ? b : lerp(a, b, t)) : Array.isArray(a) && Array.isArray(b) && a.length === b.length ? a.map((v, i) => mix(v, b[i], t)) : b);

function mountScene(host, id, opt = {}) {
  const def = SCENES[id];
  if (!def) { host.textContent = '장면을 찾을 수 없습니다: ' + id; return { stop() {} }; }
  const steps = def.steps || [], last = steps.length - 1, uid = 's' + Math.random().toString(36).slice(2, 7);
  const cum = k => { const s = copy(def.st); for (let i = 0; i <= k; i++) Object.assign(s, copy(steps[i]?.set || {})); return s; };
  let st = cum(0), k = 0, p = 1, playing = false, tween = null, holdUntil = 0, free = false, dirty = true, raf = 0, visible = false, dragId = null, t0 = performance.now(), frozen = null;
  host.className = 'scene';
  host.innerHTML = `<div class="stage"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(def.alt || '')}"></svg></div>` +
    (steps.length ? `<div class="sub"><div class="cap" id="${uid}c"></div><div class="nav"><button type="button" class="ib" data-n="prev" aria-label="이전 장면">${ICON.prev}</button><div class="dots">${steps.map((_, i) => `<button type="button" data-k="${i}" aria-label="${i + 1}번째 장면"></button>`).join('')}</div><button type="button" class="ib" data-n="next" aria-label="다음 장면">${ICON.next}</button><button type="button" class="pb" data-n="play"></button></div></div>` : '') +
    (def.ctl.length || def.read ? `<div class="hands">${def.ctl.length ? `<div class="hl">${def.hand || '직접 움직여 보세요'}</div><div class="ctl"></div>` : ''}${def.read ? '<div class="read" aria-live="off"></div>' : ''}</div>` : '');
  const $ = q => host.querySelector(q), svg = $('svg'), cap = $('.cap'), read = $('.read'), box = $('.ctl'), pb = $('.pb');
  const api = { st: () => st, set(o) { Object.assign(st, o); dirty = true; }, tween(o, ms = 700, done) { if (REDUCED) ms = 1; tween = { from: copy(st), to: { ...copy(st), ...o }, a: performance.now(), ms, done }; kick(); }, touch };
  const upd = [];
  def.ctl.forEach((c, i) => {
    const d = document.createElement('div'); d.className = 'c c-' + c.t; const cid = uid + i;
    if (c.t === 'range') { d.innerHTML = `<label for="${cid}">${c.l}</label><output></output><input type="range" id="${cid}" min="${c.min}" max="${c.max}" step="${c.step}">`;
      const inp = d.querySelector('input'), out = d.querySelector('output');
      inp.oninput = () => { touch(); st[c.k] = +inp.value; c.f && c.f(st, api); dirty = true; };
      upd.push(() => { if (+inp.value !== st[c.k]) inp.value = st[c.k]; const v = c.fmt ? c.fmt(st[c.k]) : fx(st[c.k]); if (out.textContent !== v) out.textContent = v; inp.style.setProperty('--p', clamp((st[c.k] - c.min) / (c.max - c.min), 0, 1) * 100 + '%'); });
    } else if (c.t === 'pick') { d.innerHTML = (c.l ? `<span class="pl" id="${cid}">${c.l}</span>` : '') + `<div class="seg" role="group"${c.l ? ` aria-labelledby="${cid}"` : ''}>${c.o.map(([, l], j) => `<button type="button" data-j="${j}">${esc(l)}</button>`).join('')}</div>`;
      const bs = [...d.querySelectorAll('button')];
      bs.forEach((b, j) => b.onclick = () => { touch(); st[c.k] = c.o[j][0]; c.f && c.f(st, api); dirty = true; });
      upd.push(() => bs.forEach((b, j) => b.setAttribute('aria-pressed', String(c.o[j][0] === st[c.k]))));
    } else if (c.t === 'btn') { d.innerHTML = `<button type="button" class="btn">${esc(c.l)}</button>`; d.firstChild.onclick = () => { touch(); c.f(st, api); dirty = true; };
    } else if (c.t === 'text') { d.innerHTML = `<label for="${cid}">${c.l}</label><input type="text" id="${cid}" maxlength="${c.max || 60}" autocomplete="off">`;
      const inp = d.querySelector('input'); inp.oninput = () => { touch(); st[c.k] = inp.value; dirty = true; };
      upd.push(() => { if (document.activeElement !== inp && inp.value !== st[c.k]) inp.value = st[c.k]; });
    }
    box.appendChild(d);
  });
  function touch() { playing = false; if (tween) { if (!tween.done) st = tween.to; tween = null; } if (!free) { free = true; k = Math.max(0, last); p = 1; } ui(); dirty = true; kick(); }
  function ui() { if (!cap) return; const c = free ? (def.freeCap || steps[last].c) : steps[k].c; if (cap.innerHTML !== c) cap.innerHTML = c;
    host.querySelectorAll('.dots button').forEach((b, i) => { b.toggleAttribute('data-on', !free && i <= k); b.toggleAttribute('data-now', !free && i === k); });
    const end = !playing && (free || k === last); const v = playing ? ICON.pause + '멈춤' : end ? ICON.again + '처음부터' : ICON.play + '재생'; if (pb.dataset.v !== v) { pb.innerHTML = v; pb.dataset.v = v; }
    $('[data-n=prev]').disabled = !free && k === 0; $('[data-n=next]').disabled = free || k === last; }
  function go(n, auto) { free = false; k = clamp(n, 0, last); playing = !!auto; const from = k ? cum(k - 1) : cum(0), to = cum(k); st = from; p = 0;
    tween = { from: copy(from), to, a: performance.now(), ms: REDUCED ? 1 : steps[k].d || 1600, step: true }; ui(); kick(); }
  const readTime = c => Math.max(2600, c.replace(/<[^>]*>/g, '').length * 85);
  if (steps.length) host.querySelector('.nav').onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) go(+b.dataset.k, false); else if (b.dataset.n === 'prev') go(free ? last : k - 1, false); else if (b.dataset.n === 'next') go(k + 1, false);
    else if (playing) { playing = false; ui(); } else if (free || k === last) go(0, true); else { playing = true; holdUntil = performance.now() + 300; ui(); kick(); } };
  const pt = e => { const q = svg.getBoundingClientRect(), c = e.touches ? e.touches[0] : e; return [(c.clientX - q.left) / q.width * W, (c.clientY - q.top) / q.height * H]; };
  if (def.hit) {
    svg.addEventListener('touchstart', e => { const [x, y] = pt(e); if (def.hit(st, x, y) != null && def.hold !== false) e.preventDefault(); }, { passive: false });
    svg.addEventListener('pointerdown', e => { const [x, y] = pt(e), h = def.hit(st, x, y); if (h == null) return; touch(); dragId = h; try { svg.setPointerCapture(e.pointerId); } catch (_) {} def.drag(st, h, x, y, true, api); dirty = true; });
    svg.addEventListener('pointermove', e => { const [x, y] = pt(e); if (dragId == null) { svg.style.cursor = def.hit(st, x, y) != null ? 'pointer' : ''; return; } def.drag(st, dragId, x, y, false, api); dirty = true; });
    const up = () => { dragId = null; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }
  function paint(now) { svg.innerHTML = def.draw(st, k, p, REDUCED ? 0 : (now - t0) / 1000, free); upd.forEach(f => f());
    if (read) { const h = def.read(st, k, free); if (h !== read.dataset.v) { read.dataset.v = h; read.innerHTML = h; } } }
  function loop(now) { raf = 0; if (!visible && !frozen) return;
    if (tween) { const q = clamp((now - tween.a) / tween.ms, 0, 1), e = ease(q); for (const key in tween.to) st[key] = mix(tween.from[key], tween.to[key], e); if (tween.step) p = q; dirty = true;
      if (q >= 1) { const w = tween; tween = null; if (w.step) { p = 1; holdUntil = now + readTime(steps[k].c); } w.done && w.done(); } }
    else if (playing && now > holdUntil) { if (k < last) go(k + 1, true); else { playing = false; ui(); } }
    if (dirty || (def.live && !REDUCED)) { paint(now); dirty = false; }
    if (tween || playing || (def.live && !REDUCED) || dirty || dragId != null) kick(); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  const io = new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v === visible) return; visible = v; if (v) { if (opt.auto !== false && !REDUCED && steps.length && k === 0 && !free && !host.dataset.seen) { host.dataset.seen = 1; go(0, true); } dirty = true; kick(); } }, { threshold: .15 });
  io.observe(host); ui(); paint(performance.now());
  svg.addEventListener('pointermove', () => { if (dragId != null) kick(); }); svg.addEventListener('pointerdown', () => kick());
  host._t = { def, steps, jump(i, q = 1) { playing = false; tween = null; free = false; k = i; const a = i ? cum(i - 1) : cum(0), b = cum(i); st = a; for (const key in b) st[key] = mix(a[key], b[key], ease(q)); p = q; ui(); paint(t0 + 1300); }, st: () => st };
  return { stop() { io.disconnect(); cancelAnimationFrame(raf); visible = false; }, play: () => go(0, true), go };
}
const ICON = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M7 4.5v15l12-7.5z"/></svg>', pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3.5"/></svg>',
  again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4.5h4.5"/></svg>'
};
