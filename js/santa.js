// 산타를 위아래로 움직여 장애물을 피하면서 굴뚝에 선물을 넣는다
const GROUND = () => H - 118, X = 74, K = .74, TOP = 128, LOW = () => GROUND() - 210;
const KIND = [[96, '#7d9b8a'], [112, '#c9805a'], [96, '#8c7fb0'], [104, '#b8894e']], FOES = ['storm', 'owl', 'balloon'];
let S = {}, y = 220, aim = 220, score = 0, sent = 0, hits = 0, bonus = 0, time = LIMIT, gifts = [], houses = [], foes = [], pops = [];
let cool = 0, hurt = 0, next = 2.5, finger = null;

function reset() {
  y = aim = 220; score = sent = hits = bonus = 0; combo.reset(10); time = LIMIT; gifts = []; houses = []; foes = []; pops = []; cool = hurt = 0; next = 2.5; finger = null;
  addHouse(330); addHouse(); addHouse(); hud();
}
function addHouse(x) {
  const last = houses[houses.length - 1], k = Math.floor(Math.random() * KIND.length);
  houses.push({ x: x ?? last.x + KIND[last.k][0] + 60 + Math.random() * 80, k });
}
function hud() { $('score').textContent = score; $('time').textContent = clock(time); }
const total = () => { score = Math.max(0, sent + bonus - hits); };
function pop(s, x, y, c = '#fff', z = 20) { pops.push({ s, x, y, c, z, t: 0 }); }
function drop() {
  if (!running || paused || cool > 0 || hurt > 0) return;
  cool = .45; gifts.push({ x: X + 14, y: y + 24, vy: 0, a: 0 });
}
function update(dt) {
  const run = (LIMIT - time) * 2; time -= dt; cool -= dt; hurt -= dt;
  y += (aim - y) * Math.min(1, dt * 13);
  const v = 105 + run * .75;
  houses.forEach(h => h.x -= v * dt);
  if (houses[0].x < -140) houses.shift();
  while (houses[houses.length - 1].x < 520) addHouse();

  if ((next -= dt) <= 0) {
    // 절반은 산타가 있는 높이로 보내서 가만히 있을 수 없게 한다
    const span = LOW() - TOP, at = Math.random() < .5 ? y : TOP + Math.random() * span;
    foes.push({ k: FOES[Math.floor(Math.random() * 3)], x: 420, y: Math.max(TOP, Math.min(LOW(), at)), s: Math.random() * 6, v: v + 50 + Math.random() * 40 });
    next = Math.max(.95, 2.1 - run * .01) + Math.random() * .5;
  }
  foes.forEach(f => { f.x -= f.v * dt; f.s += dt * 3; });
  foes = foes.filter(f => f.x > -70);
  if (hurt <= 0) {
    const f = foes.find(f => f.x > X - 58 && f.x < X + 128 && Math.abs(fy(f) - y) < 42);
    if (f) { hits++; hurt = 1.5; combo.cut(); total(); pop('쿵! -1', X + 60, y - 44, '#ffb3a8', 26); }
  }
  gifts = gifts.filter(g => {
    const py = g.y, mouth = GROUND() - 134;
    g.vy += 480 * dt; g.y += g.vy * dt; g.x += 45 * dt; g.a += 40 * dt;
    if (py < mouth && g.y >= mouth && houses.some(h => Math.abs(h.x + KIND[h.k][0] - 22 - g.x) < 24)) {
      const n = combo.add(), more = n >= 6 ? 2 : n >= 3 ? 1 : 0;
      sent++; bonus += more; total(); pop('+' + (1 + more), g.x, mouth - 14, '#ffd76a', 30); return false;
    }
    if (g.y > GROUND() - 4) { combo.cut(); pop('아깝다!', g.x, GROUND() - 16, '#fff', 18); return false; }
    return true;
  });
  pops = pops.filter(p => (p.t += dt) < .9);
  $('drop').classList.toggle('wait', cool > 0 || hurt > 0);
  hud();
  if (time <= 0 && !(time = combo.extra())) finish();
}
const fy = f => f.y + (f.k === 'owl' ? Math.sin(f.s) * 14 : 0);
function draw(t) {
  ctx.drawImage(S.bg.c, 0, 0, 360, 800);
  put(S.hills, 0, H - 800);
  houses.forEach(h => { put(S.tree, h.x - 26, GROUND() + 4, .75); put(S.h[h.k], h.x, GROUND() + 2); });
  gifts.forEach(g => put(S.gift, g.x, g.y, 1.1, g.a));
  foes.forEach(f => put(S[f.k], f.x, fy(f), .95, f.k === 'balloon' ? Math.sin(f.s) * 5 : 0));
  if (hurt <= 0 || Math.floor(t * 10) % 2) put(S.santa, X, y + Math.sin(t * 2.2) * 3, K, -4 + (aim - y) * .12);
  pops.forEach(p => { ctx.globalAlpha = 1 - p.t / .9; text(p.s, p.x, p.y - p.t * 34, p.z, p.c); ctx.globalAlpha = 1; });
}
function start() { reset(); running = true; paused = false; $('intro').hidden = $('over').hidden = true; $('drop').hidden = false; }
function finish() {
  running = false; $('drop').hidden = true;
  $('result').innerHTML = `<h2>배달 끝!</h2><div class="big">${score}점</div><div class="row"><span>배달한 선물</span><span>${sent}개</span></div>${combo.rows(bonus)}<div class="row"><span>부딪힌 횟수</span><span style="color:#c93a30">${hits}번${hits ? ' -' + hits : ''}</span></div><button class="btn" id="retry">다시 하기</button><a class="btn soft" href="./#games">메뉴로</a>`;
  $('over').hidden = false; $('retry').onclick = start;
}
const clampY = v => Math.max(TOP - 14, Math.min(LOW() + 14, v));
// 밀면 산타가 움직이고, 밀지 않고 떼면 선물이 떨어진다
canvas.addEventListener('pointerdown', e => { if (finger) return; canvas.setPointerCapture(e.pointerId); finger = { id: e.pointerId, y: point(e)[1], from: aim, moved: false }; });
canvas.addEventListener('pointermove', e => {
  if (!finger || finger.id !== e.pointerId || !running || paused) return;
  const d = point(e)[1] - finger.y;
  if (Math.abs(d) > 8) finger.moved = true;
  if (finger.moved) aim = clampY(finger.from + d * 1.25);
});
canvas.addEventListener('pointerup', e => { if (finger?.id !== e.pointerId) return; if (!finger.moved) drop(); finger = null; });
canvas.addEventListener('pointercancel', () => { finger = null; });
$('drop').addEventListener('pointerdown', e => { e.preventDefault(); drop(); });
addEventListener('keydown', e => {
  if (!running || paused) return;
  if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) drop(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); aim = clampY(aim - 38); }
  if (e.key === 'ArrowDown') { e.preventDefault(); aim = clampY(aim + 38); }
});
$('start').onclick = start;

(async () => {
  const A = Art;
  $('drop').innerHTML = A.svg(A.gift('#fff3cf', '#2f7d63'), -20, -30, 40, 46);
  S.bg = await sprite(A.night, 0, 0, 360, 800);
  S.hills = await sprite(A.hill(582, '#7f9fc8') + A.hill(637, '#b9cee5') + A.box(0, 680, 360, 120, 0, '#eef5fb'), 0, 0, 360, 800);
  S.h = await Promise.all(KIND.map(([w, c]) => sprite(A.house(w, c), -17, -140, w + 34, 145)));
  S.tree = await sprite(A.tree, -38, -74, 76, 92);
  S.gift = await sprite(A.gift(), -22, -32, 44, 48);
  S.santa = await sprite(A.sleigh + A.at(82, 2, .9, A.deer(0)) + A.at(128, -6, .9, A.deer(1)) + A.L('M34 0L76-4L122-10', '#ffd76a', 2), -62, -80, 244, 116);
  for (const k of FOES) S[k] = await sprite(A[k], -56, -54, 112, 110, 4);
  reset(); $('load').remove(); $('intro').hidden = false;
  loop(update, draw);
})();
