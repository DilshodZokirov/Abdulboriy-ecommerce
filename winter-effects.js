(() => {
  "use strict";
  if (window.__nextShopSnowStarted) return;
  window.__nextShopSnowStarted = true;

  const canvas = document.createElement("canvas");
  canvas.id = "nextShopWinterSnow";
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed", inset: "0", width: "100%", height: "100%",
    pointerEvents: "none", zIndex: "9997", display: "block"
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, dpr = 1, flakes = [];
  const count = reducedMotion ? 18 : (window.innerWidth < 700 ? 42 : 78);
  const random = (min, max) => Math.random() * (max - min) + min;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: count }, () => ({
      x: random(0, width), y: random(-height, height),
      r: random(1, 3.1), speed: random(.35, 1.25),
      drift: random(-.38, .38), alpha: random(.24, .72),
      phase: random(0, Math.PI * 2)
    }));
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, width, height);
    frame += .01;
    for (const f of flakes) {
      f.y += f.speed;
      f.x += f.drift + Math.sin(frame + f.phase) * .22;
      if (f.y > height + 8) { f.y = -8; f.x = random(0, width); }
      if (f.x < -8) f.x = width + 8;
      if (f.x > width + 8) f.x = -8;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(235,249,255," + f.alpha + ")";
      ctx.shadowBlur = f.r > 2 ? 7 : 3;
      ctx.shadowColor = "rgba(126,226,255,.55)";
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    if (!reducedMotion) requestAnimationFrame(draw);
  }

  resize();
  draw();
  if (reducedMotion) {
    // A quiet, static winter layer for users who prefer reduced motion.
    canvas.style.opacity = ".75";
  } else {
    window.addEventListener("resize", resize, { passive: true });
  }
})();