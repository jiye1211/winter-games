// 틀 모양을 직접 그리는 화면. 눈오리와 붕어빵이 함께 쓴다
function drawMold(title, ok, done) {
  const box = document.createElement('div');
  box.id = 'drawer';
  box.innerHTML = `<canvas></canvas><button class="back" aria-label="틀 고르기로">‹</button><h1 class="title">${title}</h1><p>한 번에 모양을 그려 보세요</p><button class="btn soft" id="redraw">다시 그리기</button><button class="btn" id="usedraw" disabled>${ok}</button>`;
  stage.append(box);
  const pad = box.querySelector('canvas'), g = pad.getContext('2d'), msg = box.querySelector('p'), use = $('usedraw');
  let line = [], on = false;
  pad.width = 720; pad.height = H * 2; g.scale(2, 2);
  const span = i => Math.max(...line.map(p => p[i])) - Math.min(...line.map(p => p[i]));
  const good = () => line.length > 7 && Math.min(span(0), span(1)) > 40;
  const paint = () => {
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#fffdf8'; g.strokeStyle = '#9dbfd8'; g.lineWidth = 2.5; g.setLineDash([7, 8]);
    g.beginPath(); g.roundRect(24, 110, 312, 400, 24); g.fill(); g.stroke(); g.setLineDash([]);
    if (line.length < 2) return;
    g.beginPath(); line.forEach(p => g.lineTo(...p)); if (!on) g.closePath();
    g.fillStyle = '#e0a13a33'; g.fill(); g.strokeStyle = '#b57a1c'; g.lineWidth = 6; g.lineJoin = g.lineCap = 'round'; g.stroke();
  };
  pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); on = true; line = [point(e)]; use.disabled = true; paint(); };
  pad.onpointermove = e => {
    if (!on) return;
    const p = point(e), q = line[line.length - 1], c = [Math.max(28, Math.min(332, p[0])), Math.max(114, Math.min(506, p[1]))];
    if (Math.hypot(c[0] - q[0], c[1] - q[1]) > 5) { line.push(c); paint(); }
  };
  pad.onpointerup = pad.onpointercancel = () => { on = false; use.disabled = !good(); msg.textContent = good() ? '멋져요! 이 모양으로 할까요?' : '조금 더 크게 그려 보세요'; paint(); };
  $('redraw').onclick = () => { line = []; use.disabled = true; msg.textContent = '한 번에 모양을 그려 보세요'; paint(); };
  box.querySelector('.back').onclick = () => box.remove();
  use.onclick = () => { Art.custom(line); box.remove(); done(); };
  paint();
}
