function pad(n) {
  return n < 10 ? "0" + n : n;
}
function updateDigital(el) {
  const now = new Date();
  el.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function drawAnalog(canvas) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const r = Math.min(w, h) / 2;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  const now = new Date();
  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;
  // face
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2);
  ctx.fillStyle = "#071032";
  ctx.fill();
  // ticks
  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i++) {
    ctx.beginPath();
    const ang = (i * (Math.PI * 2)) / 60;
    const len = i % 5 === 0 ? 12 : 6;
    ctx.moveTo((r - 10) * Math.cos(ang), (r - 10) * Math.sin(ang));
    ctx.lineTo((r - 10 - len) * Math.cos(ang), (r - 10 - len) * Math.sin(ang));
    ctx.stroke();
  }
  // hands
  function hand(angle, len, thickness, color) {
    ctx.beginPath();
    ctx.lineWidth = thickness;
    ctx.lineCap = "round";
    ctx.strokeStyle = color;
    ctx.moveTo(0, 0);
    ctx.lineTo(len * Math.cos(angle), len * Math.sin(angle));
    ctx.stroke();
  }
  hand(hr / 6 - Math.PI / 2 + 0, r * 0.5, 8, "#e6eef8");
  hand(min / 30 - Math.PI / 2 + 0, r * 0.7, 6, "#bfdbfe");
  hand(sec / 30 - Math.PI / 2 + 0, r * 0.9, 2, "#60a5fa");
  // center
  ctx.beginPath();
  ctx.fillStyle = "#fff";
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

window.addEventListener("load", () => {
  const digital = document.getElementById("digital");
  const canvas = document.getElementById("analog");
  updateDigital(digital);
  drawAnalog(canvas);
  setInterval(() => {
    updateDigital(digital);
    drawAnalog(canvas);
  }, 250);
});
