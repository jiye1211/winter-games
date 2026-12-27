// 주문서를 보고 반죽 → 속 → 굽기 → 건네기를 되풀이한다
const PRICE = 1500, BAKE = 3.4, X3 = [66, 180, 294], TUBS = [[158, 0], [224, 0], [158, 1], [224, 1]], TRAY = [[284, 0], [328, 0], [284, 1], [328, 1]];
let S = {}, picks = ['bung', 'snowman', 'poop'], fills = ['팥', '슈크림', '고구마', '초코'];
let time = LIMIT, money = 0, bonus = 0, sold = 0, burnt = 0, irons = [], guests = [], tray = [], pops = [], fly = [], tapped = '', tapT = 0, seat = 0, tip = '';
const off = () => (H - 720) / 2;
const won = n => n.toLocaleString('ko-KR');
const rand = a => a[Math.floor(Math.random() * a.length)];
const green = () => 2.7 - (LIMIT - Math.min(LIMIT, time)) * .012; // 꺼내기 좋은 시간(초)

function order(i, first) {
  const two = !first && Math.random() < .3;
  const wait = two ? 32 : 22;
  return { who: seat++ % S.people.length, k: first ? picks[i] : rand(picks), f: rand(fills), n: two ? 2 : 1, wait, left: wait, in: 0, gone: 0 };
}
function reset() {
  time = LIMIT; money = bonus = sold = burnt = 0; tray = []; pops = []; fly = []; seat = Math.floor(Math.random() * 6);
  irons = picks.map(k => ({ k, st: 'empty', f: null, t: 0, at: 0 }));
  guests = X3.map((_, i) => order(i, true)); guests[1].in = -1.5; guests[2].in = -3.5;
  combo.reset(5); tip = '빈 틀을 눌러 반죽을 부어요'; hud();
}
function hud() { $('time').textContent = clock(time); $('money').textContent = won(money); }
function pop(s, x, y, c = '#fff', z = 20) { pops.push({ s, x, y, c, z, t: 0 }); }
function fail(s, x, y) { combo.cut(); pop(s, x, y, '#ffb3a8', 20); }

function pour(i) {
  const m = irons[i]; if (m.st !== 'empty') return;
  m.st = 'pour'; m.at = performance.now(); tip = '주문서를 보고 속을 넣어요';
}
// 반죽을 먼저 부은 틀부터 속이 들어간다
const waiting = () => irons.filter(m => m.st === 'pour').sort((a, b) => a.at - b.at)[0];
function stuff(f) {
  const m = waiting();
  if (!m) { tip = '먼저 빈 틀에 반죽을 부어요'; return; }
  m.f = f; m.st = 'bake'; m.t = 0; tip = '초록 구간에서 꺼내야 노릇노릇해요';
}
const look = m => m.t < BAKE ? 'raw' : m.t < BAKE + green() ? 'good' : 'burnt';
function take(i) {
  const m = irons[i], y = 366 + off();
  if (m.st === 'empty') return pour(i);
  if (m.st === 'pour') { tip = '아래에서 속을 골라 넣어요'; return; }
  const s = look(m);
  if (s === 'raw') return pop('아직이에요', X3[i], y, '#fff', 18);
  if (s === 'good') {
    if (tray.length >= 4) { tip = '진열대가 꽉 찼어요. 눌러서 비워요'; return; }
    tray.push({ k: m.k, f: m.f }); pop('노릇노릇!', X3[i], y, '#ffd76a'); tip = '주문이 맞으면 주문서를 눌러 건네요';
  }
  Object.assign(m, { st: 'empty', f: null, t: 0 });
}
const ready = g => g.in >= 1 && !g.gone && tray.filter(b => b.k === g.k && b.f === g.f).length >= g.n;
function serve(i) {
  const g = guests[i]; if (g.in < 1 || g.gone) return;
  if (!ready(g)) { tip = '진열대에 주문한 빵이 아직 없어요'; return; }
  for (let n = 0; n < g.n; n++) { tray.splice(tray.findIndex(b => b.k === g.k && b.f === g.f), 1); fly.push({ k: g.k, x: X3[i] + 60 - n * 14, y: 470, to: X3[i] - 8 + n * 18, t: -n * .08 }); }
  const c = combo.add(), more = (c >= 6 ? 1000 : c >= 3 ? 500 : 0) * g.n, pay = PRICE * g.n;
  sold += g.n; bonus += more; money += pay + more; g.gone = .01; g.happy = true;
  pop('+' + won(pay + more) + '원', X3[i], 160 + off(), '#ffd76a', 22); hud();
}
function update(dt) {
  time -= dt;
  irons.forEach((m, i) => {
    if (m.st !== 'bake') return;
    const was = look(m); m.t += dt;
    if (was === 'good' && look(m) === 'burnt') { burnt++; money = Math.max(0, money - 500); fail('탔어요! -500원', X3[i], 366 + off()); }
  });
  guests.forEach((g, i) => {
    if (g.gone) { if ((g.gone += dt) > 1.1) guests[i] = order(i); return; }
    if (g.in < 1) { g.in = Math.min(1, g.in + dt * 2.5); return; }
    if ((g.left -= dt) <= 0) { g.gone = .01; g.happy = false; fail('기다리다 떠났어요', X3[i], 160 + off()); }
  });
  pops = pops.filter(p => (p.t += dt) < 1); fly = fly.filter(f => (f.t += dt * 2.4) < 1); tapT -= dt;
  hud();
  if (time <= 0 && !(time = combo.extra())) finish();
}
function rr(x, y, w, h, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }
function dot(x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function left(t, x, y, size, c) { ctx.textAlign = 'left'; ctx.font = `${size}px Jua, sans-serif`; ctx.fillStyle = c; ctx.fillText(t, x, y); }

function draw(t) {
  ctx.fillStyle = '#1c2b52'; ctx.fillRect(0, 0, W, H);
  if (!S.iron) return;
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 26; i++) { ctx.globalAlpha = .6; ctx.beginPath(); ctx.arc((i * 73 + Math.sin(t + i) * 8) % 360, (i * 47 + t * (14 + i % 5 * 4)) % 260, 1 + i % 3 * .7, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  ctx.save(); ctx.translate(0, off());
  put(S.awning, 0, 62);
  for (let i = 0; i < 8; i++) dot(24 + i * 45, 116 + i % 2 * 5, 5, (Math.floor(t * 2) + i) % 3 ? '#ffe08a' : '#fff6d6');
  guests.forEach((g, i) => {
    const e = g.gone ? Math.max(0, 1 - g.gone * 1.4) : Math.max(0, g.in), y = 190 + (1 - e) * 80;
    put(S.people[g.who], X3[i], y + Math.sin(t * 3 + i * 2) * 1.5);
    const r = g.left / g.wait; ctx.strokeStyle = '#3b2a1f'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath();
    if (g.gone ? !g.happy : r < .3) { ctx.moveTo(X3[i] - 5, y + 13); ctx.quadraticCurveTo(X3[i], y + 7, X3[i] + 5, y + 13); }
    else { ctx.moveTo(X3[i] - 6, y + 9); ctx.quadraticCurveTo(X3[i], y + 16, X3[i] + 6, y + 9); }
    ctx.stroke();
  });
  ctx.fillStyle = '#8a5530'; ctx.fillRect(0, 240, W, 14); ctx.fillStyle = '#b9743f'; ctx.fillRect(0, 254, W, H);
  ctx.fillStyle = '#a26232'; for (let y = 272; y < H; y += 34) ctx.fillRect(0, y, W, 2);
  guests.forEach((g, i) => {
    if (g.in < 1 || g.gone) return;
    const x = X3[i], ok = ready(g), r = g.left / g.wait;
    rr(x - 55, 257, 110, 94, 10, ok ? '#3d8f73' : '#d9c3a0'); rr(x - 51, 261, 102, 86, 7, '#fffaf0');
    put(S.bun[g.k].good, x - 21, 293, .44); text('×' + g.n, x + 26, 299, 21, '#3b2a1f');
    if (ok) { rr(x - 44, 319, 88, 22, 11, '#3d8f73'); text('건네기!', x, 336, 16, '#fff'); }
    else { dot(x - 34, 327, 7, Art.FILL[g.f]); left(g.f, x - 22, 333, 16, '#3b2a1f'); rr(x - 44, 339, 88, 5, 2.5, '#eadbc4'); rr(x - 44, 339, Math.max(3, 88 * r), 5, 2.5, r < .3 ? '#d8443c' : '#5fae6e'); }
  });
  rr(6, 362, 348, 142, 18, '#6b7480');
  const next = waiting();
  irons.forEach((m, i) => {
    const x = X3[i], y = 424, s = m.st === 'bake' ? look(m) : '';
    if (m === next || s === 'good') rr(x - 56, y - 56, 112, 112, 19, s === 'good' ? '#5fd08a' : '#ffd76a');
    put(S.iron[m.k][m.st === 'pour' ? 1 : 0], x, y);
    if (s) put(S.bun[m.k][s], x, y, .78);
    if (m.st === 'empty') text('반죽 붓기', x, y + 46, 14, '#dfe6ee');
    if (s && s !== 'burnt') dot(x + 40, y - 40, 7, Art.FILL[m.f]);
    if (s === 'burnt') for (let j = 0; j < 3; j++) { ctx.globalAlpha = .5; dot(x - 16 + j * 16, y - 44 - (t * 30 + j * 9) % 26, 8, '#a5a9b1'); ctx.globalAlpha = 1; }
    if (s) {
      const all = BAKE + green() + 1.4, w = 88, a = BAKE / all * w, b = green() / all * w;
      rr(x - 46, 483, 92, 12, 6, '#2b1d14'); ctx.fillStyle = '#f2d99c'; ctx.fillRect(x - 44, 485, a, 8); ctx.fillStyle = '#5fd08a'; ctx.fillRect(x - 44 + a, 485, b, 8); ctx.fillStyle = '#e0503f'; ctx.fillRect(x - 44 + a + b, 485, w - a - b, 8);
      const p = x - 44 + Math.min(1, m.t / all) * w; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(p, 488); ctx.lineTo(p - 6, 477); ctx.lineTo(p + 6, 477); ctx.fill();
    }
  });
  if (tip) { ctx.font = '16px Jua, sans-serif'; const w = ctx.measureText(tip).width + 30; rr(180 - w / 2, 512, w, 32, 16, '#3b2a1f'); text(tip, 180, 534, 16, '#fff'); }
  put(S.kettle, 62, 612 + (tapped === 'kettle' && tapT > 0 ? 4 : 0), 1.02); text('반죽', 56, 633 + (tapped === 'kettle' && tapT > 0 ? 4 : 0), 16, '#3b2a1f');
  fills.forEach((f, i) => {
    const [x, row] = TUBS[i], y = 556 + row * 66 + (tapped === f && tapT > 0 ? 3 : 0);
    rr(x - 30, y, 60, 60, 13, next ? '#fff3cf' : '#8a5530');
    ctx.fillStyle = '#5f3a20'; ctx.beginPath(); ctx.ellipse(x, y + 22, 23, 14, 0, 0, 7); ctx.fill(); ctx.fillStyle = Art.FILL[f]; ctx.beginPath(); ctx.ellipse(x, y + 21, 20, 11, 0, 0, 7); ctx.fill();
    text(f, x, y + 53, 15, next ? '#3b2a1f' : '#fff');
  });
  rr(260, 556, 94, 126, 13, '#6b4a35'); text('진열대', 307, 677, 14, '#f3e2c8');
  TRAY.forEach(([x, row], i) => { const y = 582 + row * 50; rr(x - 20, y - 22, 40, 44, 8, '#8a6248'); const b = tray[i]; if (b) { put(S.bun[b.k].good, x, y, .31); dot(x + 13, y + 14, 6, '#fff'); dot(x + 13, y + 14, 4.5, Art.FILL[b.f]); } });
  fly.forEach(f => { const e = Math.max(0, f.t); put(S.bun[f.k].good, f.x + (f.to - f.x) * e, f.y + (215 - f.y) * e - Math.sin(e * 3.14) * 40, .5, e * 40 - 20); });
  ctx.restore();
  pops.forEach(p => { ctx.globalAlpha = Math.min(1, 2 - p.t * 2); const y = p.y - p.t * 26, x = Math.max(74, Math.min(286, p.x)); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = '#3b2a1f'; ctx.font = `${p.z}px Jua, sans-serif`; ctx.textAlign = 'center'; ctx.strokeText(p.s, x, y); text(p.s, x, y, p.z, p.c); ctx.globalAlpha = 1; });
}
canvas.addEventListener('pointerdown', e => {
  if (!running || paused) return;
  const [x, py] = point(e), y = py - off(), col = Math.min(2, Math.floor(x / 120));
  const hit = n => { tapped = n; tapT = .12; };
  if (y > 150 && y < 356) serve(col);
  else if (y >= 360 && y < 506) take(col);
  else if (y > 550 && y < 690) {
    if (x < 124) { hit('kettle'); const i = irons.findIndex(m => m.st === 'empty'); i < 0 ? tip = '빈 틀이 없어요' : pour(i); }
    else if (x < 257) { const f = fills[(y > 619 ? 2 : 0) + (x > 191 ? 1 : 0)]; hit(f); stuff(f); }
    else { const i = (y > 607 ? 2 : 0) + (x > 306 ? 1 : 0); if (tray[i]) { tray.splice(i, 1); tip = '빵을 버렸어요'; } }
  }
});

async function start() {
  const A = Art, iron = {}, bun = {};
  for (const k of picks) {
    iron[k] = await Promise.all([0, 1].map(p => sprite(A.iron(k, p), -54, -54, 108, 108)));
    bun[k] = Object.fromEntries(await Promise.all(['raw', 'good', 'burnt'].map(async b => [b, await sprite(A.bun(k, b), -66, -66, 132, 124)])));
  }
  S.iron = iron; S.bun = bun; reset();
  $('pick').hidden = $('over').hidden = true; document.querySelector('.hud').hidden = false; running = true; paused = false;
}
function finish() {
  running = false; hud();
  $('result').innerHTML = `<h2>오늘 장사 끝!</h2><div class="big" style="font-size:46px">${won(money)}원</div><div class="row"><span>판매한 붕어빵</span><span>${sold}개</span></div>${combo.rows(won(bonus) + '원')}<div class="row"><span>태운 붕어빵</span><span style="color:#c93a30">${burnt}개${burnt ? ' -' + won(burnt * 500) + '원' : ''}</span></div><button class="btn" id="retry">다시 장사하기</button><button class="btn soft" id="other">틀과 재료 바꾸기</button><a class="btn soft" href="./#games">메뉴로</a>`;
  $('over').hidden = false; $('retry').onclick = start; $('other').onclick = () => pick('molds');
}
const SHADE = Art.svg(Art.awning(), 0, 0, 360, 42, 'class="shade" aria-hidden="true"');
// 정해진 개수를 채운 뒤 새로 고르면 가장 먼저 고른 것이 빠진다
function toggle(list, v, max) { const i = list.indexOf(v); if (i >= 0) list.splice(i, 1); else { if (list.length >= max) list.shift(); list.push(v); } }
function pick(s) {
  running = false; $('over').hidden = true; document.querySelector('.hud').hidden = true;
  const box = $('pick'), one = s === 'molds', names = { ...Art.breads, ...(picks.includes('custom') || Art.names.custom ? { custom: '내 모양' } : {}) };
  box.innerHTML = SHADE + (one
    ? `<a class="back" href="./#games" aria-label="메뉴로">‹</a><h1 class="title">붕어빵 장사</h1><p>오늘 쓸 틀 3개를 골라 주세요</p><div class="molds">${Object.keys(names).map(k => `<button data-v="${k}">${Art.svg(Art.bun(k), -66, -66, 132, 124)}${names[k]}</button>`).join('')}${names.custom ? '' : '<button id="own" style="width:auto;margin:0;height:130px">+ 직접 그리기</button>'}</div>`
    : `<button class="back" id="back" aria-label="틀 고르기로">‹</button><h1 class="title">붕어빵 장사</h1><p>속 재료 4가지를 준비해 주세요</p><div class="dough">${Art.svg(Art.kettle, -42, -46, 98, 86)}<span>밀가루 반죽<small>모든 빵에 꼭 들어가요</small></span></div><div class="molds three">${Object.keys(Art.FILL).map(f => `<button data-v="${f}"><i style="background:${Art.FILL[f]}"></i>${f}</button>`).join('')}</div>`)
    + '<button class="btn" id="go"></button>';
  const list = one ? picks : fills, max = one ? 3 : 4;
  const show = () => {
    box.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', list.includes(b.dataset.v)));
    $('go').disabled = list.length < max; $('go').textContent = list.length < max ? `${max - list.length}개 더 골라 주세요` : one ? '재료 준비하기' : '1분 장사 시작';
  };
  box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { toggle(list, b.dataset.v, max); show(); });
  $('go').onclick = () => one ? pick('fills') : start();
  if ($('own')) $('own').onclick = () => drawMold('틀 만들기', '이 모양 쓰기', () => { toggle(picks, 'custom', 3); pick('molds'); });
  if ($('back')) $('back').onclick = () => pick('molds');
  show(); box.hidden = false;
}

(async () => {
  const A = Art, [kid, elder, teen] = A.PPL;
  const all = [kid, elder, teen, ['#d9a27c', '#b8542f', '#3d8f73', 'beanie'], ['#f6cfae', '#2f7470', '#8a5a3c', 'bun'], ['#c98d66', '#e0a13a', '#22242c', 'muff']];
  S.people = await Promise.all(all.map(o => sprite(A.person(o), -42, -52, 84, 116, 4)));
  S.awning = await sprite(A.awning(), 0, 0, 360, 44); S.kettle = await sprite(A.kettle.replace(/<text.*?<\/text>/, ''), -42, -46, 98, 86, 4);
  $('load').remove(); $('intro').remove(); pick('molds'); loop(update, draw);
})();
