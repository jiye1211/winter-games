// 세 게임이 함께 쓰는 화면 크기 조절, 그림 불러오기, 게임 루프
const $ = id => document.getElementById(id);
const W = 360;
let H = 720, scale = 1, paused = false, running = false;
const canvas = $('c'), ctx = canvas.getContext('2d'), stage = $('stage');

function fit() {
  const w = innerWidth, h = innerHeight;
  H = Math.max(720, Math.min(800, Math.round(W * h / w)));
  scale = Math.min(w / W, h / H);
  stage.style.height = H + 'px';
  stage.style.transform = `scale(${scale}) translate(-50%, -50%)`;
  const q = Math.min(3, scale * (devicePixelRatio || 1));
  canvas.width = Math.round(W * q); canvas.height = Math.round(H * q);
  ctx.setTransform(q, 0, 0, q, 0, 0);
}
addEventListener('resize', fit); fit();

const clock = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const LIMIT = 120; // 모든 게임은 2분
const EXTRA = 10; // 콤보 목표를 이루면 마지막에 한 번 주는 보너스 타임(초)

// 연속 성공. 목표만큼 이어 가면 2분이 끝날 때 보너스 타임을 한 번 받는다
const combo = {
  n: 0, best: 0, goal: 10, earned: false, used: false,
  reset(goal) { Object.assign(this, { n: 0, best: 0, goal, earned: false, used: false }); $('combo').hidden = true; $('time').classList.remove('extra'); },
  add() {
    this.n++; this.best = Math.max(this.best, this.n);
    if (this.n >= this.goal && !this.earned) { this.earned = true; this.show('보너스 타임 획득!'); }
    else if (this.n > 1) this.show(this.n + ' 콤보!');
    return this.n;
  },
  cut() { this.n = 0; },
  show(t) { const e = $('combo'); e.textContent = t; e.hidden = false; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); },
  // 시간이 다 됐을 때 부른다. 보너스 타임이 남았으면 그 초를, 아니면 0을 돌려준다
  extra() {
    if (!this.earned || this.used) return 0;
    this.used = true; $('time').classList.add('extra'); this.show(`보너스 타임 ${EXTRA}초!`); return EXTRA;
  },
  rows(bonus) { return `<div class="row"><span>콤보 보너스</span><span>+${bonus}</span></div><div class="row"><span>최고 콤보</span><span>${this.best}</span></div>` + (this.used ? '<div class="row"><span>보너스 타임</span><span>10초 받음</span></div>' : ''); }
};
const point = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale]; };

// SVG 그림을 한 번만 비트맵으로 바꿔 둔다. (0, 0)이 기준점이다.
function sprite(body, x, y, w, h, q = 3) {
  return new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => {
      const c = document.createElement('canvas'); c.width = w * q; c.height = h * q;
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      ok({ c, x, y, w, h });
    };
    i.onerror = no;
    i.src = 'data:image/svg+xml,' + encodeURIComponent(Art.svg(body, x, y, w, h, `width="${w * q}" height="${h * q}"`));
  });
}
function put(s, x, y, k = 1, deg = 0) {
  ctx.save(); ctx.translate(x, y); if (deg) ctx.rotate(deg * Math.PI / 180); ctx.scale(k, k);
  ctx.drawImage(s.c, s.x, s.y, s.w, s.h); ctx.restore();
}
function text(t, x, y, size, color) {
  ctx.font = `${size}px Jua, sans-serif`; ctx.textAlign = 'center'; ctx.fillStyle = color; ctx.fillText(t, x, y);
}

function loop(update, draw) {
  let last = 0;
  requestAnimationFrame(function step(t) {
    const dt = Math.min((t - last) / 1000, .04); last = t;
    if (running && !paused) update(dt);
    draw(t / 1000);
    requestAnimationFrame(step);
  });
}
function setPause(on) { if (!running) return; paused = on; $('paused').hidden = !on; }
$('pause').innerHTML = '<svg width="18" height="18"><path d="M3 1h4v16H3zM11 1h4v16h-4z" fill="#fff"/></svg>';
$('pause').onclick = () => setPause(true);
$('resume').onclick = () => setPause(false);
document.addEventListener('visibilitychange', () => { if (document.hidden) setPause(true); });
