/* Procedural canvas textures: no external image files needed. */
window.TAB = window.TAB || {};

TAB.textures = (function () {

  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  function rnd(seed) {
    // small deterministic PRNG so textures look the same every load
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function noise(ctx, w, h, amount, seed) {
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    const r = rnd(seed);
    for (let i = 0; i < d.length; i += 4) {
      const n = (r() - 0.5) * amount;
      d[i] += n; d[i + 1] += n; d[i + 2] += n;
    }
    ctx.putImageData(img, 0, 0);
  }

  function tex(c, repeatX, repeatY) {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX || 1, repeatY || 1);
    t.anisotropy = 4;
    return t;
  }

  /* ---------- sand ---------- */
  function sand() {
    const w = 512, h = 512, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#d6bf94';
    ctx.fillRect(0, 0, w, h);
    const r = rnd(7);
    for (let i = 0; i < 2600; i++) {
      ctx.fillStyle = `rgba(${150 + r() * 80 | 0},${120 + r() * 70 | 0},${70 + r() * 60 | 0},${0.08 + r() * 0.2})`;
      const x = r() * w, y = r() * h, rad = 1 + r() * 3;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill();
    }
    // soft wind ripples
    ctx.strokeStyle = 'rgba(120,95,60,0.07)';
    ctx.lineWidth = 3;
    for (let y = 0; y < h; y += 14) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) ctx.lineTo(x, y + Math.sin(x * 0.05 + y) * 3);
      ctx.stroke();
    }
    noise(ctx, w, h, 22, 3);
    return tex(c, 40, 40);
  }

  /* ---------- plain linen ---------- */
  function linen(base) {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = base || '#f1e9d6';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(120,100,70,0.10)';
    ctx.lineWidth = 1;
    for (let i = 0; i < w; i += 3) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
    noise(ctx, w, h, 14, 11);
    return tex(c, 8, 1);
  }

  /* ---------- cherub silhouette used by the veil/ceiling ---------- */
  function drawCherub(ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = color;
    // wings
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-30, -40, -70, -50, -80, -10);
    ctx.bezierCurveTo(-60, -5, -40, 5, -18, 18);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(30, -40, 70, -50, 80, -10);
    ctx.bezierCurveTo(60, -5, 40, 5, 18, 18);
    ctx.closePath(); ctx.fill();
    // body
    ctx.beginPath(); ctx.ellipse(0, 12, 9, 22, 0, 0, 6.283); ctx.fill();
    // head
    ctx.beginPath(); ctx.arc(0, -16, 8, 0, 6.283); ctx.fill();
    // wing feather lines
    ctx.strokeStyle = 'rgba(255,240,200,0.35)';
    ctx.lineWidth = 1.5;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(-10 * i - 8, -2 - i * 6); ctx.lineTo(-22 * i - 10, -18 - i * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10 * i + 8, -2 - i * 6); ctx.lineTo(22 * i + 10, -18 - i * 2); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- the three-colour embroidered cloth ---------- */
  function embroidered(withCherubim, repeatX, repeatY) {
    const w = 512, h = 512, c = canvas(w, h), ctx = c.getContext('2d');
    // cream linen ground
    ctx.fillStyle = '#efe4cc';
    ctx.fillRect(0, 0, w, h);
    // bands of blue / purple / scarlet
    const bands = ['#1e3f8f', '#6a2a86', '#b1252d'];
    const bandH = 42;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = bands[i];
      ctx.fillRect(0, 20 + i * bandH, w, bandH - 8);
      ctx.fillRect(0, h - 20 - (i + 1) * bandH + 8, w, bandH - 8);
    }
    // gold-ish thread edging
    ctx.strokeStyle = 'rgba(214,175,80,0.7)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 3; i++) {
      const y1 = 20 + i * bandH - 4, y2 = h - 20 - i * bandH + 4;
      ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(w, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, y2); ctx.lineTo(w, y2); ctx.stroke();
    }
    // diamond lattice in the middle field
    ctx.strokeStyle = 'rgba(110,50,120,0.25)';
    ctx.lineWidth = 1.5;
    const top = 20 + 3 * bandH, bot = h - 20 - 3 * bandH;
    for (let x = -h; x < w + h; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + (bot - top), bot); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, bot); ctx.lineTo(x + (bot - top), top); ctx.stroke();
    }
    if (withCherubim) {
      const cols = ['#1e3f8f', '#6a2a86', '#b1252d'];
      const cy = (top + bot) / 2;
      for (let i = 0; i < 3; i++) {
        drawCherub(ctx, 90 + i * 170, cy, 0.85, cols[(i + 1) % 3]);
      }
    } else {
      // pomegranate-style motifs for the door/gate screens
      const cols = ['#1e3f8f', '#6a2a86', '#b1252d'];
      const cy = (top + bot) / 2;
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = cols[i % 3];
        const x = 45 + i * 85;
        ctx.beginPath(); ctx.arc(x, cy, 22, 0, 6.283); ctx.fill();
        ctx.fillStyle = '#d6af50';
        ctx.beginPath(); ctx.arc(x, cy, 9, 0, 6.283); ctx.fill();
        ctx.fillStyle = cols[(i + 1) % 3];
        ctx.beginPath(); ctx.moveTo(x - 10, cy - 24); ctx.lineTo(x + 10, cy - 24); ctx.lineTo(x, cy - 38); ctx.closePath(); ctx.fill();
      }
    }
    noise(ctx, w, h, 10, 21);
    return tex(c, repeatX || 1, repeatY || 1);
  }

  /* ---------- goat hair (dark, fibrous) ---------- */
  function goatHair() {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#2f2622';
    ctx.fillRect(0, 0, w, h);
    const r = rnd(5);
    for (let i = 0; i < 1200; i++) {
      ctx.strokeStyle = `rgba(${60 + r() * 50 | 0},${45 + r() * 35 | 0},${35 + r() * 25 | 0},0.5)`;
      ctx.lineWidth = 0.8;
      const x = r() * w, y = r() * h;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20 + r() * 20, y + (r() - 0.5) * 6); ctx.stroke();
    }
    // seam lines every curtain width
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    return tex(c, 11, 2);
  }

  /* ---------- ram skins dyed red ---------- */
  function ramSkin() {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#8a2b20';
    ctx.fillRect(0, 0, w, h);
    const r = rnd(9);
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = `rgba(${120 + r() * 60 | 0},${40 + r() * 30 | 0},${25 + r() * 20 | 0},0.25)`;
      ctx.beginPath(); ctx.ellipse(r() * w, r() * h, 10 + r() * 30, 6 + r() * 14, r() * 3, 0, 6.283); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(60,15,10,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      ctx.moveTo(r() * w, r() * h);
      ctx.bezierCurveTo(r() * w, r() * h, r() * w, r() * h, r() * w, r() * h);
      ctx.stroke();
    }
    noise(ctx, w, h, 16, 13);
    return tex(c, 6, 2);
  }

  /* ---------- tachash / fine leather (outer) ---------- */
  function leather() {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#5b4a3c';
    ctx.fillRect(0, 0, w, h);
    const r = rnd(17);
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = `rgba(${70 + r() * 50 | 0},${55 + r() * 40 | 0},${40 + r() * 30 | 0},0.3)`;
      ctx.beginPath(); ctx.ellipse(r() * w, r() * h, 12 + r() * 40, 8 + r() * 20, r() * 3, 0, 6.283); ctx.fill();
    }
    // stitched seams
    ctx.strokeStyle = 'rgba(230,210,170,0.35)';
    ctx.setLineDash([3, 4]);
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      const y = 20 + i * 42;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.setLineDash([]);
    noise(ctx, w, h, 18, 19);
    return tex(c, 6, 2);
  }

  /* ---------- wood grain ---------- */
  function wood() {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(0, 0, w, h);
    const r = rnd(23);
    for (let i = 0; i < 60; i++) {
      ctx.strokeStyle = `rgba(${60 + r() * 40 | 0},${35 + r() * 25 | 0},${15 + r() * 15 | 0},0.5)`;
      ctx.lineWidth = 1 + r() * 2;
      const y = r() * h;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) ctx.lineTo(x, y + Math.sin(x * 0.04 + i) * 4);
      ctx.stroke();
    }
    noise(ctx, w, h, 14, 29);
    return tex(c, 1, 1);
  }

  /* ---------- soft round particle for smoke / cloud ---------- */
  function softParticle() {
    const s = 128, c = canvas(s, s), ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.5)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    const t = new THREE.CanvasTexture(c);
    return t;
  }

  /* ---------- flame sprite ---------- */
  function flame() {
    const w = 64, h = 128, c = canvas(w, h), ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(w / 2, h * 0.7, 2, w / 2, h * 0.6, h * 0.55);
    g.addColorStop(0, 'rgba(255,255,230,1)');
    g.addColorStop(0.25, 'rgba(255,220,120,0.95)');
    g.addColorStop(0.55, 'rgba(255,130,30,0.6)');
    g.addColorStop(1, 'rgba(255,60,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(w / 2, 2);
    ctx.bezierCurveTo(w * 0.95, h * 0.45, w * 0.95, h * 0.95, w / 2, h * 0.98);
    ctx.bezierCurveTo(w * 0.05, h * 0.95, w * 0.05, h * 0.45, w / 2, 2);
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  /* ---------- bread ---------- */
  function bread() {
    const w = 128, h = 128, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#d9a866';
    ctx.fillRect(0, 0, w, h);
    const r = rnd(31);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(${150 + r() * 60 | 0},${90 + r() * 50 | 0},${30 + r() * 30 | 0},0.35)`;
      ctx.beginPath(); ctx.arc(r() * w, r() * h, 2 + r() * 8, 0, 6.283); ctx.fill();
    }
    noise(ctx, w, h, 14, 37);
    return tex(c, 1, 1);
  }

  /* ---------- water (animated by offsetting) ---------- */
  function water() {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#6f8f99';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(220,240,250,0.35)';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 12) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) ctx.lineTo(x, y + Math.sin(x * 0.08 + y * 0.2) * 4);
      ctx.stroke();
    }
    return tex(c, 2, 2);
  }

  return { sand, linen, embroidered, goatHair, ramSkin, leather, wood, softParticle, flame, bread, water };
})();
