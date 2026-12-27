// 썰매에 앉아 앞을 보는 시점. z는 앞쪽 거리(1 = 썰매 앞), 가까울수록 크게 그린다
const FAR = 30, SKY = 262, NEAR = () => H - 88, LANE = 150;
let S = {}, lane = 0, cam = 0, dist = 0, speed = 0, time = LIMIT, items = [], sides = [], gap = 0, road = 0, bend = 0, hits = 0, bonus = 0, bump = 0, from = null, flakes = [];

const kz = z => 1 / z;
const sx = (x, z) => 180 + (x - cam) * LANE * kz(z) + bend * (1 - kz(z)) ** 2 * 70;
const sy = z => SKY + (NEAR() - SKY) * kz(z);

function reset() {
  combo.reset(30); lane = cam = dist = bonus = hits = bump = road = 0; speed = 6; time = LIMIT; items = []; gap = 6; from = null;
  sides = Array.from({ length: 22 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (2.15 + (i * 7 % 5) * .28), z: 1 + i * FAR / 22, k: .8 + (i * 3 % 4) / 8 }));
  flakes = Array.from({ length: 46 }, () => ({ x: (Math.random() - .5) * 7, h: Math.random() * 2.4, z: 1 + Math.random() * 11 }));
  hud();
}
function hud() { $('dist').textContent = Math.floor(dist) + bonus; $('time').textContent = clock(time); }
function move(d) { if (running && !paused) lane = Math.max(-1, Math.min(1, lane + d)); }
function update(dt) {
  const run = (LIMIT - time) * 2; time -= dt; bump = Math.max(0, bump - dt);
  speed += (Math.min(17, 9 + run * .075) - speed) * Math.min(1, dt * .9);
  const dz = speed * dt;
  dist += dz * 1.6; road += dz; bend = Math.sin(road / 45) * 1.5 + Math.sin(road / 19) * .5;
  cam += (lane - cam) * Math.min(1, dt * 11);
  items.forEach(o => { o.was = o.z; o.z -= dz; });
  sides.forEach(o => { o.z -= dz; if (o.z < .6) o.z += FAR; });
  flakes.forEach(f => { f.z -= dz * .8; if (f.z < .7) { f.z += 11; f.x = (Math.random() - .5) * 7; } });
  const hit = items.find(o => !o.hit && o.was > 1.05 && o.z <= 1.05 && Math.abs(o.x - cam) < .55);
  if (hit) { hit.hit = true; hits++; combo.cut(); bump = .8; speed = 3; items = items.filter(o => o.hit || o.z > 1); }
  // 한 줄을 무사히 지나갈 때마다 콤보 1
  const row = items.filter(o => !o.hit && !o.done && o.z <= 1);
  if (row.length) { row.forEach(o => o.done = true); if (!hit && combo.add() % 10 === 0) { bonus += 50; combo.show(combo.n === combo.goal ? '보너스 타임 획득! +50m' : combo.n + ' 콤보! +50m'); } }
  items = items.filter(o => o.z > .55 && !(o.hit && bump < .55));
  if ((gap -= dz) <= 0) {
    // 한 줄에 최대 2개라서 언제나 지나갈 길이 있다
    const free = Math.floor(Math.random() * 3) - 1, two = Math.random() < Math.min(.7, .2 + run / 150);
    const lanes = [-1, 0, 1].filter(l => l !== free);
    if (!two) lanes.splice(Math.floor(Math.random() * 2), 1);
    lanes.forEach(l => items.push({ x: l, z: FAR, was: FAR, k: ['tree', 'man', 'rock'][Math.floor(Math.random() * 3)] }));
    gap = speed * (.95 - run * .0018) + Math.random() * 3;
  }
  hud();
  if (time <= 0 && !(time = combo.extra())) finish();
}
function strip(a, b, z1, z2, color) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(sx(a, z1), sy(z1)); ctx.lineTo(sx(b, z1), sy(z1)); ctx.lineTo(sx(b, z2), sy(z2)); ctx.lineTo(sx(a, z2), sy(z2)); ctx.fill();
}
function draw(t) {
  ctx.save();
  if (bump > .35) ctx.translate(Math.sin(bump * 70) * 7 * bump, Math.cos(bump * 55) * 5 * bump);
  ctx.drawImage(S.sky.c, -20 - bend * 6, 0, 400, 300);
  ctx.fillStyle = '#d3e4f1'; ctx.fillRect(-20, SKY, 400, H);
  // 길은 멀리서부터 조각조각 그려 굽은 길을 만든다
  const step = .8, off = road % (step * 2);
  for (let z = FAR + step * 2 - off; z > -step; z -= step) {
    const a = Math.min(FAR, z), b = Math.max(.6, z - step); if (a <= b) continue;
    const odd = Math.round((z + off) / step) % 2;
    strip(-1.62, 1.62, a, b, odd ? '#f8fbfe' : '#eef5fb');
    strip(-1.68, -1.58, a, b, odd ? '#d8443c' : '#fff'); strip(1.58, 1.68, a, b, odd ? '#d8443c' : '#fff');
    if (odd) { strip(-.52, -.48, a, b, '#b9d3e6'); strip(.48, .52, a, b, '#b9d3e6'); }
  }
  [...sides.map(o => ({ ...o, side: true })), ...items].sort((a, b) => b.z - a.z).forEach(o => {
    const k = kz(o.z), px = sx(o.x, o.z), py = sy(o.z);
    if (o.z < 1) ctx.globalAlpha = Math.max(0, (o.z - .55) / .45);
    ctx.globalAlpha *= Math.min(1, (FAR - o.z) / 3 + .1);
    if (!o.side) { ctx.fillStyle = '#b4cfe3'; ctx.beginPath(); ctx.ellipse(px, py, 58 * k, 13 * k, 0, 0, 7); ctx.fill(); }
    const s = o.side ? 'tree' : o.k, up = { tree: 13, man: 23, rock: 16 }[s] * 2.5;
    put(S[s], px, py - up * k, (o.side ? 3.6 * o.k : 2.5) * k, o.hit ? (1 - bump) * 120 : 0);
    ctx.globalAlpha = 1;
  });
  ctx.fillStyle = '#fff';
  flakes.forEach(f => { const k = kz(f.z); ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(sx(f.x + cam * .5, f.z), sy(f.z) - f.h * 230 * k, Math.min(5, 3.4 * k + .5), 0, 7); ctx.fill(); });
  ctx.globalAlpha = 1;
  const lean = (lane - cam) * 13, bob = Math.sin(t * 16) * Math.min(2, speed / 8), by = H - 64 + bob;
  ctx.save(); ctx.translate(180, by); ctx.rotate(lean * Math.PI / 180);
  put(S.front, 0, 0);
  ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-62, -18); ctx.quadraticCurveTo(-96, -6, -104, 34); ctx.moveTo(62, -18); ctx.quadraticCurveTo(96, -6, 104, 34); ctx.stroke();
  put(S.handL, -108, 30, .9, 14); put(S.fingL, -108, 30, .9, 14); put(S.handR, 108, 30, .9, -14); put(S.fingR, 108, 30, .9, -14);
  ctx.restore();
  if (bump > .1) { ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.font = '46px Jua, sans-serif'; ctx.textAlign = 'center'; ctx.strokeText('쿵!', 180, 400); text('쿵!', 180, 400, 46, '#c93a30'); }
  ctx.restore();
}
function start() { reset(); running = true; paused = false; $('intro').hidden = $('over').hidden = true; }
function finish() {
  running = false;
  $('result').innerHTML = `<h2>레이싱 끝!</h2><div class="big">${Math.floor(dist) + bonus} m</div><div class="row"><span>달린 거리</span><span>${Math.floor(dist)} m</span></div>${combo.rows(bonus + ' m')}<div class="row"><span>부딪힌 횟수</span><span>${hits}번</span></div><button class="btn" id="retry">다시 하기</button><a class="btn soft" href="./#games">메뉴로</a>`;
  $('over').hidden = false; $('retry').onclick = start;
}
// 밀면 바로 옮기고, 밀지 않고 떼면 탭한 쪽으로 옮긴다
canvas.addEventListener('pointerdown', e => { from = point(e)[0]; });
canvas.addEventListener('pointermove', e => {
  if (from === null) return;
  const d = point(e)[0] - from;
  if (Math.abs(d) > 26) { move(Math.sign(d)); from = null; }
});
canvas.addEventListener('pointerup', e => { if (from !== null) move(point(e)[0] < 180 ? -1 : 1); from = null; });
canvas.addEventListener('pointercancel', () => { from = null; });
addEventListener('keydown', e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); });
$('start').onclick = start;

(async () => {
  const A = Art, rock = A.P('M-38 16Q-40 -8 -20 -20Q-2 -34 18 -22Q40 -10 38 16z', '#8495ad') + A.P('M-10 -4L6 -14L22 -2L14 16H-6z', '#9badc4') + A.P('M-34 -4Q-22 -32 0 -30Q24 -32 34 -6Q22 -14 12 -8Q0 -16 -10 -8Q-22 -12 -34 -4z', '#fff');
  S.sky = await sprite('<defs><linearGradient id="d" x2="0" y2="1"><stop stop-color="#7fb2e0"/><stop offset="1" stop-color="#dcedf8"/></linearGradient></defs>' + A.box(0, 0, 400, 300, 0, 'url(#d)') + A.C(312, 92, 24, '#fff3cf') + A.P('M-10 270L60 150L110 215L180 120L260 225L318 160L410 270V300H-10z', '#a8c6df') + A.P('M60 150L82 179L68 186L56 174L44 178zM180 120L206 154L190 160L178 146L160 156L156 152zM318 160L336 180L320 186L302 178z', '#fff') + A.P('M-10 270Q80 226 190 256T410 244V300H-10z', '#c8dfef'), 0, 0, 400, 300);
  S.tree = await sprite(A.tree, -38, -74, 76, 92, 6);
  S.man = await sprite(A.snowman, -44, -70, 88, 98, 6);
  S.rock = await sprite(rock, -42, -36, 84, 56, 6);
  S.front = await sprite(A.sledFront, -122, -68, 244, 190);
  S.handL = await sprite(A.hand(0), -75, -50, 150, 312); S.handR = await sprite(A.hand(1), -75, -50, 150, 312);
  S.fingL = await sprite(A.fing(0), -60, -60, 120, 125); S.fingR = await sprite(A.fing(1), -60, -60, 120, 125);
  reset(); $('load').remove(); $('intro').hidden = false;
  loop(update, draw);
})();
