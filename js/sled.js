const LANES = [87, 180, 273], SLED = () => H - 170;
let S = {}, lane = 1, x = 180, dist = 0, speed = 0, items = [], sides = [], gap = 0, scroll = 0, crash = 0, from = null;

function reset() {
  lane = 1; x = 180; dist = 0; speed = 230; items = []; gap = 260; scroll = 0; crash = 0;
  sides = Array.from({ length: 8 }, (_, i) => ({ x: i % 2 ? 344 : 16, y: i * 112 - 40, k: .65 + (i * 7 % 4) / 14 }));
  $('dist').textContent = 0;
}
function move(d) { if (running && !paused && !crash) lane = Math.max(0, Math.min(2, lane + d)); }
function update(dt) {
  if (crash) { if ((crash += dt) > .9) finish(); return; }
  speed = Math.min(560, 230 + dist * .45);
  const dy = speed * dt;
  dist += dy / 32; scroll += dy; $('dist').textContent = Math.floor(dist);
  x += (LANES[lane] - x) * Math.min(1, dt * 14);
  items.forEach(o => o.y += dy); items = items.filter(o => o.y < H + 90);
  sides.forEach(o => { o.y += dy; if (o.y > H + 80) o.y -= 896; });
  if ((gap -= dy) <= 0) {
    // 한 줄에 최대 2개라서 언제나 지나갈 길이 있다
    const free = Math.floor(Math.random() * 3), two = Math.random() < Math.min(.65, .15 + dist / 500);
    const lanes = [0, 1, 2].filter(l => l !== free);
    if (!two) lanes.splice(Math.floor(Math.random() * 2), 1);
    lanes.forEach(l => items.push({ x: LANES[l], y: -60, tree: Math.random() < .5 }));
    gap = 210 + speed * .28 + Math.random() * 90;
  }
  if (items.some(o => Math.abs(o.x - x) < 42 && Math.abs(o.y - SLED()) < 44)) crash = .001;
}
function draw() {
  ctx.fillStyle = '#d2e4f0'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f6fafd'; ctx.fillRect(40, 0, 280, H);
  ctx.fillStyle = '#b3cde0'; ctx.fillRect(38, 0, 5, H); ctx.fillRect(317, 0, 5, H);
  ctx.fillStyle = '#c5dbea';
  for (let y = scroll % 62 - 62; y < H; y += 62) { ctx.fillRect(131, y, 5, 32); ctx.fillRect(224, y, 5, 32); }
  ctx.fillStyle = '#bdd4e5'; ctx.fillRect(x - 15, SLED() + 40, 4, H); ctx.fillRect(x + 11, SLED() + 40, 4, H);
  sides.forEach(o => put(S.tree, o.x, o.y, o.k));
  const all = [...items].sort((a, b) => a.y - b.y);
  all.filter(o => o.y <= SLED()).forEach(item);
  put(S.rider, x + (crash ? Math.sin(crash * 60) * 5 * (1 - crash) : 0), SLED(), 1.4, crash ? crash * 50 : (LANES[lane] - x) * .25);
  all.filter(o => o.y > SLED()).forEach(item);
  if (crash) text('쿵!', x, SLED() - 60, 40, '#c93a30');
}
function item(o) {
  ctx.fillStyle = '#c5dbea'; ctx.beginPath(); ctx.ellipse(o.x, o.y + 26, 34, 9, 0, 0, 7); ctx.fill();
  o.tree ? put(S.tree, o.x, o.y + 14, 1.05) : put(S.man, o.x, o.y + 4, 1);
}
function start() { reset(); running = true; paused = false; $('intro').hidden = $('over').hidden = true; }
function finish() {
  running = false; crash = 0;
  $('result').innerHTML = `<h2>부딪혔어요!</h2><div class="big">${Math.floor(dist)} m</div><p>멀리 달렸어요. 한 번 더 해볼까요?</p><button class="btn" id="retry">다시 하기</button><a class="btn soft" href="./">메뉴로</a>`;
  $('over').hidden = false; $('retry').onclick = start;
}
// 밀면 바로 옮기고, 밀지 않고 떼면 탭한 쪽으로 옮긴다
canvas.addEventListener('pointerdown', e => { from = point(e)[0]; });
canvas.addEventListener('pointermove', e => {
  if (from === null) return;
  const d = point(e)[0] - from;
  if (Math.abs(d) > 26) { move(Math.sign(d)); from = null; }
});
canvas.addEventListener('pointerup', e => { if (from !== null) move(point(e)[0] < x ? -1 : 1); from = null; });
canvas.addEventListener('pointercancel', () => { from = null; });
addEventListener('keydown', e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); });
$('start').onclick = start;

(async () => {
  S.tree = await sprite(Art.tree, -38, -74, 76, 92);
  S.man = await sprite(Art.snowman, -44, -70, 88, 98);
  S.rider = await sprite(Art.rider, -26, -32, 52, 76);
  reset(); $('load').remove(); $('intro').hidden = false;
  loop(update, draw);
})();
