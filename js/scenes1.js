/* 표지, 단원 1 장면 */
/* ----- 표지: 추세선과 손실이 함께 움직인다 ----- */
const DATA0 = [[1, 2.3], [2, 3.4], [3, 5.6], [4, 6.6], [5, 8.9]];
const E0 = a => sum(DATA0.map(([x, y]) => (y - a * x) ** 2)) / 5, A0 = sum(DATA0.map(([x, y]) => x * y)) / sum(DATA0.map(([x]) => x * x));
scene('cover', { alt: '공이 손실 곡선을 따라 내려가는 동안 직선이 점들에 맞추어지는 그림', live: 1, st: { a: .35, vis: 1 },
  hand: '공을 다른 곳에 놓아 보세요',
  ctl: [{ t: 'range', k: 'a', l: '직선의 기울기 a', min: .2, max: 3.3, step: .05 }, { t: 'btn', l: '스스로 배우게 하기', f: (s, api) => { const g = () => { const n = s2().a; if (Math.abs(n - A0) > .01) api.tween({ a: n - .03 * dE0(n) }, 420, g); }; const s2 = api.st; g(); } }],
  steps: [{ c: '인공지능이 처음 그은 직선은 점들과 많이 어긋납니다. 어긋난 정도가 오른쪽 언덕의 높이예요.', d: 900 },
    { c: '언덕을 내려갈수록 왼쪽 직선이 점들에 가까워집니다.', set: { a: 1.2 }, d: 1800 },
    { c: '가장 낮은 곳에 닿으면 가장 잘 맞는 직선이 됩니다. 이것이 “학습”이에요.', set: { a: r2(A0) }, d: 2200 }],
  draw(s, k, p, now) { const X = x => 40 + x * 42, Y = y => 330 - y * 29, U = a => 330 + a * 74, V = e => 330 - Math.min(e, 32) * 8.6; const e = E0(s.a);
    return axes(40, 330, 285, 40, '', '') + DATA0.map(([x, y]) => L(X(x), Y(y), X(x), Y(s.a * x), 'var(--b)', 3, { opacity: .7 })).join('') + L(X(0), Y(0), X(Math.min(5.7, 9.9 / s.a)), Y(Math.min(5.7 * s.a, 9.9)), 'var(--c)', 6) +
      DATA0.map(([x, y]) => C(X(x), Y(y), 9, 'var(--ink)')).join('') +
      P(curve(E0, .07, 3.44, U, V) + 'L584 330L335 330Z', 'var(--soft)') + P(curve(E0, .07, 3.44, U, V), 'none', 'var(--c)', 5) + C(U(s.a), V(e) - 15, 15, 'var(--b)') + C(U(s.a) - 5, V(e) - 20, 4, 'var(--on)', { opacity: .8 }) +
      T(160, 362, '점과 직선', { z: 18, f: 'var(--mut)' }) + T(460, 362, '어긋난 정도', { z: 18, f: 'var(--mut)' }); } });
const dE0 = a => sum(DATA0.map(([x, y]) => -2 * x * (y - a * x))) / 5;

/* ----- 과목 지도 ----- */
scene('map', { alt: '다섯 단원이 하나의 길로 이어진 지도', st: { t: 0 }, live: 1,
  steps: [{ c: '현실의 정보는 글, 사진, 숫자처럼 모양이 제각각입니다.', set: { t: 0 }, d: 600 }, { c: '<b>1단원</b> 인공지능이 무엇이고 데이터에서 어떻게 배우는지 알아봅니다.', set: { t: 1 } }, { c: '<b>2단원</b> 글을 집합과 벡터로 바꿉니다.', set: { t: 2 } }, { c: '<b>3단원</b> 사진을 행렬로 바꿉니다.', set: { t: 3 } }, { c: '<b>4단원</b> 확률, 함수, 미분으로 가장 좋은 예측을 찾습니다.', set: { t: 4 } }, { c: '<b>5단원</b> 배운 수학으로 실제 문제를 해결하고 탐구합니다.', set: { t: 5 } }],
  draw(s, k, p, now) { const pts = [[50, 315], [150, 225], [255, 305], [360, 195], [465, 275], [545, 140]], N = ['', '인공지능과 빅데이터', '텍스트', '이미지', '예측과 최적화', '탐구'], col = ['#666', '#2b50e0', '#d6363f', '#00806f', '#c96a00', '#b3246e'];
    const path = 'M50 315C100 315 110 225 150 225S215 305 255 305S320 195 360 195S430 275 465 275S520 210 545 140', i = clamp(Math.floor(s.t), 0, 4), f = s.t - i, cx = lerp(pts[i][0], pts[i + 1][0], f), e = f * f * (3 - 2 * f), cy = lerp(pts[i][1], pts[i + 1][1], e);
    return P(path, 'none', 'var(--line)', 16) + P(path, 'none', 'var(--paper)', 2, { 'stroke-dasharray': '8 12' }) +
      pts.map(([x, y], j) => j ? G('', C(x, y, 27, s.t >= j - .05 ? col[j] : 'var(--line)') + T(x, y + 8, j, { z: 24, f: s.t >= j - .05 ? '#fff' : 'var(--mut)', b: 800 }) + T(clamp(x, 80, 540), y + 54, N[j], { z: 18, b: 700, stroke: 'var(--paper)', 'stroke-width': 6, 'paint-order': 'stroke', 'stroke-linejoin': 'round', opacity: s.t >= j - .05 ? 1 : 0 })) : '').join('') +
      [['글', 0], ['사진', 1], ['숫자', 2]].map(([t, j]) => chip(200 + j * 100, 60 + 6 * Math.sin(now * 2 + j), t, { z: 23, h: 46, f: 'var(--c)', c: 'var(--on)', op: 1 - clamp(s.t, 0, 1) })).join('') + bot(cx, cy - 72 + Math.sin(now * 3) * 3, .82, { wave: s.t > 4.9 ? .5 + .5 * Math.sin(now * 8) : 0 }); } });

/* ----- 1단원 여는 그림 ----- */
scene('o1', { alt: '데이터가 로봇에게 흘러 들어가 판단으로 나오는 그림', live: 1, draw(s, k, p, now) {
  const it = ['3.5', '사진', '글', '0', '소리', '1', '27', '지도'];
  return R(0, 300, 600, 80, 'var(--soft)') + it.map((t, i) => { const q = ((now * .13 + i / it.length) % 1), x = lerp(-40, 300, q), y = 130 + 95 * Math.sin(i * 2.1) * (1 - q) + 40 * q; return chip(x, y, t, { op: q > .88 ? (1 - q) * 8 : 1, f: i % 2 ? 'var(--c)' : 'var(--b)', c: 'var(--on)' }); }).join('') +
    bot(320, 200, 2, { wave: .5 + .5 * Math.sin(now * 3) }) + arrow(420, 180, 480, 180, 'var(--c)', 7) + G('', R(490, 145, 92, 70, 'var(--c)', { rx: 14 }) + T(536, 188, now % 3 < 1.5 ? '고양이!' : '맑음!', { f: 'var(--on)', z: 21, b: 700 })); } });

/* ----- 1-1 포함 관계 ----- */
scene('nest', { alt: '인공지능, 기계학습, 딥러닝이 차례로 포함되는 원', st: { a: 1, b: 0, c: 0, sel: 0 },
  steps: [{ c: '<b>인공지능</b>: 사람처럼 판단하는 컴퓨터 기술 전체입니다. 사람이 규칙을 하나하나 적어 준 것도 들어가요.', set: { a: 1 }, d: 900 },
    { c: '<b>기계학습</b>: 규칙을 사람이 적는 대신, 데이터에서 기계가 규칙을 찾아냅니다.', set: { b: 1 } },
    { c: '<b>딥러닝</b>: 기계학습 가운데 인공 뉴런을 여러 층 쌓아 배우는 방법입니다.', set: { c: 1 } },
    { c: '그래서 <b>딥러닝 ⊂ 기계학습 ⊂ 인공지능</b>. 수학의 “부분집합” 관계예요.', set: { sel: 4 }, d: 800 }],
  hand: '원을 골라 어떤 예가 들어가는지 보세요', ctl: [{ t: 'pick', k: 'sel', o: [[1, '인공지능'], [2, '기계학습'], [3, '딥러닝']] }], freeCap: '바깥 원일수록 넓은 개념입니다. 안쪽 원에 든 예는 바깥 원에도 들어 있어요.',
  draw(s) { const ex = { 1: ['엘리베이터 운행 규칙', '사람이 규칙을 적음'], 2: ['스팸 메일 거르기', '데이터에서 규칙을 찾음'], 3: ['얼굴 인식, 챗봇', '여러 층의 인공 뉴런'] }[s.sel], hl = n => (s.sel === n || s.sel === 4 || s.sel === 0);
    return C(210, 190, 175 * s.a, 'var(--c)', { opacity: hl(1) ? .22 : .1 }) + C(210, 225, 128 * s.b, 'var(--c)', { opacity: hl(2) ? .4 : .15 }) + C(210, 262, 78 * s.c, 'var(--c)', { opacity: hl(3) ? 1 : .35 }) +
      T(210, 62, '인공지능', { z: 26, b: 800 }) + T(210, 146, '기계학습', { z: 24, b: 800, opacity: s.b }) + T(210, 270, '딥러닝', { z: 25, b: 800, f: 'var(--on)', opacity: s.c }) +
      (ex ? L(395, 190, 420, 190, 'var(--b)', 4) + R(420, 130, 172, 116, 'var(--soft)', { rx: 14 }) + T(506, 170, '예', { z: 18, f: 'var(--b)', b: 800 }) + T(506, 198, ex[0], { z: 17, b: 700 }) + T(506, 226, ex[1], { z: 14.5, f: 'var(--mut)' }) :
        G('', chip(495, 80, '정해진 규칙', { z: 17 }), s.a) + G('', chip(495, 170, '데이터로 학습', { z: 17, f: 'var(--b)', c: 'var(--on)' }), s.b) + G('', chip(495, 265, '층을 깊게', { z: 17, f: 'var(--c)', c: 'var(--on)' }), s.c)); } });

/* ----- 1-2 학습의 세 방식 ----- */
const SUP = [[70, 90, 0], [110, 150, 0], [150, 85, 0], [90, 210, 0], [170, 150, 0], [300, 220, 1], [340, 280, 1], [260, 290, 1], [360, 200, 1], [310, 150, 1]];
const UNS = [[90, 110], [125, 85], [150, 130], [105, 150], [330, 100], [365, 135], [310, 140], [350, 80], [210, 290], [245, 265], [190, 260], [235, 315]];
const RP = [[0, 3], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0], [4, 0]], RB = [[0, 3], [0, 2], [0, 1], [1, 1], [1, 0], [2, 0]];
scene('learn3', { alt: '지도학습, 비지도학습, 강화학습을 비교하는 그림', live: 1, st: { m: 1, q: 0 },
  steps: [{ c: '<b>지도학습</b>: 이름표(정답)가 붙은 데이터를 보여 줍니다. 파랑은 고양이, 주황은 강아지.', set: { m: 1, q: 0 }, d: 500 }, { c: '정답을 맞히도록 <b>경계선</b>을 움직입니다. 이제 이름표 없는 새 점(?)도 구별해요.', set: { q: 1 }, d: 2200 },
    { c: '<b>비지도학습</b>: 이번에는 정답이 없습니다.', set: { m: 2, q: 0 }, d: 500 }, { c: '가까운 것끼리 스스로 <b>묶음</b>을 만듭니다. 묶음의 이름은 사람이 붙여요.', set: { q: 1 }, d: 2200 },
    { c: '<b>강화학습</b>: 이리저리 움직여 보고, 벽에 막히면 벌점을 받습니다.', set: { m: 3, q: 0.45 }, d: 2600 }, { c: '별에 닿으면 상점! <b>보상</b>이 커지는 길을 익혀 갑니다.', set: { q: 1 }, d: 2600 }],
  ctl: [{ t: 'pick', k: 'm', o: [[1, '지도학습'], [2, '비지도학습'], [3, '강화학습']], f: (s, api) => { s.q = 0; api.tween({ q: 1 }, 2600); } }], hand: '방식을 골라 다시 보세요', freeCap: '정답을 주는지, 스스로 묶는지, 보상을 받는지로 구별합니다.',
  draw(s, k, p, now) { const side = (t, a, b) => T(505, 90, t, { z: 25, b: 800 }) + T(505, 128, a, { z: 17, f: 'var(--mut)' }) + chip(505, 170, b, { z: 17, f: 'var(--c)', c: 'var(--on)' }); let o = R(20, 30, 390, 320, 'var(--soft)', { rx: 16 });
    if (s.m === 1) { const x1 = lerp(60, 330, s.q), y1 = lerp(260, 40, s.q), x2 = lerp(380, 110, s.q), y2 = lerp(300, 340, s.q);
      o += L(x1, y1, x2, y2, 'var(--ink)', 5) + SUP.map(([x, y, c]) => C(x, y, 13, c ? 'var(--b)' : 'var(--c)')).join('');
      if (s.q > .85) o += C(235, 70, 17, 'var(--c)', { opacity: seg(s.q, .85, 1) }); o += C(235, 70, 17, s.q > .85 ? 'none' : 'var(--paper)', { stroke: 'var(--ink)', 'stroke-width': 2.5 }) + T(235, 77, '?', { z: 20, b: 800, f: s.q > .85 ? 'var(--on)' : 'var(--ink)' });
      o += side('지도학습', '정답이 있다', '분류, 예측'); }
    else if (s.m === 2) { const cs = ['var(--c)', 'var(--b)', '#7a7f8c'], cen = [[118, 119], [339, 114], [220, 283]], st0 = [[200, 180], [240, 190], [215, 220]];
      o += cen.map((c, i) => C(lerp(st0[i][0], c[0], s.q), lerp(st0[i][1], c[1], s.q), 68 * s.q, cs[i], { opacity: .2 })).join('') + UNS.map(([x, y], i) => C(x, y, 13, s.q > .5 ? cs[Math.floor(i / 4)] : 'var(--mut)')).join('') + side('비지도학습', '정답이 없다', '비슷한 것 묶기'); }
    else { const g = 62, ox = 60, oy = 65, walls = [[0, 0], [2, 2], [2, 3], [3, 2], [2, 0], [4, 2]], early = s.q < .5, path = early ? RB : RP, u = (early ? s.q / .5 : (s.q - .5) / .5) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(u)), f = u - i;
      const bump = early && u > path.length - 1.6, x = lerp(path[i][0], path[i + 1][0], Math.min(f, path[i + 1][0] === 2 && early ? .4 : 1)), y = lerp(path[i][1], path[i + 1][1], f);
      o += range(20).map(n => { const c = n % 5, r = Math.floor(n / 5), w = walls.some(z => z[0] === c && z[1] === r); return R(ox + c * g + 2, oy + r * g + 2, g - 4, g - 4, w ? 'var(--ink)' : 'var(--paper)', { rx: 6, opacity: w ? .75 : 1 }); }).join('');
      if (!early) o += P(RP.slice(0, i + 1).concat([[x, y]]).map(([a, b], n) => (n ? 'L' : 'M') + (ox + a * g + 31) + ' ' + (oy + b * g + 31)).join(''), 'none', 'var(--c)', 7, { opacity: .5 });
      const sx = ox + 4 * g + 31, sy = oy + 31; o += P(range(10).map(n => { const a = -Math.PI / 2 + n * Math.PI / 5, r = n % 2 ? 9 : 21; return (n ? 'L' : 'M') + r2(sx + r * Math.cos(a)) + ' ' + r2(sy + r * Math.sin(a)); }).join('') + 'Z', 'var(--b)');
      o += bot(ox + x * g + 31, oy + y * g + 32, .5, { happy: bump ? 0 : 1 }) + side('강화학습', '보상으로 배운다', '게임, 로봇') + T(505, 245, bump ? '벽! 보상 −1' : s.q > .98 ? '도착! 보상 +10' : '이동 중', { z: 20, b: 800, f: bump ? 'var(--b)' : 'var(--c)' }); }
    return o; } });

/* ----- 1-3 퍼셉트론 ----- */
const pz = s => s.w1 * s.x1 + s.w2 * s.x2;
scene('percep', { alt: '두 입력에 가중치를 곱해 더하고 기준값과 비교하는 인공 뉴런', live: 1, st: { x1: 3, x2: 1, w1: .2, w2: .2, th: 2, on: 0 },
  steps: [{ c: '떡볶이집에 갈까? 입력은 <b>맛</b> 3점, <b>가까움</b> 1점입니다.', set: { on: 0 }, d: 500 }, { c: '중요하게 여기는 것에 큰 <b>가중치</b>를 줍니다. 맛에 0.8! 선이 굵어졌죠?', set: { w1: .8 }, d: 1500 }, { c: '입력 × 가중치를 모두 더하면 <b>가중합</b> 0.8×3 + 0.2×1 = 2.6', set: { on: 1 }, d: 1600 }, { c: '가중합 2.6이 <b>기준값</b> 2 이상이므로 뉴런이 켜집니다. 출력은 1, “간다!”', set: { on: 2 }, d: 900 }, { c: '기준값을 3으로 높이면 2.6 &lt; 3. 뉴런이 꺼지고 출력은 0입니다.', set: { th: 3 }, d: 1500 }],
  ctl: [{ t: 'range', k: 'x1', l: '맛 x₁', min: 0, max: 5, step: 1 }, { t: 'range', k: 'x2', l: '가까움 x₂', min: 0, max: 5, step: 1 }, { t: 'range', k: 'w1', l: '가중치 w₁', min: -1, max: 1, step: .1 }, { t: 'range', k: 'w2', l: '가중치 w₂', min: -1, max: 1, step: .1 }, { t: 'range', k: 'th', l: '기준값 θ', min: 0, max: 5, step: .5 }].map(c => ({ ...c, f: s => { s.on = 2; } })), freeCap: '값을 바꾸며 뉴런이 켜지는 순간을 찾아보세요.',
  read: s => tex(`z=${tx(s.w1, 1)}\\times ${tx(s.x1, 1)}+${par(s.w2, 1)}\\times ${tx(s.x2, 1)}=${tx(pz(s))}\\;${pz(s) >= s.th - 1e-9 ? '\\ge' : '<'}\\;${tx(s.th, 1)}\\;\\Rightarrow\\; y=${pz(s) >= s.th - 1e-9 ? 1 : 0}`),
  draw(s, k, p, now) { const z = pz(s), on = z >= s.th - 1e-9 && s.on > 1.5, cw = w => (w < 0 ? 'var(--mut)' : 'var(--c)'), flow = (y, x, w) => range(3).map(i => { const q = (now * .5 + i / 3) % 1; return C(lerp(118, 268, q), lerp(y, 190, q), 3 + Math.abs(w * x) * 1.4, 'var(--b)', { opacity: x ? .9 : 0 }); }).join('');
    const bar = clamp(z, 0, 6) / 6 * 150, ty = 280 - s.th / 6 * 150;
    return L(112, 95, 270, 180, cw(s.w1), 2 + Math.abs(s.w1) * 13, { opacity: .55 }) + L(112, 285, 270, 200, cw(s.w2), 2 + Math.abs(s.w2) * 13, { opacity: .55 }) + flow(95, s.x1, s.w1) + flow(285, s.x2, s.w2) +
      C(80, 95, 38, 'var(--soft)', { stroke: 'var(--c)', 'stroke-width': 3 }) + T(80, 105, fx(s.x1, 1), { z: 28, b: 800 }) + T(80, 155, '맛', { z: 18 }) + C(80, 285, 38, 'var(--soft)', { stroke: 'var(--c)', 'stroke-width': 3 }) + T(80, 295, fx(s.x2, 1), { z: 28, b: 800 }) + T(80, 345, '가까움', { z: 18 }) +
      T(200, 105, '×' + fx(s.w1, 1), { z: 20, b: 700 }) + T(200, 292, '×' + fx(s.w2, 1), { z: 20, b: 700 }) + (on ? C(320, 190, 70 + 4 * Math.sin(now * 5), 'var(--b)', { opacity: .25 }) : '') + C(320, 190, 56, on ? 'var(--b)' : 'var(--ink)') + T(320, 180, s.on > .5 ? '합' : '?', { z: 17, f: 'var(--paper)' }) + T(320, 208, s.on > .5 ? fx(z) : '', { z: 26, b: 800, f: 'var(--paper)' }) +
      R(420, 130, 26, 150, 'var(--soft)', { rx: 6 }) + (s.on > .5 ? R(420, 280 - bar, 26, bar, on ? 'var(--b)' : 'var(--mut)', { rx: 6 }) : '') + L(410, ty, 456, ty, 'var(--ink)', 4) + T(432, 118, '기준 ' + fx(s.th, 1), { z: 16, b: 700 }) + T(433, 305, '가중합', { z: 16, f: 'var(--mut)' }) +
      arrow(460, 200, 492, 200, 'var(--mut)', 4) + (s.on > 1.5 ? R(500, 160, 88, 80, on ? 'var(--b)' : 'var(--soft)', { rx: 16 }) + T(544, 197, on ? '1' : '0', { z: 32, b: 800, f: on ? 'var(--on)' : 'var(--ink)' }) + T(544, 225, on ? '간다' : '안 간다', { z: 17, f: on ? 'var(--on)' : 'var(--ink)' }) : R(500, 160, 88, 80, 'none', { rx: 16, stroke: 'var(--line)', 'stroke-width': 3, 'stroke-dasharray': '6 8' })); } });

/* ----- 1-4 논리 게이트 ----- */
const GT = { AND: [0, 0, 0, 1], OR: [0, 1, 1, 1], NAND: [1, 1, 1, 0], XOR: [0, 1, 1, 0] }, PTS4 = [[0, 0], [1, 0], [0, 1], [1, 1]];
scene('gate', { alt: '네 점을 직선으로 나누는 논리 연산 그림', st: { g: 'AND', w1: 1, w2: 1, th: .5, two: 0 },
  steps: [{ c: '입력이 0 또는 1이면 경우는 네 가지뿐. 평면의 네 점으로 그릴 수 있어요.', set: { g: 'AND', th: .5 }, d: 600 }, { c: '<b>AND</b>: 둘 다 1일 때만 1. 기준값 1.5인 직선이 네 점을 정확히 나눕니다.', set: { th: 1.5 }, d: 1600 }, { c: '<b>OR</b>: 하나라도 1이면 1. 기준값을 0.5로 내리면 됩니다.', set: { g: 'OR', th: .5 }, d: 1600 }, { c: '<b>XOR</b>: 서로 다를 때만 1. 직선을 어떻게 움직여도 나눌 수 없어요!', set: { g: 'XOR', th: 1.5 }, d: 2200 }, { c: '직선 두 개를 쓰면 됩니다. 뉴런을 <b>층</b>으로 쌓아야 하는 이유예요.', set: { two: 1, th: .5 }, d: 1600 }],
  ctl: [{ t: 'pick', k: 'g', l: '연산', o: [['AND', 'AND'], ['OR', 'OR'], ['NAND', 'NAND'], ['XOR', 'XOR']], f: s => { s.two = 0; } }, ...[['w1', 'w₁'], ['w2', 'w₂']].map(([k, l]) => ({ t: 'range', k, l, min: -2, max: 2, step: .5, f: s => { s.two = 0; } })), { t: 'range', k: 'th', l: '기준값 θ', min: -2, max: 2, step: .5, f: s => { s.two = 0; } }], hand: '색칠된 쪽이 출력 1입니다. 네 점을 모두 맞혀 보세요', freeCap: 'NAND는 AND의 반대입니다. 가중치를 음수로 바꿔 보세요.',
  read: s => { if (s.two > .5) return '<b>두 직선 사이만 1</b>: XOR 성공'; const n = PTS4.filter(([a, b], i) => (s.w1 * a + s.w2 * b >= s.th - 1e-9 ? 1 : 0) === GT[s.g][i]).length; return `네 점 가운데 <b>${n}개</b>를 맞혔어요${n === 4 ? '. 성공!' : s.g === 'XOR' ? ' (직선 하나로는 최대 3개)' : ''}`; },
  draw(s) { const X = v => 100 + v * 190, Y = v => 290 - v * 190; let o = '';
    const f = (x, y) => (s.two > .5 ? x + y >= .5 && x + y < 1.5 : s.w1 * x + s.w2 * y >= s.th - 1e-9);
    const cut = (pg, a, b, c) => pg.flatMap((q, i) => { const r = pg[(i + 1) % pg.length], d = a * q[0] + b * q[1] - c, e = a * r[0] + b * r[1] - c, m = d / (d - e); return (d >= -1e-9 ? [q] : []).concat((d > 1e-9 && e < -1e-9) || (d < -1e-9 && e > 1e-9) ? [[q[0] + (r[0] - q[0]) * m, q[1] + (r[1] - q[1]) * m]] : []); });
    const x0 = -70 / 190, x1 = 260 / 190, y0 = -65 / 190, y1 = 265 / 190, sq = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], pg = s.two > .5 ? cut(cut(sq, 1, 1, .5), -1, -1, -1.5) : cut(sq, s.w1, s.w2, s.th);
    if (pg.length > 2) o += P(pg.map(([x, y], i) => (i ? 'L' : 'M') + r2(X(x)) + ' ' + r2(Y(y))).join('') + 'Z', 'var(--c)', 'none', 0, { opacity: .2 });
    o += R(30, 25, 330, 330, 'none', { stroke: 'var(--line)', 'stroke-width': 2 }) + L(30, 290, 360, 290, 'var(--mut)', 1.5) + L(100, 25, 100, 355, 'var(--mut)', 1.5) + T(345, 312, 'x₁', { z: 17, f: 'var(--mut)' }) + T(82, 45, 'x₂', { z: 17, f: 'var(--mut)' });
    o += PTS4.map(([a, b], i) => { const t = GT[s.g][i], ok = f(a, b) === !!t; return C(X(a), Y(b), 19, t ? 'var(--c)' : 'var(--paper)', { stroke: 'var(--c)', 'stroke-width': 4 }) + T(X(a), Y(b) + 7, t, { z: 20, b: 800, f: t ? 'var(--on)' : 'var(--ink)' }) + (ok ? '' : T(X(a) + 30, Y(b) - 14, '✕', { z: 24, b: 800, f: 'var(--b)' })); }).join('');
    o += T(480, 60, s.g, { z: 32, b: 800 }) + ['x₁', 'x₂', '출력'].map((h, i) => T(420 + i * 60, 100, h, { z: 18, f: 'var(--mut)' })).join('') + L(395, 112, 565, 112);
    return o + PTS4.map(([a, b], i) => T(420, 146 + i * 44, a, { z: 22 }) + T(480, 146 + i * 44, b, { z: 22 }) + C(540, 139 + i * 44, 16, GT[s.g][i] ? 'var(--c)' : 'var(--soft)') + T(540, 146 + i * 44, GT[s.g][i], { z: 20, b: 800, f: GT[s.g][i] ? 'var(--on)' : 'var(--ink)' })).join(''); } });

/* ----- 1-5 역사 ----- */
const HIST = [[1763, '베이즈 정리', '새 증거로 확률을 고친다', '확률'], [1847, '경사하강법', '코시가 내리막을 따라 최솟값을 찾는 방법을 냈다', '미분'], [1854, '불 대수', '참과 거짓을 1과 0으로 계산한다', '논리·집합'], [1943, '인공 뉴런', '매컬러와 피츠가 신경세포를 수식으로 나타냈다', '부등식'], [1950, '튜링 테스트', '“기계가 생각할 수 있는가?”를 물었다', '논리'], [1958, '퍼셉트론', '로젠블랫: 가중치를 스스로 고치는 뉴런', '일차식'], [1969, 'XOR의 한계', '민스키와 페퍼트: 직선 하나로는 나눌 수 없다', '도형의 방정식'], [1986, '역전파', '여러 층의 가중치를 한꺼번에 고친다', '합성함수의 미분'], [1997, '딥블루', '체스 세계 챔피언을 이겼다', '경우의 수'], [2012, '알렉스넷', '사진 분류 대회에서 딥러닝이 크게 앞섰다', '행렬'], [2016, '알파고', '바둑에서 이세돌 9단을 4승 1패로 이겼다', '확률·최적화'], [2017, '트랜스포머', '낱말 사이의 관련도를 내적으로 계산한다', '벡터의 내적'], [2022, '챗GPT', '다음 낱말의 확률로 대화한다', '조건부확률']];
scene('history', { alt: '인공지능과 수학의 역사를 따라가는 연표', st: { i: 0 }, hand: '연도를 옮겨 보세요', ctl: [{ t: 'range', k: 'i', l: '사건', min: 0, max: 12, step: 1, fmt: v => HIST[Math.round(v)][0] + '년' }],
  steps: [{ c: '인공지능보다 <b>수학</b>이 먼저 있었습니다. 확률, 미분, 논리는 인공지능보다 100년 넘게 앞섭니다.', set: { i: 0 }, d: 400 }, { c: '<b>0과 1의 논리</b>로 뉴런을 흉내 내기 시작합니다.', set: { i: 3 }, d: 2600 }, { c: '<b>퍼셉트론</b>이 큰 기대를 받았지만, XOR 문제로 한동안 연구가 식습니다.', set: { i: 6 }, d: 2600 }, { c: '<b>역전파</b>로 여러 층을 학습하게 되면서 다시 길이 열립니다.', set: { i: 7 }, d: 1600 }, { c: '데이터와 계산 능력이 커지며 <b>딥러닝</b>이 사진, 바둑, 글로 넓어집니다.', set: { i: 12 }, d: 4600 }], freeCap: '사건마다 어떤 수학이 쓰였는지 살펴보세요.',
  draw(s) { const n = clamp(Math.round(s.i), 0, 12), h = HIST[n], off = 300 - s.i * 110; let o = L(0, 285, 600, 285, 'var(--line)', 6);
    o += HIST.map((e, i) => { const x = off + i * 110, d = Math.abs(i - s.i); return x < -60 || x > 660 ? '' : C(x, 285, 9 + 11 * clamp(1 - d, 0, 1), i <= s.i + .01 ? 'var(--c)' : 'var(--line)') + T(x, 330, e[0], { z: 18 + 6 * clamp(1 - d, 0, 1), b: 700, f: d < .5 ? 'var(--ink)' : 'var(--mut)' }); }).join('');
    return R(50, 30, 500, 205, 'var(--soft)', { rx: 18 }) + P('M285 235L300 256L315 235Z', 'var(--soft)') + T(300, 92, h[1], { z: 36, b: 800 }) + T(300, 138, h[2], { z: 19 }) + chip(300, 192, '쓰인 수학: ' + h[3], { f: 'var(--c)', c: 'var(--on)', z: 19 }) + o; } });

/* ----- 1-6 빅데이터 ----- */
const RND = (() => { let a = 7; return range(1000).map(() => { a = (a * 16807) % 2147483647; return a / 2147483647; }); })();
const RUN = RND.reduce((o, v, i) => { o.push((o[i - 1] || 0) + (v < .3 ? 1 : 0)); return o; }, []);
scene('bigdata', { alt: '데이터의 양, 속도, 다양성과 데이터가 많아질수록 비율이 안정되는 그래프', live: 1, st: { m: 1, n: 5 },
  steps: [{ c: '<b>양(Volume)</b>: 한 사람이 평생 읽어도 못 읽을 만큼 많습니다.', set: { m: 1 }, d: 500 }, { c: '<b>속도(Velocity)</b>: 지금 이 순간에도 쉬지 않고 쌓입니다.', set: { m: 2 }, d: 500 }, { c: '<b>다양성(Variety)</b>: 표뿐 아니라 글, 사진, 소리, 위치까지 모양이 여러 가지예요.', set: { m: 3 }, d: 500 }, { c: '왜 많으면 좋을까요? 실제 비율이 30%인 일을 5번만 보면 어림이 빗나갑니다.', set: { m: 4, n: 5 }, d: 500 }, { c: '1000번까지 모으면 관찰한 비율이 실제 비율 <b>30%</b>에 가까워집니다.', set: { n: 1000 }, d: 5200 }],
  hand: '데이터 수를 바꿔 비율이 안정되는지 보세요', ctl: [{ t: 'range', k: 'n', l: '데이터 수', min: 5, max: 1000, step: 5, fmt: v => Math.round(v) + '개', f: s => { s.m = 4; } }, { t: 'pick', k: 'm', o: [[1, '양'], [2, '속도'], [3, '다양성'], [4, '비율 실험']] }],
  read: s => { const n = Math.round(s.n), c = RUN[n - 1]; return s.m === 4 ? tex(`\\text{관찰한 비율}=\\frac{${c}}{${n}}\\approx ${(c / n * 100).toFixed(1)}\\%`) : '세 가지 특성의 첫 글자를 모아 <b>3V</b>라고 불러요.'; },
  draw(s, k, p, now) { if (s.m === 1) return range(230).map(i => { const c = i % 23, r = Math.floor(i / 23), a = clamp(now * 1.2 - (r + c * .1) * .3, 0, 1); return R(28 + c * 24, 290 - r * 26, 19, 21, i % 7 ? 'var(--c)' : 'var(--b)', { rx: 3, opacity: r2(.25 + .75 * a) }); }).join('') + T(300, 352, '끝없이 쌓이는 기록', { z: 22, b: 700 });
    if (s.m === 2) return range(5).map(r => range(9).map(i => { const q = ((now * (.18 + r * .05) + i / 9 + r * .13) % 1); return R(q * 700 - 60, 50 + r * 52, 46, 28, (i + r) % 3 ? 'var(--c)' : 'var(--b)', { rx: 8, opacity: .85 }); }).join('') + L(0, 92 + r * 52, 600, 92 + r * 52, 'var(--line)', 2)).join('') + T(300, 352, '1초에도 계속 들어오는 데이터', { z: 22, b: 700 });
    if (s.m === 3) { const b = i => Math.sin(now * 2 + i) * 5; const card = (x, i, t, inn) => G(`translate(${x} ${r2(70 + b(i))})`, R(0, 0, 126, 170, 'var(--soft)', { rx: 14 }) + inn + T(63, 154, t, { z: 19, b: 700 }));
      return card(20, 0, '글', range(5).map(i => R(20, 24 + i * 20, [86, 70, 80, 60, 40][i], 9, 'var(--c)', { rx: 4 })).join('')) + card(165, 1, '사진', R(20, 22, 86, 90, 'var(--c)', { rx: 8 }) + C(84, 46, 10, '#ffd54a') + P('M20 112L52 66L74 92L88 78L106 112Z', 'var(--b)')) + card(310, 2, '소리', range(9).map(i => { const h = 20 + 34 * Math.abs(Math.sin(now * 3 + i)); return R(18 + i * 10.4, 68 - h / 2 * 1.4, 6, h * 1.4, 'var(--c)', { rx: 3 }); }).join('')) + card(455, 3, '위치', P('M20 100L50 70L80 90L106 40', 'none', 'var(--c)', 5) + C(106, 40, 9, 'var(--b)') + C(20, 100, 6, 'var(--ink)')) + T(300, 320, '모양이 달라도 모두 수로 바꾸면 계산할 수 있어요', { z: 20, b: 700 }); }
    const n = Math.max(5, Math.round(s.n)), X = i => 65 + (Math.log10(i) - Math.log10(5)) / (3 - Math.log10(5)) * 505, Y = v => 310 - v * 370; let d = ''; for (let i = 5; i <= n; i += Math.max(1, Math.floor(i / 40))) d += (d ? 'L' : 'M') + r2(X(i)) + ' ' + r2(Y(RUN[i - 1] / i)); d += 'L' + r2(X(n)) + ' ' + r2(Y(RUN[n - 1] / n));
    return axes(65, 310, 585, 40, '데이터 수', '관찰한 비율') + L(65, Y(.3), 575, Y(.3), 'var(--b)', 3, { 'stroke-dasharray': '4 9' }) + T(570, Y(.3) - 12, '실제 비율 30%', { z: 18, f: 'var(--b)', a: 'end', b: 700 }) + [5, 10, 100, 1000].map(v => T(X(v), 356, v, { z: 17, f: 'var(--mut)' })).join('') + P(d, 'none', 'var(--c)', 5) + C(X(n), Y(RUN[n - 1] / n), 10, 'var(--c)'); } });

/* ----- 1-7 데이터 편향 ----- */
scene('bias', { alt: '두 집단의 데이터 수와 정확도를 비교하는 막대', st: { na: 80, nb: 20, pa: 90, pb: 60 },
  steps: [{ c: 'A 집단 사진 80장, B 집단 사진 20장으로 얼굴 인식을 시험했습니다.', set: {}, d: 500 }, { c: '전체 정확도는 <b>84%</b>. 꽤 좋아 보이죠?', set: {}, d: 500 }, { c: '나누어 보면 A는 90%, B는 60%. 평균이 <b>차이를 숨겼습니다.</b>', set: {}, d: 500 }, { c: '두 집단의 데이터를 고르게 모아 B의 정확도가 88%로 올랐다면, 전체도 집단별도 고르게 좋아집니다.', set: { na: 50, nb: 50, pb: 88 }, d: 2200 }],
  ctl: [{ t: 'range', k: 'na', l: 'A 시험 자료 수', min: 10, max: 90, step: 5, fmt: v => Math.round(v) + '장', f: s => { s.nb = 100 - s.na; } }, { t: 'range', k: 'pa', l: 'A 정확도', min: 40, max: 100, step: 2, fmt: v => Math.round(v) + '%' }, { t: 'range', k: 'pb', l: 'B 정확도', min: 40, max: 100, step: 2, fmt: v => Math.round(v) + '%' }], freeCap: '전체 정확도는 자료 수가 많은 집단 쪽으로 끌려갑니다.',
  read: s => tex(`\\text{전체}=\\frac{${tx(s.na, 0)}\\times ${tx(s.pa / 100)}+${tx(s.nb, 0)}\\times ${tx(s.pb / 100)}}{100}=${tx((s.na * s.pa + s.nb * s.pb) / 100, 1)}\\%`),
  draw(s, k) { const na = Math.round(s.na), all = (s.na * s.pa + s.nb * s.pb) / 100, bar = (x, v, t, c, on) => G('', R(x, 60, 58, 220, 'var(--soft)', { rx: 8 }) + R(x, 280 - v * 2.2, 58, v * 2.2, c, { rx: 8 }) + T(x + 29, 280 - v * 2.2 - 10, Math.round(v) + '%', { z: 22, b: 800 }) + T(x + 29, 308, t, { z: 19, b: 700 }), on ? 1 : .12);
    return range(100).map(i => { const c = i % 10, r = Math.floor(i / 10), a = i < na, ok = a ? (i + .5) / s.na < s.pa / 100 : (i - na + .5) / s.nb < s.pb / 100; return G(`translate(${32 + c * 26} ${52 + r * 25})`, C(0, 0, 9.5, a ? 'var(--c)' : 'var(--b)', { opacity: ok ? 1 : .3 }) + (ok ? '' : T(0, 6, '✕', { z: 16, b: 800 }))); }).join('') + T(150, 330, '흐린 점 = 틀린 사진', { z: 18, f: 'var(--mut)' }) + L(310, 280, 590, 280, 'var(--line)', 2) + bar(325, all, '전체', 'var(--ink)', k >= 1) + bar(425, s.pa, 'A', 'var(--c)', k >= 2) + bar(515, s.pb, 'B', 'var(--b)', k >= 2); } });
