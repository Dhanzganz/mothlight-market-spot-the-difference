// Shared canvas painters: every scene is drawn from these small vector brushes, so the
// two panels share one hand-painted style and a difference is a single deliberate change.

export const PANEL_W = 760;
export const PANEL_H = 560;

/** Deterministic random stream, so both panels scatter their stars and speckles identically. */
export function rng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function sky(ctx, stops) {
  const gradient = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function rr(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
}

export function circle(ctx, x, y, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke(); }
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function text(ctx, value, x, y, size, color, align = 'center', weight = 900) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

export function glow(ctx, x, y, r, color) {
  const gradient = ctx.createRadialGradient(x, y, 2, x, y, r);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function stars(ctx, seed, count, maxY, color = 'rgba(255,244,200,.9)') {
  const random = rng(seed);
  for (let i = 0; i < count; i += 1) {
    const x = random() * PANEL_W;
    const y = random() * maxY;
    const r = 1 + random() * 2.2;
    circle(ctx, x, y, r, color);
    if (random() > 0.86) {
      line(ctx, x - r * 3, y, x + r * 3, y, color, 1.4);
      line(ctx, x, y - r * 3, x, y + r * 3, color, 1.4);
    }
  }
}

export function speckles(ctx, seed, count, y0, y1, colors) {
  const random = rng(seed);
  for (let i = 0; i < count; i += 1) {
    ellipse(ctx, random() * PANEL_W, y0 + random() * (y1 - y0), 3 + random() * 7, 2 + random() * 3,
      colors[Math.floor(random() * colors.length)]);
  }
}

/** A hanging paper lantern with ribs, cap and tassel; the market's signature prop. */
export function lantern(ctx, x, y, r, body, rib = 'rgba(90,30,10,.35)') {
  glow(ctx, x, y, r * 2.5, 'rgba(255,190,90,.34)');
  ellipse(ctx, x, y, r, r * 0.86, body);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.86, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.ellipse(x + i * r * 0.36, y, r * 0.34, r * 0.86, 0, 0, Math.PI * 2);
    ctx.strokeStyle = rib;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ellipse(ctx, x - r * 0.34, y - r * 0.34, r * 0.3, r * 0.18, 'rgba(255,255,255,.55)', -0.5);
  ctx.restore();
  rr(ctx, x - r * 0.34, y - r * 0.98, r * 0.68, r * 0.2, 3, '#7c2d12');
  rr(ctx, x - r * 0.34, y + r * 0.8, r * 0.68, r * 0.2, 3, '#7c2d12');
  line(ctx, x, y + r, x, y + r * 1.45, '#fbbf24', 3);
  circle(ctx, x, y + r * 1.52, r * 0.13, '#ef4444');
}

/** A simple seated cat silhouette with ears, tail and a collar bell. */
export function cat(ctx, x, y, scale, fur, tailUp = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 18, 30, 24, fur);
  circle(ctx, -6, -12, 20, fur);
  poly(ctx, [[-24, -24], [-20, -44], [-6, -30]], fur);
  poly(ctx, [[4, -30], [14, -46], [16, -24]], fur);
  poly(ctx, [[-20, -28], [-18, -38], [-11, -30]], '#f9a8d4');
  poly(ctx, [[7, -30], [12, -39], [13, -28]], '#f9a8d4');
  ctx.beginPath();
  if (tailUp) ctx.arc(30, 6, 24, Math.PI * 0.9, Math.PI * 1.85);
  else ctx.arc(34, 30, 22, Math.PI * 1.05, Math.PI * 1.7);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, -13, -14, 3.2, '#fef9c3');
  circle(ctx, 2, -14, 3.2, '#fef9c3');
  poly(ctx, [[-7, -7], [-3, -7], [-5, -4]], '#f472b6');
  line(ctx, -24, -6, -36, -9, 'rgba(255,255,255,.75)', 1.8);
  line(ctx, 12, -6, 24, -9, 'rgba(255,255,255,.75)', 1.8);
  ctx.beginPath();
  ctx.arc(-6, 2, 15, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 5;
  ctx.stroke();
  circle(ctx, -6, 17, 5, '#fbbf24', '#b45309');
  ellipse(ctx, -20, 40, 13, 6, fur);
  ellipse(ctx, 14, 40, 13, 6, fur);
  ctx.restore();
}

/** A moth or butterfly: two patterned wings, body and curled antennae. */
export function moth(ctx, x, y, scale, wing, spot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, -18, -8, 20, 12, wing, -0.55);
  ellipse(ctx, 18, -8, 20, 12, wing, 0.55);
  ellipse(ctx, -14, 10, 15, 10, wing, 0.5);
  ellipse(ctx, 14, 10, 15, 10, wing, -0.5);
  circle(ctx, -20, -10, 5, spot);
  circle(ctx, 20, -10, 5, spot);
  circle(ctx, -13, 10, 3.6, spot);
  circle(ctx, 13, 10, 3.6, spot);
  ellipse(ctx, 0, 0, 5, 17, '#3b2412');
  circle(ctx, 0, -17, 6, '#3b2412');
  ctx.beginPath();
  ctx.arc(-9, -24, 9, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = '#3b2412';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(9, -24, 9, Math.PI * 1.1, Math.PI * 2.1);
  ctx.stroke();
  ctx.restore();
}

/** A round tree or bush made of layered leaf blobs with fruit dots. */
export function bush(ctx, x, y, r, greens, fruit) {
  const random = rng(Math.floor(x * 7 + y * 13));
  for (let i = 0; i < 16; i += 1) {
    const angle = random() * Math.PI * 2;
    const dist = random() * r * 0.62;
    circle(ctx, x + Math.cos(angle) * dist, y + Math.sin(angle) * dist * 0.72,
      r * (0.34 + random() * 0.3), greens[i % greens.length]);
  }
  if (fruit) {
    for (let i = 0; i < 9; i += 1) {
      circle(ctx, x + (random() - 0.5) * r * 1.5, y + (random() - 0.5) * r, 4.5, fruit);
    }
  }
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, color);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 32 * scale, 13 * scale, color);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 34 * scale, 14 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 12 * scale, 30 * scale, 16 * scale, color);
}

export function flagString(ctx, x1, y1, x2, y2, sag, colors, flipIndex = -1, flipColor = null) {
  const points = [];
  for (let i = 0; i <= 24; i += 1) {
    const t = i / 24;
    points.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
  }
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.strokeStyle = 'rgba(40,20,10,.8)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const flags = 9;
  for (let i = 0; i < flags; i += 1) {
    const t = (i + 0.5) / flags;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    const color = i === flipIndex && flipColor ? flipColor : colors[i % colors.length];
    poly(ctx, [[x - 13, y], [x + 13, y], [x, y + 27]], color, 'rgba(60,30,10,.35)');
  }
}
