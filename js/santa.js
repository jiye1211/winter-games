const GIFTS = 20, GROUND = () => H - 70;
let S = {}, score = 0, left = GIFTS, gifts = [], houses = [], pops = [], time = 0, cool = 0, wait = 0;
const KIND = [[96, '#7d9b8a'], [112, '#c9805a'], [96, '#8c7fb0'], [104, '#b8894e']];

function reset() {
  score = 0; left = GIFTS; gifts = []; houses = []; pops = []; time = 0; wait = 0;
  addHouse(380); addHouse(); addHouse(); hud();
}
function addHouse(x) {
  const last = houses[houses.length - 1], k = Math.floor(Math.random() * KIND.length);
  houses.push({ x: x ?? last.x + KIND[last.k][0] + 60 + Math.random() * 90, k, done: false });
}
function hud() { $('score').textContent = score; $('left').textContent = left; }
function drop() {
  if (!running || paused || left < 1 || cool > 0) return;
  left--; cool = .25; gifts.push({ x: 100, y: 212, vy: 0, a: 0 }); hud();
}
function update(dt) {
  time += dt; cool -= dt;
  const v = Math.min(200, 105 + time * 1.6);
  houses.forEach(h => h.x -= v * dt);
  if (houses[0].x < -140) houses.shift();
  while (houses[houses.length - 1].x < 520) addHouse();
  gifts = gifts.filter(g => {
    const py = g.y;
    g.vy += 480 * dt; g.y += g.vy * dt; g.x += 45 * dt; g.a += 40 * dt;
    const mouth = GROUND() - 134;
    if (py < mouth && g.y >= mouth) {
      const h = houses.find(h => Math.abs(h.x + KIND[h.k][0] - 22 - g.x) < 23);
      if (h) { score++; hud(); pops.push({ x: g.x, y: mouth - 14, t: 0, s: '+1' }); return false; }
    }
    if (g.y > GROUND() - 4) { pops.push({ x: g.x, y: GROUND() - 16, t: 0, s: '아깝다!' }); return false; }
    return true;
  });
  pops = pops.filter(p => (p.t += dt) < .9);
  if (!left && !gifts.length && (wait += dt) > .8) finish();
}
function draw(t) {
  ctx.drawImage(S.bg.c, 0, 0, 360, 800);
  put(S.hills, 0, H - 800);
  houses.forEach(h => { put(S.tree, h.x - 26, GROUND() + 4, .75); put(S.h[h.k], h.x, GROUND() + 2); });
  gifts.forEach(g => put(S.gift, g.x, g.y, 1.15, g.a));
  put(S.santa, 84, 180 + Math.sin(t * 2.2) * 5, .95, -4);
  pops.forEach(p => { ctx.globalAlpha = 1 - p.t / .9; text(p.s, p.x, p.y - p.t * 34, p.s === '+1' ? 30 : 18, p.s === '+1' ? '#ffd76a' : '#fff'); ctx.globalAlpha = 1; });
}
function start() { reset(); running = true; paused = false; $('intro').hidden = $('over').hidden = true; }
function finish() {
  running = false;
  $('result').innerHTML = `<h2>선물을 다 썼어요!</h2><div class="big">${score}점</div><p>선물 ${GIFTS}개 중 ${score}개 성공</p><button class="btn" id="retry">다시 하기</button><a class="btn soft" href="./">메뉴로</a>`;
  $('over').hidden = false; $('retry').onclick = start;
}
canvas.addEventListener('pointerdown', drop);
addEventListener('keydown', e => { if (e.code === 'Space' && running) { e.preventDefault(); if (!e.repeat) drop(); } });
$('start').onclick = start;

(async () => {
  const A = Art;
  S.bg = await sprite(A.night, 0, 0, 360, 800);
  S.hills = await sprite(A.hill(630, '#7f9fc8') + A.hill(685, '#b9cee5') + A.box(0, 728, 360, 72, 0, '#eef5fb'), 0, 0, 360, 800);
  S.h = await Promise.all(KIND.map(([w, c]) => sprite(A.house(w, c), -17, -140, w + 34, 145)));
  S.tree = await sprite(A.tree, -38, -74, 76, 92);
  S.gift = await sprite(A.gift(), -22, -32, 44, 48);
  S.santa = await sprite(A.sleigh + A.at(82, 2, .9, A.deer(0)) + A.at(128, -6, .9, A.deer(1)) + A.L('M34 0L76-4L122-10', '#ffd76a', 2), -62, -80, 244, 116);
  reset(); $('load').remove(); $('intro').hidden = false;
  loop(update, draw);
})();
