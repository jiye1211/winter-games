// 눈 담기(scoop) → 누르기 3번(press) → 열어보기(open)를 2분 동안 되풀이한다
const PRESSES = 3;
const POSE = {
  scoop: { lh: [70, 588], rh: [290, 588], pv: [180, 412], lm: [98, 262], rm: [264, 262], s: 1.32, a: 9 },
  press: { lh: [128, 590], rh: [232, 590], pv: [180, 424], lm: [180, 268], rm: [180, 268], s: 1.75, a: 0 },
  open: { lh: [54, 612], rh: [306, 612], pv: [180, 498], lm: [62, 404], rm: [298, 404], s: .86, a: 9 }
};
let S = {}, kind = 'duck', phase = 'pick', pose, time = LIMIT, fill = 0, comp = 0, cracks = 0, bonus = 0;
let presses = 0, weak = 0, force = 0, holding = false, lock = 0, zone = [.55, .75], bits = [], dip = 0, note = null, line = [], busy = 0;
const copy = p => JSON.parse(JSON.stringify(p));
const hint = t => { $('hint').hidden = !t; $('hint').textContent = t || ''; };
function hud() {
  $('time').textContent = clock(time);
  $('comp').textContent = Math.round(comp) + '%'; $('cbar').style.width = comp + '%';
}
function say(t, c = '#22405f') { note = { t, c, a: 0 }; }

async function load(k) {
  const job = ++busy, A = Art, [c] = [A.COL[k]];
  const outer = await sprite(A.outer(k), -72, -72, 144, 144, 5);
  const inner = await Promise.all([0, .2, .4, .6, .8, 1].map(f => sprite(A.inner(k, f), -72, -72, 144, 144, 4)));
  if (job === busy) Object.assign(S, { outer, inner, col: c });
}
async function shape() { const n = cracks, v = comp; S.snow = null; S.snow = await sprite(Art.snow(kind, n, v), -74, -72, 148, 144, 5); }

function toScoop(amount) {
  phase = 'scoop'; fill = amount; hint('눈밭을 톡톡 눌러 눈을 담아요');
  $('act').textContent = '집게 닫기'; $('act').hidden = false; $('act').disabled = fill < .3; $('again').hidden = true;
}
function toPress() {
  phase = 'press'; presses = weak = 0; force = 0; holding = false; lock = .45; $('act').hidden = true; newZone();
  hint('꾹 누르다가 초록 구간에서 떼요');
}
function newZone() { const w = .24 - comp * .0011, a = .42 + Math.random() * (.44 - w); zone = [a, a + w]; }
function toOpen() {
  if (fill < .6 || weak >= 2) cracks = Math.min(5, cracks + 1);
  phase = 'open'; shape(); $('again').hidden = false; $('act').hidden = false; $('act').disabled = false; $('act').textContent = '완성하기';
  hint(cracks ? `앗, 부서진 곳이 ${cracks}곳 있어요` : comp >= 100 ? '완벽해요!' : comp > 90 ? '거의 완벽해요!' : '좋아요, 더 다듬어 볼까요?');
}
function release() {
  if (!holding) return;
  holding = false; lock = .55; presses++;
  if (force < zone[0]) { weak++; combo.cut(); comp += (100 - comp) * .1 * fill; say('조금 약해요', '#3f6f9b'); }
  else if (force <= zone[1]) {
    const mid = (zone[0] + zone[1]) / 2, near = 1 - Math.abs(force - mid) / (zone[1] - zone[0]);
    comp += (100 - comp) * .32 * near * fill; cracks = Math.max(0, cracks - 1); if (combo.add() >= 3) bonus = Math.min(200, bonus + 20); say(near > .8 ? '완벽해요!' : '좋아요!', '#2f7d63');
  } else { combo.cut(); comp = Math.max(0, comp - 6); cracks = Math.min(5, cracks + 1); say('너무 세요!', '#c93a30'); }
  if (comp > 99.4) comp = 100;
  burst(180, 330 + H - 720, 10); newZone(); hud();
}
function burst(x, y, n) { for (let i = 0; i < n; i++) bits.push({ x: x + (Math.random() - .5) * 170, y, vx: (Math.random() - .5) * 160, vy: -60 - Math.random() * 130, r: 2 + Math.random() * 4, t: 0 }); }

function update(dt) {
  time -= dt; hud();
  if (time <= 0 && !(time = combo.extra())) return finish(true);
  lock -= dt;
  if (phase === 'press') {
    if (holding) { force += dt * (.62 + comp * .004); if (force >= 1) { force = 1; release(); } }
    else if (lock <= 0) { force = 0; if (presses >= PRESSES) toOpen(); }
  }
}
function motion(dt) {
  const to = POSE[phase]; if (!to) return;
  const k = Math.min(1, dt * 12);
  for (const n in to) Array.isArray(to[n]) ? to[n].forEach((v, i) => pose[n][i] += (v - pose[n][i]) * k) : pose[n] += (to[n] - pose[n]) * k;
  dip = Math.max(0, dip - dt * 6);
  bits = bits.filter(b => { b.t += dt; b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; return b.t < .8; });
  if (note && (note.a += dt) > .9) note = null;
}
function arm(h, m, pv) {
  ctx.lineCap = ctx.lineJoin = 'round';
  const p = new Path2D();
  p.moveTo(h[0], h[1] + 44); p.lineTo(h[0] + (pv[0] - h[0]) * .25, h[1] - 40);
  p.quadraticCurveTo((h[0] + pv[0]) / 2, (h[1] + pv[1]) / 2 - 10, pv[0], pv[1]);
  p.quadraticCurveTo(pv[0] + (m[0] - pv[0]) * .75, (pv[1] + m[1]) / 2 + 16, m[0], m[1] + 20);
  [[2, 25], [1, 19], [0, 5]].forEach(([c, w]) => { ctx.strokeStyle = S.col[c]; ctx.lineWidth = w; ctx.stroke(p); });
}
function tongs() {
  const { lh, rh, pv, lm, rm, s, a } = pose, squeeze = phase === 'press' ? force * 10 : 0;
  const L = [lh[0] + squeeze, lh[1]], R = [rh[0] - squeeze, rh[1]];
  const ang = h => Math.atan2(pv[0] - h[0], h[1] - pv[1]) * 34.4;
  put(S.handL, ...L, 1, ang(L)); put(S.handR, ...R, 1, ang(R));
  arm(R, lm, pv); arm(L, rm, pv);
  ctx.fillStyle = S.col[2]; ctx.beginPath(); ctx.arc(...pv, 15, 0, 7); ctx.fill();
  ctx.fillStyle = S.col[0]; ctx.beginPath(); ctx.arc(...pv, 9, 0, 7); ctx.fill();
  const shut = 1 - squeeze * .003;
  put(S.inner[phase === 'open' ? 0 : Math.round(fill * 5)], lm[0] + (a < 2 ? 5 : 0), lm[1] + (a < 2 ? 5 : 0), s * (a < 2 ? 1.04 : 1) * shut, -a);
  put(S.outer, rm[0], rm[1], s * shut, a);
  put(S.fingL, ...L, 1, ang(L)); put(S.fingR, ...R, 1, ang(R));
}
function meter() {
  const x = 318, y = 190, h = 220; ctx.fillStyle = '#17304f'; ctx.beginPath(); ctx.roundRect(x, y, 26, h, 13); ctx.fill();
  const seg = (a, b, c) => { ctx.fillStyle = c; ctx.fillRect(x + 6, y + 8 + (1 - b) * (h - 16), 14, (b - a) * (h - 16)); };
  seg(0, zone[0], '#8fb1cc'); seg(zone[0], zone[1], '#5fc08a'); seg(zone[1], 1, '#e8776d');
  const p = y + 8 + (1 - force) * (h - 16);
  ctx.fillStyle = '#17304f'; ctx.beginPath(); ctx.moveTo(x - 1, p); ctx.lineTo(x - 17, p - 10); ctx.lineTo(x - 17, p + 10); ctx.fill();
  text('누르는 힘', 312, 180, 15, '#22405f');
  for (let i = 0; i < PRESSES; i++) { ctx.fillStyle = i < presses ? '#2f7d63' : '#b5cde0'; ctx.beginPath(); ctx.arc(311 + i * 16, y + h + 18, 5.5, 0, 7); ctx.fill(); }
}
let prev = 0;
function draw(t) {
  const dt = Math.min(.04, t - prev); prev = t;
  if (phase === 'draw') return drawing();
  if (!paused) motion(dt);
  ctx.drawImage(S.bg.c, 0, 0, 360, 800);
  if (phase === 'pick' || !S.outer) return;
  const up = H - 720;
  ctx.save(); ctx.translate(0, up + Math.sin(dip * Math.PI) * 14);
  if (phase === 'scoop') put(S.pile, 180, 262);
  if ((phase === 'open' || phase === 'end') && S.snow) put(S.snow, 180, 258, 1.7);
  tongs(); if (phase === 'press') meter();
  if (phase === 'scoop') { ctx.fillStyle = '#17304f'; ctx.beginPath(); ctx.roundRect(110, 146, 140, 14, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(113, 149, Math.max(8, 134 * fill), 8, 4); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = '#fff'; bits.forEach(b => { ctx.globalAlpha = 1 - b.t / .8; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
  if (note) { ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.font = '32px Jua, sans-serif'; ctx.textAlign = 'center'; ctx.strokeText(note.t, 160, 196 + up / 2 - note.a * 10); text(note.t, 160, 196 + up / 2 - note.a * 10, 32, note.c); }
}

/* 내가 직접 그리기 */
function drawing() {
  ctx.fillStyle = '#dcebf6'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f9fcff'; ctx.strokeStyle = '#9dbfd8'; ctx.lineWidth = 2.5; ctx.setLineDash([7, 8]);
  ctx.beginPath(); ctx.roundRect(24, 110, 312, 400, 24); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
  if (line.length < 2) return;
  ctx.beginPath(); line.forEach(p => ctx.lineTo(...p)); if (!holding) ctx.closePath();
  ctx.fillStyle = '#e0a13a33'; ctx.fill(); ctx.strokeStyle = '#b57a1c'; ctx.lineWidth = 6; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke();
}
function big() { const xs = line.map(p => p[0]), ys = line.map(p => p[1]); return line.length > 7 && Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) > 40; }

canvas.addEventListener('pointerdown', e => {
  if (phase === 'draw') { canvas.setPointerCapture(e.pointerId); holding = true; line = [point(e)]; $('usedraw').disabled = true; return; }
  if (!running || paused) return;
  if (phase === 'scoop' && fill < 1) {
    fill = Math.min(1, fill + .13); dip = 1; burst(98, 300 + H - 720, 5); $('act').disabled = fill < .3;
    if (fill >= 1) setTimeout(() => { if (phase === 'scoop' && running) toPress(); }, 350);
  } else if (phase === 'press' && lock <= 0 && presses < PRESSES) { canvas.setPointerCapture(e.pointerId); holding = true; force = 0; }
});
canvas.addEventListener('pointermove', e => {
  if (phase !== 'draw' || !holding) return;
  const p = point(e), q = line[line.length - 1], c = [Math.max(28, Math.min(332, p[0])), Math.max(114, Math.min(506, p[1]))];
  if (Math.hypot(c[0] - q[0], c[1] - q[1]) > 5) line.push(c);
});
const up = () => {
  if (phase === 'draw') { holding = false; $('usedraw').disabled = !big(); $('drawer').querySelector('p').textContent = big() ? '멋져요! 이 모양으로 시작할까요?' : '조금 더 크게 그려 보세요'; }
  else if (!paused) release();
};
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('contextmenu', e => e.preventDefault());

$('act').onclick = () => { if (phase === 'scoop') toPress(); else if (phase === 'open') finish(false); };
$('again').onclick = () => toScoop(.45);

async function start() {
  await load(kind);
  time = LIMIT; comp = cracks = bonus = 0; combo.reset(10); bits = []; note = null; S.snow = null; pose = copy(POSE.scoop); holding = false;
  $('pick').hidden = $('drawer').hidden = $('over').hidden = true; document.querySelector('.hud').hidden = false;
  toScoop(0); hud(); running = true; paused = false;
}
function finish(late) {
  running = false; phase = 'end'; holding = false; hint(''); $('act').hidden = $('again').hidden = true; hud();
  const c = Math.round(comp), score = Math.max(0, c * 10 + bonus - cracks * 50), n = Art.names[kind];
  $('result').innerHTML = `<h2>${late ? '시간이 다 됐어요!' : kind === 'custom' ? '내 모양 완성!' : '눈' + (kind === 'snowman' ? '사람' : ' ' + n) + ' 완성!'}</h2>${c ? Art.svg(Art.snow(kind, cracks, comp), -90, -72, 180, 140) : ''}<div class="big">${score}점</div><div class="row"><span>완성도 ${c}%</span><span>+${c * 10}</span></div>${combo.rows(bonus)}<div class="row"><span>부서진 곳 ${cracks}곳</span><span style="color:#c93a30">${cracks ? -cracks * 50 : 0}</span></div><button class="btn" id="retry">다시 만들기</button><button class="btn soft" id="other">다른 모양 고르기</button><a class="btn soft" href="./#games">메뉴로</a>`;
  $('over').hidden = false; $('retry').onclick = start; $('other').onclick = pick;
}
function pick() {
  phase = 'pick'; running = false; hint(''); $('over').hidden = $('drawer').hidden = true; $('act').hidden = $('again').hidden = true; document.querySelector('.hud').hidden = true;
  const keys = ['duck', 'snowman', 'santa', 'poop', 'cat', 'dog'];
  if (!keys.includes(kind)) kind = 'duck';
  $('pick').innerHTML = `<a class="back" href="./#games" aria-label="메뉴로">‹</a><h1 class="title">눈오리 만들기</h1><p>어떤 모양을 만들까요?</p><div class="molds">${keys.map(k => `<button data-k="${k}" aria-pressed="${k === kind}">${Art.svg(Art.L('M6 6L56 44', Art.COL[k][2], 15) + Art.L('M6 6L56 44', Art.COL[k][1], 10) + Art.outer(k), -66, -66, 132, 124)}${Art.names[k]}</button>`).join('')}</div><button id="own">+ 내가 직접 그리기</button><button class="btn" id="go"></button>`;
  const show = () => { $('go').textContent = `2분 도전 시작 (${Art.names[kind]})`; document.querySelectorAll('.molds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind)); };
  document.querySelectorAll('.molds button').forEach(b => b.onclick = () => { kind = b.dataset.k; show(); });
  $('go').onclick = start; $('own').onclick = () => { phase = 'draw'; line = []; holding = false; $('usedraw').disabled = true; $('pick').hidden = true; $('drawer').hidden = false; $('drawer').querySelector('p').textContent = '한 번에 모양을 그려 보세요'; };
  show(); $('pick').hidden = false;
}
$('redraw').onclick = () => { line = []; $('usedraw').disabled = true; };
$('undraw').onclick = e => { e.preventDefault(); pick(); };
$('usedraw').onclick = () => { Art.custom(line); kind = 'custom'; start(); };

(async () => {
  const A = Art;
  S.bg = await sprite(A.field(), 0, 0, 360, 800);
  S.pile = await sprite(A.P('M-150 40Q-110-24-50-14Q0-44 56-16Q116-20 150 40Q0 74-150 40z', '#fff') + A.P('M-150 40Q0 20 150 40Q0 74-150 40z', '#cbdeec'), -155, -50, 310, 120);
  S.handL = await sprite(A.hand(0), -75, -50, 150, 312); S.handR = await sprite(A.hand(1), -75, -50, 150, 312);
  S.fingL = await sprite(A.fing(0), -60, -60, 120, 125); S.fingR = await sprite(A.fing(1), -60, -60, 120, 125);
  $('load').remove(); $('intro').remove(); pick(); loop(update, draw);
})();
