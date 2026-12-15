// Scenes four to six: Pinefall Camp, Croissant Corner and the Starfall Observatory.
// Same contract as scenes-a: the changed set names what the right panel does differently.
import {
  PANEL_W, PANEL_H, sky, rr, circle, ellipse, poly, line, text, glow, stars,
  speckles, lantern, cat, moth, bush, cloud, flagString, rng,
} from './paint.js';

function pine(ctx, x, y, scale, greens = ['#14532d', '#166534', '#15803d']) {
  rr(ctx, x - 7 * scale, y - 44 * scale, 14 * scale, 48 * scale, 5, '#5f2a08');
  for (let i = 0; i < 3; i += 1) {
    const w = (74 - i * 17) * scale;
    const top = y - (150 - i * 42) * scale;
    poly(ctx, [[x - w / 2, top + 62 * scale], [x, top], [x + w / 2, top + 62 * scale]], greens[i]);
  }
}

function owl(ctx, x, y, awake) {
  ellipse(ctx, x, y, 30, 38, '#92400e');
  ellipse(ctx, x, y + 12, 20, 26, '#fde68a');
  poly(ctx, [[x - 26, y - 26], [x - 14, y - 46], [x - 4, y - 28]], '#78350f');
  poly(ctx, [[x + 26, y - 26], [x + 14, y - 46], [x + 4, y - 28]], '#78350f');
  circle(ctx, x - 13, y - 14, 12, '#fff7ed');
  circle(ctx, x + 13, y - 14, 12, '#fff7ed');
  if (awake) {
    circle(ctx, x - 13, y - 14, 6, '#1c0f08');
    circle(ctx, x + 13, y - 14, 6, '#1c0f08');
    circle(ctx, x - 15, y - 17, 2, '#fff');
    circle(ctx, x + 11, y - 17, 2, '#fff');
  } else {
    ctx.beginPath(); ctx.arc(x - 13, y - 16, 7, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.strokeStyle = '#1c0f08'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 13, y - 16, 7, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  poly(ctx, [[x - 6, y - 2], [x + 6, y - 2], [x, y + 7]], '#f59e0b');
  ellipse(ctx, x - 30, y + 8, 10, 24, '#78350f', 0.35);
  ellipse(ctx, x + 30, y + 8, 10, 24, '#78350f', -0.35);
  line(ctx, x - 12, y + 38, x - 12, y + 46, '#f59e0b', 4);
  line(ctx, x + 12, y + 38, x + 12, y + 46, '#f59e0b', 4);
}

export function paintCamp(ctx, changed) {
  sky(ctx, [[0, '#0f172a'], [0.5, '#1e3a5f'], [0.8, '#155e63'], [1, '#134e4a']]);
  stars(ctx, 83, 130, 300);
  // The bright constellation star that can go out.
  if (!changed.has('star')) {
    glow(ctx, 560, 84, 52, 'rgba(255,244,190,.8)');
    circle(ctx, 560, 84, 9, '#fef9c3');
    line(ctx, 560, 58, 560, 110, '#fef9c3', 3);
    line(ctx, 534, 84, 586, 84, '#fef9c3', 3);
  }
  line(ctx, 492, 118, 560, 84, 'rgba(191,219,254,.55)', 2);
  line(ctx, 560, 84, 628, 122, 'rgba(191,219,254,.55)', 2);
  circle(ctx, 492, 118, 5, '#dbeafe');
  circle(ctx, 628, 122, 5, '#dbeafe');
  glow(ctx, 96, 76, 70, 'rgba(255,240,180,.45)');
  circle(ctx, 96, 76, 30, '#fef3c7');
  circle(ctx, 84, 66, 6, '#fde68a');
  circle(ctx, 106, 88, 8, '#fde68a');
  // Mountain range; one peak loses its snow.
  poly(ctx, [[-20, 360], [180, 118], [360, 360]], '#334155');
  poly(ctx, [[240, 360], [470, 150], [680, 360]], '#1e293b');
  poly(ctx, [[520, 360], [680, 190], [800, 360]], '#334155');
  if (!changed.has('snow')) {
    poly(ctx, [[180, 118], [216, 164], [196, 158], [180, 176], [162, 156], [144, 164]], '#f8fafc');
  }
  poly(ctx, [[470, 150], [502, 190], [484, 184], [470, 200], [454, 184], [438, 190]], '#e2e8f0');
  // Forest floor.
  ctx.fillStyle = '#14532d';
  ctx.fillRect(0, 356, PANEL_W, PANEL_H - 356);
  ellipse(ctx, 380, 500, 360, 66, '#166534');
  speckles(ctx, 97, 80, 380, 552, ['#15803d', '#14532d', '#22c55e']);
  pine(ctx, 56, 430, 1.25);
  pine(ctx, 716, 438, 1.35);
  pine(ctx, 612, 372, 0.95);
  pine(ctx, 150, 380, 0.8);
  // The owl on its branch wakes up.
  line(ctx, 548, 238, 688, 224, '#5f2a08', 10);
  owl(ctx, 612, 190, changed.has('owl'));
  // Tent with a patch that changes colour.
  poly(ctx, [[140, 452], [250, 282], [360, 452]], '#f97316', '#9a3412');
  poly(ctx, [[250, 282], [360, 452], [286, 452]], '#ea580c');
  poly(ctx, [[214, 452], [250, 352], [286, 452]], '#431407');
  poly(ctx, [[250, 352], [286, 452], [262, 452]], '#7c2d12');
  line(ctx, 250, 282, 250, 452, 'rgba(124,45,18,.6)', 4);
  rr(ctx, 222, 330, 56, 52, 10, changed.has('tent') ? '#38bdf8' : '#facc15', 'rgba(90,40,5,.5)');
  text(ctx, '★', 250, 358, 34, '#7c2d12');
  line(ctx, 140, 452, 104, 486, '#d6a05a', 3);
  line(ctx, 360, 452, 398, 486, '#d6a05a', 3);
  circle(ctx, 104, 488, 6, '#78716c');
  circle(ctx, 398, 488, 6, '#78716c');
  // Signpost whose arrow flips.
  rr(ctx, 120, 356, 16, 128, 6, '#78350f');
  const dir = changed.has('signpost') ? -1 : 1;
  poly(ctx, [[128, 378], [128 + dir * 76, 378], [128 + dir * 96, 398], [128 + dir * 76, 418], [128, 418]],
    '#b45309', '#7c2d12');
  text(ctx, 'LAKE', 128 + dir * 38, 399, 19, '#fef3c7');
  poly(ctx, [[128, 426], [64, 426], [46, 442], [64, 458], [128, 458]], '#92400e', '#7c2d12');
  text(ctx, 'PINE', 92, 443, 17, '#fef3c7');
  // Campfire; one log can leave it.
  glow(ctx, 400, 452, 104, 'rgba(255,160,60,.55)');
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI;
    ellipse(ctx, 400 + Math.cos(angle) * 58, 486 + Math.sin(angle) * 12, 15, 10, '#78716c');
  }
  line(ctx, 356, 482, 444, 462, '#5f2a08', 15);
  if (!changed.has('fire')) line(ctx, 444, 484, 358, 460, '#78350f', 15);
  line(ctx, 400, 490, 400, 448, '#92400e', 13);
  poly(ctx, [[400, 392], [430, 452], [414, 486], [386, 486], [370, 452]], '#f97316');
  poly(ctx, [[400, 420], [420, 458], [410, 484], [390, 484], [380, 458]], '#fbbf24');
  poly(ctx, [[400, 446], [412, 468], [406, 486], [394, 486], [388, 468]], '#fef3c7');
  for (const [x, y] of [[376, 404], [428, 386], [404, 362]]) circle(ctx, x, y, 4, '#fdba74');
  // Backpack, mug and guitar around the fire.
  rr(ctx, 290, 428, 64, 78, 20, '#0f766e', '#134e4a');
  rr(ctx, 302, 402, 40, 34, 14, '#14b8a6');
  rr(ctx, 304, 458, 36, 34, 10, changed.has('pack') ? '#f472b6' : '#f59e0b', 'rgba(20,50,40,.45)');
  line(ctx, 290, 448, 354, 448, '#134e4a', 5);
  const mugColor = changed.has('mug') ? '#a78bfa' : '#ef4444';
  rr(ctx, 482, 452, 38, 38, 8, mugColor, 'rgba(60,20,20,.4)');
  ctx.beginPath(); ctx.arc(524, 470, 13, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = mugColor; ctx.lineWidth = 7; ctx.stroke();
  ellipse(ctx, 501, 452, 19, 6, '#78350f');
  text(ctx, '☾', 501, 472, 22, '#fef3c7');
  line(ctx, 492, 436, 488, 422, 'rgba(255,255,255,.7)', 3);
  line(ctx, 508, 436, 512, 422, 'rgba(255,255,255,.7)', 3);
  const guitarColor = changed.has('guitar') ? '#38bdf8' : '#b45309';
  ctx.save();
  ctx.translate(664, 430);
  ctx.rotate(0.5);
  ellipse(ctx, 0, 26, 40, 34, guitarColor);
  ellipse(ctx, 0, -8, 30, 27, guitarColor);
  circle(ctx, 0, 4, 13, '#431407');
  rr(ctx, -8, -92, 16, 66, 5, '#78350f');
  rr(ctx, -12, -112, 24, 24, 6, '#5f2a08');
  for (let i = -1; i <= 1; i += 1) line(ctx, i * 5, -108, i * 5, 44, 'rgba(254,243,199,.8)', 1.6);
  ctx.restore();
  // Logs to sit on, lantern and fireflies.
  rr(ctx, 452, 502, 150, 26, 13, '#78350f');
  circle(ctx, 452, 515, 13, '#d6a05a');
  circle(ctx, 602, 515, 13, '#d6a05a');
  lantern(ctx, 196, 486, 24, '#fbbf24');
  const random = rng(101);
  for (let i = 0; i < 22; i += 1) {
    glow(ctx, 40 + random() * 680, 300 + random() * 220, 12, 'rgba(190,242,100,.5)');
  }
  cat(ctx, 540, 500, 0.78, '#1f2937', true);
}

function croissant(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 30, 17, '#d97706');
  ellipse(ctx, -24, 4, 16, 11, '#b45309', 0.5);
  ellipse(ctx, 24, 4, 16, 11, '#b45309', -0.5);
  line(ctx, -12, -12, -8, 12, '#92400e', 3);
  line(ctx, 10, -12, 8, 12, '#92400e', 3);
  ellipse(ctx, -6, -7, 12, 5, 'rgba(255,230,180,.65)', -0.3);
  ctx.restore();
}

export function paintBakery(ctx, changed) {
  sky(ctx, [[0, '#7dd3fc'], [0.55, '#bae6fd'], [1, '#fef3c7']]);
  glow(ctx, 92, 66, 92, 'rgba(255,240,160,.85)');
  circle(ctx, 92, 66, 36, '#fef08a');
  cloud(ctx, 300, 62, 0.95, 'rgba(255,255,255,.95)');
  cloud(ctx, 640, 84, 0.8, 'rgba(255,255,255,.9)');
  // Neighbouring rooftops.
  poly(ctx, [[0, 300], [0, 190], [80, 150], [160, 190], [160, 300]], '#fda4af');
  poly(ctx, [[600, 300], [600, 180], [680, 142], [760, 180], [760, 300]], '#93c5fd');
  // The bakery building.
  rr(ctx, 160, 168, 440, 332, 10, '#fff7ed');
  poly(ctx, [[140, 176], [380, 84], [620, 176]], '#b45309');
  poly(ctx, [[380, 84], [620, 176], [560, 176], [380, 108]], '#92400e');
  rr(ctx, 436, 100, 168, 76, 14, '#7c2d12', '#fbbf24');
  text(ctx, changed.has('signword') ? 'BREADS' : 'BREAD', 520, 128, 40, '#fef3c7');
  text(ctx, '★ BUTTER LANE ★', 520, 162, 17, '#fde68a');
  // Clock tower at left; its hands jump.
  rr(ctx, 84, 118, 68, 150, 10, '#fef3c7', '#b45309');
  poly(ctx, [[76, 122], [118, 78], [160, 122]], '#b91c1c');
  circle(ctx, 118, 150, 30, '#fff7ed', '#92400e');
  line(ctx, 118, 150, 118, 130, '#7c2d12', 5);
  line(ctx, 118, 150, changed.has('bakeryclock') ? 136 : 102, 162, '#b91c1c', 5);
  circle(ctx, 118, 150, 4.5, '#b91c1c');
  rr(ctx, 100, 196, 36, 52, 14, '#7dd3fc', '#92400e');
  // Striped awning; one stripe turns.
  for (let i = 0; i < 8; i += 1) {
    const color = i === 3 && changed.has('awning') ? '#14b8a6' : (i % 2 ? '#fbcfe8' : '#dc2626');
    poly(ctx, [[186 + i * 48, 248], [202 + i * 48, 196], [238 + i * 48, 196], [234 + i * 48, 248]], color);
    circle(ctx, 210 + i * 48, 250, 17, color);
  }
  // Shop window with shelves of bakes; the cherry cake is a difference.
  rr(ctx, 196, 272, 368, 168, 14, '#bae6fd', '#92400e');
  rr(ctx, 196, 272, 368, 168, 14, 'rgba(255,255,255,.18)');
  line(ctx, 380, 272, 380, 440, '#92400e', 7);
  rr(ctx, 210, 356, 160, 12, 6, '#92400e');
  rr(ctx, 392, 356, 160, 12, 6, '#92400e');
  // Cake stand with a cherry that can vanish.
  ellipse(ctx, 356, 356, 44, 9, '#e2e8f0');
  rr(ctx, 350, 356, 12, 22, 4, '#94a3b8');
  rr(ctx, 318, 318, 76, 34, 10, '#f9a8d4');
  rr(ctx, 330, 292, 52, 30, 10, '#fff7ed');
  for (let i = 0; i < 5; i += 1) circle(ctx, 326 + i * 15, 320, 8, '#fff7ed');
  if (!changed.has('cherry')) {
    circle(ctx, 356, 282, 11, '#dc2626');
    line(ctx, 356, 274, 366, 260, '#166534', 3);
    ellipse(ctx, 370, 260, 9, 5, '#22c55e', 0.5);
  }
  croissant(ctx, 252, 338, 0.9);
  croissant(ctx, 452, 338, 0.9);
  ellipse(ctx, 512, 338, 30, 18, '#d97706');
  line(ctx, 492, 330, 532, 330, '#92400e', 3);
  // Lower shelf: croissant tray, one can be eaten.
  rr(ctx, 214, 414, 150, 16, 7, '#94a3b8');
  croissant(ctx, 248, 392, 1);
  croissant(ctx, 306, 392, 1);
  if (!changed.has('croissants')) croissant(ctx, 210, 392, 0.92);
  for (let i = 0; i < 3; i += 1) {
    circle(ctx, 428 + i * 52, 404, 24, '#f59e0b');
    circle(ctx, 428 + i * 52, 396, 15, i % 2 ? '#f472b6' : '#7c3aed');
    circle(ctx, 428 + i * 52, 392, 4, '#fef3c7');
  }
  text(ctx, 'FRESH TODAY', 292, 466, 21, '#92400e');
  // Door with wreath; its bow changes.
  rr(ctx, 96, 300, 76, 200, 34, '#0f766e', '#134e4a');
  circle(ctx, 156, 404, 6, '#fbbf24');
  ctx.beginPath(); ctx.arc(150, 330, 34, 0, Math.PI * 2);
  ctx.strokeStyle = '#15803d'; ctx.lineWidth = 15; ctx.stroke();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    circle(ctx, 150 + Math.cos(angle) * 34, 330 + Math.sin(angle) * 34, 5, '#dc2626');
  }
  const bow = changed.has('wreath') ? '#38bdf8' : '#dc2626';
  poly(ctx, [[150, 362], [128, 348], [130, 372]], bow);
  poly(ctx, [[150, 362], [172, 348], [170, 372]], bow);
  circle(ctx, 150, 361, 7, bow);
  // Side window with the cat who can leave.
  rr(ctx, 584, 248, 104, 116, 14, '#bae6fd', '#92400e');
  line(ctx, 636, 248, 636, 364, '#92400e', 6);
  rr(ctx, 576, 360, 120, 16, 7, '#92400e');
  if (!changed.has('windowcat')) cat(ctx, 612, 300, 0.95, '#292524', true);
  plantPotSide(ctx, 664, 330);
  // Street lamp that can go out.
  line(ctx, 688, 500, 688, 282, '#334155', 8);
  line(ctx, 688, 282, 688, 262, '#334155', 8);
  if (!changed.has('lamp')) glow(ctx, 688, 250, 62, 'rgba(255,230,140,.8)');
  circle(ctx, 688, 250, 21, changed.has('lamp') ? '#64748b' : '#fde047', '#334155');
  poly(ctx, [[664, 238], [688, 216], [712, 238]], '#334155');
  // Pavement, bicycle with a flower basket that changes.
  ctx.fillStyle = '#d6c7b2';
  ctx.fillRect(0, 500, PANEL_W, 60);
  speckles(ctx, 113, 60, 506, 554, ['#c4b096', '#e5d8c3', '#b3a184']);
  circle(ctx, 408, 486, 34, null, '#334155');
  circle(ctx, 540, 486, 34, null, '#334155');
  line(ctx, 408, 486, 470, 430, '#b91c1c', 7);
  line(ctx, 470, 430, 540, 486, '#b91c1c', 7);
  line(ctx, 470, 430, 462, 486, '#b91c1c', 7);
  line(ctx, 462, 486, 408, 486, '#b91c1c', 6);
  line(ctx, 462, 486, 540, 486, '#b91c1c', 6);
  line(ctx, 540, 486, 528, 424, '#334155', 6);
  line(ctx, 510, 420, 546, 420, '#334155', 7);
  rr(ctx, 448, 412, 40, 14, 7, '#78350f');
  poly(ctx, [[438, 448], [502, 448], [492, 488], [448, 488]], '#b45309', '#7c2d12');
  const basketFlower = changed.has('basket') ? '#38bdf8' : '#f472b6';
  for (const [x, y] of [[452, 440], [470, 432], [488, 440], [461, 448], [480, 448]]) {
    for (let p = 0; p < 5; p += 1) {
      const angle = (p / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(angle) * 7, y + Math.sin(angle) * 7, 6, basketFlower);
    }
    circle(ctx, x, y, 4, '#fde047');
  }
  bush(ctx, 236, 492, 34, ['#22c55e', '#16a34a', '#4ade80'], '#f472b6');
  bush(ctx, 640, 496, 30, ['#22c55e', '#16a34a', '#4ade80'], '#fbbf24');
}

function plantPotSide(ctx, x, y) {
  poly(ctx, [[x - 20, y], [x + 20, y], [x + 14, y + 34], [x - 14, y + 34]], '#b45309');
  bush(ctx, x, y - 8, 26, ['#22c55e', '#16a34a', '#4ade80'], '#fb7185');
}

export function paintObservatory(ctx, changed) {
  sky(ctx, [[0, '#0b0620'], [0.5, '#2e1065'], [0.82, '#5b21b6'], [1, '#312e81']]);
  stars(ctx, 127, 170, 380);
  // Constellation with a star that can go out.
  const points = [[120, 130], [180, 90], [244, 122], [292, 76]];
  for (let i = 0; i < points.length - 1; i += 1) {
    line(ctx, points[i][0], points[i][1], points[i + 1][0], points[i + 1][1],
      'rgba(191,219,254,.6)', 2.4);
  }
  for (const [x, y] of points) {
    if (x === 180 && changed.has('constellation')) continue;
    glow(ctx, x, y, 26, 'rgba(255,244,190,.65)');
    circle(ctx, x, y, 6, '#fef9c3');
  }
  // Comet that can streak in.
  if (changed.has('comet')) {
    glow(ctx, 400, 80, 56, 'rgba(165,243,252,.75)');
    circle(ctx, 400, 80, 13, '#ecfeff');
    for (let i = 0; i < 4; i += 1) {
      line(ctx, 392, 86 + i * 5, 300 - i * 16, 128 + i * 10, 'rgba(103,232,249,.65)', 5 - i);
    }
  }
  // Ringed planet that can lose its ring.
  glow(ctx, 620, 110, 92, 'rgba(196,181,253,.5)');
  if (!changed.has('planet')) {
    ctx.save();
    ctx.translate(620, 110);
    ctx.rotate(-0.32);
    ctx.beginPath(); ctx.ellipse(0, 0, 86, 24, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 11; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 102, 30, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(244,114,182,.75)'; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
  }
  circle(ctx, 620, 110, 46, '#a78bfa');
  ellipse(ctx, 620, 96, 46, 13, '#c4b5fd');
  ellipse(ctx, 620, 122, 44, 12, '#8b5cf6');
  circle(ctx, 600, 104, 10, '#7c3aed');
  circle(ctx, 642, 126, 7, '#7c3aed');
  if (!changed.has('planet')) {
    ctx.save();
    ctx.translate(620, 110);
    ctx.rotate(-0.32);
    ctx.beginPath(); ctx.ellipse(0, 0, 86, 24, 0, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 11; ctx.stroke();
    ctx.restore();
  }
  // Moon whose phase changes.
  glow(ctx, 96, 210, 64, 'rgba(255,240,180,.45)');
  circle(ctx, 96, 210, 32, '#fef3c7');
  if (changed.has('moonphase')) circle(ctx, 114, 198, 28, '#241047');
  else { circle(ctx, 84, 198, 6, '#fde68a'); circle(ctx, 106, 224, 8, '#fde68a'); }
  // Hills and festival ground.
  ellipse(ctx, 120, 560, 360, 150, '#1e1b4b');
  ellipse(ctx, 660, 570, 380, 160, '#241547');
  ctx.fillStyle = '#2a1a52';
  ctx.fillRect(0, 492, PANEL_W, 68);
  speckles(ctx, 131, 70, 498, 554, ['#3b2566', '#21133f', '#4c2f82']);
  flagString(ctx, 300, 150, 640, 150, 42, ['#f472b6', '#fbbf24', '#2dd4bf', '#a78bfa'],
    changed.has('banner') ? 4 : -1, '#f8fafc');
  // Observatory dome and tower.
  rr(ctx, 176, 330, 210, 172, 14, '#e7e5e4');
  rr(ctx, 176, 330, 210, 172, 14, 'rgba(124,58,237,.14)');
  ctx.beginPath(); ctx.arc(281, 332, 112, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#7c3aed'; ctx.fill();
  ctx.beginPath(); ctx.arc(281, 332, 112, Math.PI * 1.15, Math.PI * 1.62);
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 10; ctx.stroke();
  rr(ctx, 322, 238, 54, 96, 10, '#1e1b4b');
  // Telescope poking from the dome slit; its lens changes colour.
  ctx.save();
  ctx.translate(360, 360);
  ctx.rotate(-0.62);
  rr(ctx, -118, -21, 236, 42, 20, '#f59e0b', '#92400e');
  rr(ctx, 74, -27, 48, 54, 14, changed.has('telescope') ? '#f472b6' : '#38bdf8', '#92400e');
  circle(ctx, 98, 0, 17, changed.has('telescope') ? '#fbcfe8' : '#bae6fd');
  rr(ctx, -140, -13, 30, 26, 9, '#92400e');
  ctx.restore();
  line(ctx, 330, 402, 296, 492, '#475569', 10);
  line(ctx, 330, 402, 368, 492, '#475569', 10);
  line(ctx, 330, 402, 330, 492, '#64748b', 9);
  circle(ctx, 330, 402, 15, '#334155');
  // Tower door, windows and the astronomer's hat on a post.
  rr(ctx, 248, 420, 58, 82, 26, '#5b21b6');
  circle(ctx, 294, 464, 6, '#fbbf24');
  rr(ctx, 202, 366, 34, 42, 14, '#fde047', '#7c2d12');
  rr(ctx, 330, 440, 34, 42, 14, '#fde047', '#7c2d12');
  line(ctx, 250, 502, 250, 462, '#78350f', 8);
  poly(ctx, [[250, 392], [288, 462], [212, 462]], '#312e81', '#fbbf24');
  ellipse(ctx, 250, 464, 52, 13, '#312e81');
  text(ctx, '☾', 250, 438, 30, '#fde047');
  if (!changed.has('hat')) text(ctx, '★', 232, 420, 24, '#fde047');
  text(ctx, '★', 268, 446, 20, '#f9a8d4');
  // Rocket ride; its window can light up.
  poly(ctx, [[612, 252], [656, 330], [656, 452], [568, 452], [568, 330]], '#f8fafc', '#94a3b8');
  poly(ctx, [[612, 252], [640, 306], [584, 306]], '#dc2626');
  poly(ctx, [[568, 392], [522, 466], [568, 466]], '#dc2626');
  poly(ctx, [[656, 392], [702, 466], [656, 466]], '#dc2626');
  circle(ctx, 612, 360, 27, changed.has('rocket') ? '#fde047' : '#bae6fd', '#64748b');
  if (changed.has('rocket')) glow(ctx, 612, 360, 58, 'rgba(255,230,120,.75)');
  circle(ctx, 604, 352, 8, 'rgba(255,255,255,.75)');
  rr(ctx, 584, 420, 56, 16, 8, '#38bdf8');
  text(ctx, 'M-1', 612, 462, 20, '#7c2d12');
  // Star chart easel; its symbol changes.
  line(ctx, 486, 502, 520, 424, '#78350f', 8);
  line(ctx, 554, 502, 520, 424, '#78350f', 8);
  rr(ctx, 472, 424, 96, 92, 10, '#fef3c7', '#92400e');
  const chartPoints = [[492, 492], [512, 462], [536, 480], [548, 448]];
  for (let i = 0; i < chartPoints.length - 1; i += 1) {
    line(ctx, chartPoints[i][0], chartPoints[i][1], chartPoints[i + 1][0], chartPoints[i + 1][1],
      '#7c3aed', 2.4);
  }
  for (const [x, y] of chartPoints) circle(ctx, x, y, 4, '#b45309');
  text(ctx, changed.has('chart') ? '☾' : '★', 520, 442, 30, '#b91c1c');
  // Ground lanterns; one can vanish.
  lantern(ctx, 96, 470, 27, '#fbbf24');
  lantern(ctx, 420, 486, 23, '#fb7185');
  if (!changed.has('groundlantern')) lantern(ctx, 668, 470, 27, '#2dd4bf');
  pine(ctx, 52, 500, 1.05, ['#1e1b4b', '#312e81', '#3730a3']);
  pine(ctx, 724, 504, 1.1, ['#1e1b4b', '#312e81', '#3730a3']);
  moth(ctx, 452, 286, 0.9, '#c4b5fd', '#f59e0b');
  cat(ctx, 150, 500, 0.8, '#111827', true);
}
