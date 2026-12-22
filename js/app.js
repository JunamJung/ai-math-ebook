/* 전자책 화면: 쪽 넘기기, 본문, 낱말 풀이, 평가문항 */
{
  const $ = (q, r = document) => r.querySelector(q), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const store = { get() { try { return JSON.parse(localStorage.getItem('aimath') || '{}'); } catch (_) { return {}; } }, set(o) { try { localStorage.setItem('aimath', JSON.stringify({ ...store.get(), ...o })); } catch (_) {} } };

  /* 쪽 목록 만들기 */
  const PAGES = [];
  BOOK.forEach((u, ui) => {
    const add = o => { o.u = u; o.ui = ui; o.no = PAGES.length + 1; PAGES.push(o); return o; };
    if (u.n) { u.first = add({ id: u.id, kind: 'open', t: u.t, q: u.q });
      u.pages.forEach((g, i) => add(Object.assign(g, { id: `${u.id}-${i + 1}`, label: `${u.n}-${i + 1}` })));
      add({ id: u.id + '-sum', kind: 'sum', t: '한눈에 정리', q: `${u.n}단원에서 꼭 기억할 것` }); add({ id: u.id + '-quiz', kind: 'quiz', t: '기본 평가문항', q: '세 문제로 확인해 보세요' });
    } else u.pages.forEach((g, i) => { add(g); if (!i) u.first = g; });
  });
  const byId = Object.fromEntries(PAGES.map(g => [g.id, g]));

  /* 글 속 낱말 표시 */
  const TR = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
  const termsIn = t => [...t.matchAll(TR)].map(m => m[1]);
  const rich = t => t.replace(TR, (_, k, s) => { if (!TERMS[k]) console.error('낱말 없음', k); return `<button type="button" class="term" data-w="${k}">${s || TERMS[k][0].replace(/\(.*\)/, '')}</button>`; });
  const WHERE = {}; PAGES.forEach(g => (g.b || []).forEach(b => b.p && termsIn(b.p).forEach(k => { (WHERE[k] = WHERE[k] || new Set()).add(g.id); })));
  const note = k => { const [n, e, d, x] = TERMS[k]; return `<div class="note" data-w="${k}"><dt>${n}<span lang="en">${e}</span></dt><dd>${d}</dd><dd class="eg"><b>예</b> ${x}</dd></div>`; };

  const video = k => { const [id, t, by, lang, d] = VIDEOS[k]; const url = `https://www.youtube.com/watch?v=${id}`;
    const inner = window.NO_EMBED ? `<a class="vlink" href="${url}" target="_blank" rel="noopener">${ICON.play}<span>유튜브에서 보기</span></a>` :
      `<iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${id}?rel=0&hl=ko&cc_lang_pref=ko${lang === 'en' ? '&cc_load_policy=1' : ''}" title="${esc(t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    return `<figure class="video"><div class="vbox">${inner}</div><figcaption><b>${esc(t)}</b><span>${esc(by)}</span><p>${d}${lang === 'en' ? ' <em>영어 영상이에요. 재생 화면의 설정에서 한국어 자막이나 자동 번역 자막을 고를 수 있습니다.</em>' : ''}</p><a href="${url}" target="_blank" rel="noopener">유튜브에서 열기</a></figcaption></figure>`; };

  const block = b => {
    if (b.p) return `<p>${rich(b.p)}</p>`;
    if (b.f) return `<div class="formula"><div class="fx">${b.f.split(/,?\\qquad/).map(x => tex(x, 1)).join('')}</div>${b.d.length ? `<dl>${b.d.map(([s, m]) => `<div>${s ? `<dt>${tex(s)}</dt>` : ''}<dd>${m}</dd></div>`).join('')}</dl>` : ''}</div>`;
    if (b.ex) return `<div class="ex"><h3>예제</h3><p>${b.ex.q}</p><details><summary>풀이 보기</summary><ol>${b.ex.s.map(s => `<li>${s}</li>`).join('')}</ol><p class="ans"><b>답</b> ${b.ex.a}</p></details></div>`;
    if (b.w) return `<div class="warn"><h3>헷갈리기 쉬워요</h3><p>${b.w}</p></div>`;
    if (b.life) return `<div class="life"><h3>생활 속에서</h3><p>${b.life}</p></div>`;
    if (b.v) return `<div class="videos"><h3>영상으로 더 보기</h3>${b.v.map(video).join('')}</div>`;
    if (b.topics) return `<div class="topics"><h3>골라 볼 만한 탐구 주제</h3><ul>${b.topics.map(([a, t]) => `<li><span>${a}</span>${t}</li>`).join('')}</ul></div>`;
    if (b.check) return `<div class="checks"><h3>제출 전 점검표</h3>${b.check.map((c, i) => `<label><input type="checkbox" id="ck${i}"><span>${c}</span></label>`).join('')}</div>`;
    return '';
  };

  /* 미리 알면 좋은 수학 카드 */
  const mini = (d) => `<svg viewBox="0 0 220 130" aria-hidden="true">${d}</svg>`;
  const READY = [
    ['좌표와 기울기', '중학교', mini(L(20, 110, 205, 110) + L(20, 110, 20, 10) + L(30, 105, 190, 25, 'var(--c)', 5) + L(70, 85, 130, 85, 'var(--b)', 3) + L(130, 85, 130, 55, 'var(--b)', 3) + T(100, 104, '2', { z: 17 }) + T(143, 76, '1', { z: 17 })), 'y=ax+b에서 a는 기울기. 오른쪽으로 2 갈 때 위로 1 올라가면 기울기는 1/2입니다.', 'y=3x+1에서 x가 2만큼 늘면 y는?', '3×2=6만큼 늘어난다', '1·4단원'],
    ['피타고라스 정리', '중학교', mini(P('M40 110L160 110L160 20Z', 'var(--soft)', 'var(--c)', 5) + T(100, 128, '4', { z: 18 }) + T(174, 72, '3', { z: 18 }) + T(88, 58, '5', { z: 20, b: 800, f: 'var(--b)' })), '직각삼각형에서 밑변²+높이²=빗변². 두 점 사이의 거리를 잴 때 씁니다.', '두 점 (1, 2), (4, 6) 사이의 거리는?', '√(3²+4²)=5', '2단원'],
    ['집합', '공통수학2', mini(C(85, 65, 50, 'var(--c)', { opacity: .35 }) + C(135, 65, 50, 'var(--b)', { opacity: .35 }) + T(56, 72, 'A', { z: 20, b: 800 }) + T(164, 72, 'B', { z: 20, b: 800 }) + T(110, 72, '∩', { z: 24, b: 800 })), '둘 다 들어 있으면 교집합 ∩, 하나라도 들어 있으면 합집합 ∪.', 'A={1, 2, 3}, B={2, 3, 4}의 합집합의 원소는 몇 개?', '1, 2, 3, 4로 4개', '2단원'],
    ['행렬', '공통수학1', mini(brackets(50, 20, 120, 90) + [1, 2, 3, 4, 5, 6].map((v, i) => T(74 + (i % 3) * 36, 55 + Math.floor(i / 3) * 40, v, { z: 23, b: 700, f: i < 3 ? 'var(--c)' : 'var(--ink)' })).join('')), '수를 네모나게 늘어놓은 것. 가로줄이 행, 세로줄이 열입니다.', '그림의 행렬에서 2행 1열의 성분은?', '둘째 가로줄의 첫째 수, 4', '3단원'],
    ['이차함수', '중학교·공통수학1', mini(L(20, 110, 205, 110) + P(curve(x => x * x, -1.15, 1.15, x => 110 + x * 75, y => 100 - y * 68), 'none', 'var(--c)', 5) + C(110, 100, 7, 'var(--b)')), 'y=(x−p)²+q의 그래프는 포물선이고, x=p에서 가장 작은 값 q를 가집니다.', 'y=2(x−3)²+1이 가장 작을 때의 x와 y는?', 'x=3일 때 y=1', '4단원'],
    ['합의 기호 ∑', '대수', mini(T(70, 88, '∑', { z: 78, b: 500, f: 'var(--c)' }) + T(70, 118, 'i=1', { z: 16 }) + T(70, 24, '3', { z: 16 }) + T(128, 78, 'xᵢ', { z: 34, b: 700 })), '차례로 넣어 모두 더하라는 뜻. 그림은 x₁+x₂+x₃입니다.', 'x₁=2, x₂=5, x₃=1이면 그림의 값은?', '2+5+1=8', '1·4·5단원']
  ];

  let live = [];
  const mount = (h, id, o) => { const m = mountScene(h, id, o); live.push(m); return m; };
  const head = g => `<header class="ph"><p class="crumb">${g.u.n ? `${g.u.n}단원 ${g.u.t}` : g.u.t}</p><h1>${g.t}</h1>${g.q ? `<p class="q">${g.q}</p>` : ''}</header>`;
  const VIEW = {
    cover(g, a) { a.innerHTML = `<div class="cover"><div class="ct"><p>2022 개정 교육과정</p><h1>인공지능 수학</h1><p class="cs">글과 사진과 숫자가 어떻게 인공지능의 판단이 되는지, 움직이는 그림으로 읽는 전자책</p><div class="cb"><button type="button" class="btn big" data-go="${store.get().last && byId[store.get().last] && store.get().last !== 'cover' ? store.get().last : 'guide'}">${store.get().last && store.get().last !== 'cover' && byId[store.get().last] ? '이어서 읽기' : '읽기 시작'}</button></div></div><div data-scene="cover"></div></div>
      <ol class="ulist">${BOOK.filter(u => u.n).map(u => `<li style="--cl:${u.c[0]};--cd:${u.c[1]}"><button type="button" data-go="${u.id}"><b>${u.n}</b><span>${u.t}</span><small>${u.q}</small></button></li>`).join('')}</ol>`; },
    guide(g, a) { a.innerHTML = head(g) + `<div data-scene="map"></div><section class="text"><h2>이 과목에서 배우는 것</h2><p>인공지능 수학은 고등학교 진로 선택 과목입니다. 인공지능이 글과 사진을 수로 바꾸고, 계산하고, 예측하고, 스스로 고쳐 가는 과정을 집합, 벡터, 행렬, 확률, 함수, 미분으로 읽어 냅니다. 새로운 계산을 많이 배우기보다 <b>이미 아는 수학이 어디에 쓰이는지</b> 확인하는 과목이에요.</p></section>
      <section class="how"><h2>이렇게 읽으세요</h2><ul><li><b>보기</b> 그림이 스스로 움직이며 설명합니다. 화살표를 누르면 한 장면씩 넘어가요.</li><li><b>만지기</b> 막대와 버튼으로 값을 바꾸면 그림과 식이 함께 달라집니다.</li><li><b>낱말</b> 밑줄 친 낱말의 풀이는 바로 옆에 있습니다.</li><li><b>확인</b> 예제와 단원 끝 문제 세 개로 이해했는지 살펴보세요.</li></ul></section>
      <section class="stds"><h2>교육과정 성취기준</h2>${BOOK.filter(u => u.n).map(u => `<details style="--cl:${u.c[0]};--cd:${u.c[1]}"><summary><b>${u.n}</b>${u.t}</summary><ul>${u.std.map(s => `<li>${s}</li>`).join('')}</ul><button type="button" class="btn" data-go="${u.id}">${u.n}단원으로 가기</button></details>`).join('')}</section>`; },
    ready(g, a) { a.innerHTML = head(g) + `<p class="lead">모두 완벽하지 않아도 괜찮습니다. 본문에서 필요할 때마다 다시 설명해요. 확률과 미분은 4단원에서 처음부터 다룹니다.</p><div class="cards">${READY.map(r => `<section class="card">${r[2]}<h2>${r[0]}</h2><small>${r[1]}에서 배움 · ${r[6]}에서 씀</small><p>${r[3]}</p><details><summary>${r[4]}</summary><p class="ans"><b>답</b> ${r[5]}</p></details></section>`).join('')}</div>`; },
    open(g, a) { const u = g.u; a.innerHTML = `<div class="opener"><div class="ot"><b class="un">${u.n}</b><h1>${u.t}</h1><p class="q">${u.q}</p></div><div data-scene="${u.o}"></div></div><section><h2>이 단원의 차례</h2><ol class="mini">${u.pages.map(x => `<li><button type="button" data-go="${x.id}"><b>${x.label}</b><span>${x.t}</span><small>${x.q}</small></button></li>`).join('')}</ol></section><section class="stds"><h2>성취기준</h2><ul>${u.std.map(s => `<li>${s}</li>`).join('')}</ul></section>`; },
    page(g, a) { const seen = new Set(); a.innerHTML = head(g) + `<div data-scene="${g.s}"></div><p class="key">${g.k}</p><div class="blocks">${g.b.map(b => { const ks = b.p ? termsIn(b.p).filter(k => !seen.has(k) && seen.add(k)) : []; return `<div class="row${ks.length ? ' has' : ''}">${ks.length ? `<aside class="notes" aria-label="낱말 풀이"><dl>${ks.map(note).join('')}</dl></aside>` : ''}<div class="main">${block(b)}</div></div>`; }).join('')}</div>`; },
    sum(g, a) { a.innerHTML = head(g) + `<div class="sums">${g.u.sum.map(([n, t, i]) => `<button type="button" data-go="${g.u.id}-${i}"><b>${n}</b><span>${t.startsWith('T:') ? tex('\\displaystyle ' + t.slice(2)) : t}</span><small>${g.u.n}-${i} 다시 보기</small></button>`).join('')}</div>`; },
    quiz(g, a) { a.innerHTML = head(g) + g.u.quiz.map((q, i) => `<section class="quiz" data-i="${i}"><h2><b>${i + 1}</b>문제</h2><p class="qq">${q.q}</p><div class="fig" data-scene="${q.s}"></div><form>${q.o ? `<fieldset><legend class="sr">보기</legend>${q.o.map((o, j) => `<label class="opt"><input type="radio" name="${q.s}" value="${j}" id="${q.s}-${j}"><i>${'①②③④'[j]}</i><span>${o}</span></label>`).join('')}</fieldset>` : `<label class="num" for="${q.s}-n">답</label><span class="nw"><input id="${q.s}-n" type="text" inputmode="text" autocomplete="off" maxlength="16">${q.unit ? `<span>${q.unit}</span>` : ''}</span>`}<div class="qb"><button type="submit" class="btn pri">채점하기</button><button type="button" class="btn" data-hint>힌트</button><button type="button" class="btn" data-sol>풀이 보기</button></div><p class="res" role="status"></p></form><ol class="sol" hidden>${SCENES[q.s].steps.slice(1).map(s => `<li>${s.c}</li>`).join('')}</ol></section>`).join('');
      a.querySelectorAll('.quiz').forEach(sec => { const q = g.u.quiz[+sec.dataset.i], fig = $('.fig', sec), res = $('.res', sec), m = mount(fig, q.s, { auto: false }); fig.classList.add('locked');
        const say = (t, c) => { res.textContent = t; res.className = 'res ' + (c || ''); };
        $('form', sec).onsubmit = e => { e.preventDefault(); let ok; if (q.o) { const c = $('input:checked', sec); if (!c) return say('보기를 하나 골라 주세요.'); ok = +c.value === q.a; } else { const n = num($(`#${q.s}-n`).value); if (n == null) return say('수로 답을 적어 주세요. 분수는 2/3처럼 씁니다.'); const t = num(q.a); ok = Math.abs(n - t) < (q.a.includes('/') ? .005 : 1e-6); } say(ok ? '정답입니다! 풀이도 확인해 보세요.' : '아직 아니에요. 힌트를 보고 다시 풀어 보세요.', ok ? 'ok' : 'no'); };
        $('[data-hint]', sec).onclick = () => say('힌트: ' + q.hint);
        $('[data-sol]', sec).onclick = () => { fig.classList.remove('locked'); $('.sol', sec).hidden = false; m.go(1, true); fig.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); }; }); },
    words(g, a) { const ks = Object.keys(TERMS).sort((x, y) => TERMS[x][0].localeCompare(TERMS[y][0], 'ko')); a.innerHTML = head(g) + `<label class="find" for="wf">낱말 찾기 <input id="wf" type="search" placeholder="예: 벡터" autocomplete="off"></label><p class="cnt" role="status"></p><dl class="dict">${ks.map(k => `<div class="wi" data-s="${esc(TERMS[k].join(' ').toLowerCase())}">${note(k)}<p class="wh">${[...(WHERE[k] || [])].map(i => `<button type="button" data-go="${i}">${byId[i].label} ${byId[i].t}</button>`).join('')}</p></div>`).join('')}</dl>`;
      const inp = $('#wf'), cnt = $('.cnt'), run = () => { const v = inp.value.trim().toLowerCase(); let n = 0; a.querySelectorAll('.wi').forEach(e => { const on = !v || e.dataset.s.includes(v); e.hidden = !on; n += on; }); cnt.textContent = n ? `낱말 ${n}개` : '찾는 낱말이 없습니다. 다른 말로 찾아보세요.'; }; inp.oninput = run; run(); },
    films(g, a) { a.innerHTML = head(g) + BOOK.filter(u => u.n).map(u => { const vs = u.pages.flatMap(x => (x.b || []).filter(b => b.v).flatMap(b => b.v.map(k => [k, x]))); return vs.length ? `<section class="films"><h2>${u.n}단원 ${u.t}</h2>${vs.map(([k, x]) => video(k) + `<button type="button" class="btn back" data-go="${x.id}">${x.label} ${x.t} 읽기</button>`).join('')}</section>` : ''; }).join(''); },
    about(g, a) { a.innerHTML = head(g) + `<section class="text"><h2>만든 기준</h2><p>2022 개정 교육과정 고등학교 수학과 진로 선택 과목 「인공지능 수학」의 다섯 영역과 성취기준 15개에 맞추어 새로 쓴 학습 자료입니다. 교과서의 글과 그림을 옮기지 않았습니다. 성취기준 문장은 교육부 고시 제2022-33호 [별책 8] 수학과 교육과정을 옮긴 자료를 따랐으니, 공식 문서에 쓸 때는 고시 원문을 확인하세요.</p><h2>자료에 대하여</h2><p>자전거 대여, 메일, 매점, 별점, 정확도처럼 본문과 문제에 나오는 수는 모두 이해를 돕기 위해 만든 <b>가상 자료</b>입니다.</p><h2>계산 약속</h2><p>TF-IDF는 로그를 쓰지 않는 TF×(N÷DF)로, 손실은 1/2을 붙이지 않은 평균제곱오차로 계산합니다. 퍼셉트론은 가중합이 기준값과 같으면 1을 냅니다. 책이나 프로그램에 따라 약속이 다를 수 있습니다.</p><h2>영상과 기록</h2><p>영상은 유튜브에 올라온 것을 연결했으며 저작권은 각 제작자에게 있습니다. 읽은 쪽과 글자 크기는 이 기기의 브라우저에만 저장되고, 입력한 답은 어디로도 보내지 않습니다.</p><p>글꼴: Pretendard, Noto Serif KR (SIL OFL). 수식: KaTeX (MIT).</p></section>`; }
  };
  const num = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/[，,\s]/g, '').replace(/(%p|%|점|퍼센트)$/, ''); const m = s.match(/^(-?\d*\.?\d+)(?:\/(\d*\.?\d+))?$/); if (!m) return null; const v = m[2] ? +m[1] / +m[2] : +m[1]; return isFinite(v) ? v : null; };

  /* 화면 틀 */
  const tabs = $('#tabs'), toc = $('#toc'), art = $('#art'), pageEl = $('#page');
  tabs.innerHTML = BOOK.map((u, i) => `<button type="button" data-u="${i}" style="--cl:${u.c[0]};--cd:${u.c[1]}" aria-label="${u.n ? u.n + '단원 ' : ''}${u.t}"${u.n ? '' : ` data-s="${i ? '더' : '처음'}"`}>${u.n ? `<b>${u.n}</b>` : ''}<span>${u.t}</span></button>`).join('');
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) go(BOOK[+b.dataset.u].first.id); };
  const fit = () => art.querySelectorAll('.fx .katex-display').forEach(d => { d.style.fontSize = ''; const w = d.clientWidth, r = d.scrollWidth; if (r > w + 1) d.style.fontSize = Math.max(.5, w / r * .97) + 'em'; });
  addEventListener('resize', fit); if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
  let cur = null;
  const go = id => { if (location.hash.slice(1) === id) show(id); else location.hash = id; };
  function show(id) {
    const g = byId[id] || PAGES[0], i = PAGES.indexOf(g), dir = cur ? i - PAGES.indexOf(cur) : 0, old = cur; live.forEach(m => m.stop()); live = [];
    const u = g.u; for (const [k, val] of [['--cl', u.c[0]], ['--cd', u.c[1]], ['--bl', u.b[0]], ['--bd', u.b[1]]]) document.documentElement.style.setProperty(k, val);
    document.title = g.id === 'cover' ? '인공지능 수학' : `${g.t} · 인공지능 수학`;
    if (dir && !REDUCED) { const leaf = el('div', 'leaf ' + (dir > 0 ? 'fwd' : 'bwd')); pageEl.appendChild(leaf); leaf.addEventListener('animationend', () => leaf.remove()); setTimeout(() => leaf.remove(), 900); }
    cur = g; art.className = 'k-' + (g.kind || 'page'); (VIEW[g.kind] || VIEW.page)(g, art); if (g.kind === 'study') VIEW.page(g, art);
    art.querySelectorAll('[data-scene]').forEach(h => { if (!h.classList.contains('scene')) mount(h, h.dataset.scene); });
    [...tabs.children].forEach((b, j) => { const on = j === g.ui; b.toggleAttribute('data-on', on); on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); if (on) tabs.scrollTo({ left: b.offsetLeft - tabs.clientWidth / 2 + b.clientWidth / 2, behavior: 'auto' }); });
    fit(); const s = store.get(), seen = new Set(s.seen || []); seen.add(g.id); store.set({ last: g.id, seen: [...seen] });
    const items = PAGES.filter(x => x.u === u); toc.innerHTML = `<details ${innerWidth > 980 ? 'open' : ''}><summary><span class="tu">${u.n ? u.n + '단원' : ''}</span><span class="tt">${u.t}</span><span class="tm">차례</span></summary><ol>${items.map(x => `<li><button type="button" data-go="${x.id}"${x === g ? ' aria-current="page"' : ''}${seen.has(x.id) ? ' data-seen' : ''}><span>${x.kind === 'open' ? '여는 쪽' : x.t}</span><i>${x.no}</i></button></li>`).join('')}</ol></details>`;
    const pv = PAGES[i - 1], nx = PAGES[i + 1]; $('#prev').disabled = !pv; $('#next').disabled = !nx; $('#prev span').textContent = pv ? pv.t : ''; $('#next span').textContent = nx ? nx.t : ''; $('#no').textContent = `${g.no} / ${PAGES.length}`; $('#bar').style.width = g.no / PAGES.length * 100 + '%';
    if (old) { scrollTo(0, 0); art.focus({ preventScroll: true }); }
  }
  const step = d => { const n = PAGES[PAGES.indexOf(cur) + d]; if (n) go(n.id); };
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) return go(b.dataset.go); const t = e.target.closest('.term'); if (t) { const n = art.querySelector(`.note[data-w="${t.dataset.w}"]`); if (n) { n.classList.remove('flash'); void n.offsetWidth; n.classList.add('flash'); n.scrollIntoView({ block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth' }); } } });
  document.addEventListener('keydown', e => { if (e.target.matches('input,textarea,select,summary') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'Escape' && document.body.classList.contains('wide')) wide(false); });
  const size = n => { document.documentElement.style.setProperty('--fs', n); store.set({ size: n }); $('#sz').textContent = Math.round(n * 100) + '%'; $('#sm').disabled = n <= .9; $('#lg').disabled = n >= 1.4; dispatchEvent(new Event('resize')); };
  let fs = clamp(+store.get().size || 1, .9, 1.4); size(fs); $('#sm').onclick = () => size(fs = r1(clamp(fs - .1, .9, 1.4))); $('#lg').onclick = () => size(fs = r1(clamp(fs + .1, .9, 1.4)));
  const wide = on => { document.body.classList.toggle('wide', on); $('#wd').setAttribute('aria-pressed', on); $('#wd').textContent = on ? '원래대로' : '크게 보기'; const d = document; try { if (on && d.documentElement.requestFullscreen) d.documentElement.requestFullscreen().catch(() => {}); else if (!on && d.fullscreenElement) d.exitFullscreen().catch(() => {}); } catch (_) {} };
  $('#wd').onclick = () => wide(!document.body.classList.contains('wide')); document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('wide')) wide(false); });
  addEventListener('hashchange', () => show(location.hash.slice(1))); show(location.hash.slice(1));
  window.__book = { PAGES, num };
}
