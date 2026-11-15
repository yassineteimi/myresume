// Two jobs only: draw the split portrait, copy the email.
(() => {
  // ?static settles every entrance (used for review captures).
  if (location.search.includes('static')) document.documentElement.classList.add('still');

  // Split portrait. The left half of the photo is redrawn as line art
  // (Sobel edges over a halftone dot field and a 32 px grid), then revealed
  // outward from the split line once. The <img> underneath is the no-JS fallback.
  const face = document.getElementById('face');
  const img = face && face.querySelector('.face-img');
  const cv = face && face.querySelector('.face-canvas');
  if (img && cv && cv.getContext) {
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    const W = cv.width, H = cv.height;

    const build = () => {
      ctx.drawImage(img, 0, 0, W, H);
      const src = ctx.getImageData(0, 0, W, H).data;
      const g = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) g[i] = (src[i * 4] * .299 + src[i * 4 + 1] * .587 + src[i * 4 + 2] * .114) / 255;

      const tech = document.createElement('canvas');
      tech.width = W; tech.height = H;
      const t = tech.getContext('2d');
      t.fillStyle = '#121212'; t.fillRect(0, 0, W, H);
      t.strokeStyle = 'rgba(143,196,162,.07)'; t.lineWidth = 1;
      for (let x = 0; x <= W; x += 32) { t.beginPath(); t.moveTo(x + .5, 0); t.lineTo(x + .5, H); t.stroke(); }
      for (let y = 0; y <= H; y += 32) { t.beginPath(); t.moveTo(0, y + .5); t.lineTo(W, y + .5); t.stroke(); }
      const step = 9;
      t.fillStyle = 'rgba(143,196,162,.55)';
      for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W / 2 + step; x += step) {
        const v = g[(y | 0) * W + (x | 0)];
        if (v < .1) continue;
        t.beginPath(); t.arc(x, y, Math.min(step * .46, v * step * .55), 0, 6.283); t.fill();
      }
      const out = t.getImageData(0, 0, W, H), o = out.data;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W / 2 + 2; x++) {
        const i = y * W + x;
        const gx = -g[i - W - 1] - 2 * g[i - 1] - g[i + W - 1] + g[i - W + 1] + 2 * g[i + 1] + g[i + W + 1];
        const gy = -g[i - W - 1] - 2 * g[i - W] - g[i - W + 1] + g[i + W - 1] + 2 * g[i + W] + g[i + W + 1];
        const m = Math.hypot(gx, gy);
        if (m > .32) {
          const a = Math.min(1, (m - .32) * 2.2), k = i * 4;
          o[k] = 143 * a + o[k] * (1 - a); o[k + 1] = 220 * a + o[k + 1] * (1 - a); o[k + 2] = 176 * a + o[k + 2] * (1 - a);
        }
      }
      t.putImageData(out, 0, 0);

      const split = W / 2;
      const draw = p => {
        ctx.drawImage(img, 0, 0, W, H);
        const x0 = split - split * p;
        ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, split - x0, H); ctx.clip(); ctx.drawImage(tech, 0, 0); ctx.restore();
        ctx.fillStyle = 'rgba(143,196,162,.9)'; ctx.fillRect(split - 1, H * .06, 2, H * .88);
        ctx.fillStyle = 'rgba(143,196,162,.5)';
        for (let y = H * .08; y < H * .94; y += 24) ctx.fillRect(split - 6, y, 5, 1);
      };

      const still = matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('static');
      if (still) { draw(1); return; }
      const dur = 700, t0 = performance.now() + 150;
      const ease = x => 1 - Math.pow(1 - x, 3);
      const tick = now => {
        const p = Math.max(0, Math.min(1, (now - t0) / dur));
        draw(ease(p));
        if (p < 1) requestAnimationFrame(tick);
      };
      draw(0);
      requestAnimationFrame(tick);
    };

    if (img.complete && img.naturalWidth) build();
    else img.addEventListener('load', build, { once: true });
  }

  // Copy email. The address stays visible and the mailto link works without JS.
  const btn = document.querySelector('.copy');
  const status = document.getElementById('copy-status');
  if (btn && navigator.clipboard) {
    let timer;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.email);
        btn.textContent = 'Copied';
        btn.dataset.state = 'done';
        if (status) status.textContent = 'Email address copied';
      } catch {
        btn.textContent = 'Copy failed';
        if (status) status.textContent = 'Copy failed. Use the email link instead.';
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = 'Copy email';
        delete btn.dataset.state;
        if (status) status.textContent = '';
      }, 2000);
    });
  } else if (btn) {
    btn.hidden = true;
  }
})();
