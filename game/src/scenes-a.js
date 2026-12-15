// Scenes one to three, painted in code: Lantern Row, Harbor Dawn and the Glass Garden.
// Each painter receives the set of difference ids that are "changed" in the right panel;
// the left panel is painted with an empty set, so the pair can never drift apart.
import {
  PANEL_W, PANEL_H, sky, rr, circle, ellipse, poly, line, text, glow, stars,
  speckles, lantern, cat, moth, bush, cloud, flagString, rng,
} from './paint.js';

function shopper(ctx, x, y, coat, skin, hat) {
  ellipse(ctx, x, y + 58, 26, 34, coat);
  circle(ctx, x, y, 17, skin);
  ellipse(ctx, x, y - 13, 24, 8, hat);
  rr(ctx, x - 13, y - 30, 26, 19, 6, hat);
  circle(ctx, x - 6, y + 1, 2.4, '#2b1a12');
  circle(ctx, x + 6, y + 1, 2.4, '#2b1a12');
  ctx.beginPath(); ctx.arc(x, y + 6, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2.4; ctx.stroke();
  line(ctx, x - 22, y + 38, x - 38, y + 66, coat, 11);
  line(ctx, x + 22, y + 38, x + 36, y + 60, coat, 11);
  rr(ctx, x + 28, y + 56, 24, 28, 5, '#b45309');
  circle(ctx, x + 40, y + 54, 8, '#f59e0b');
}

function jar(ctx, x, y, body, lid) {
  rr(ctx, x - 17, y - 26, 34, 52, 10, body, 'rgba(70,35,10,.45)');
  rr(ctx, x - 13, y - 36, 26, 12, 4, lid);
  ellipse(ctx, x - 7, y - 8, 5, 14, 'rgba(255,255,255,.5)');
  circle(ctx, x + 4, y + 10, 5, 'rgba(255,255,255,.45)');
}

export function paintMarket(ctx, changed) {
  sky(ctx, [[0, '#1e1b4b'], [0.45, '#4c1d95'], [0.75, '#9d4edd'], [1, '#3b1d5e']]);
  stars(ctx, 11, 90, 230);
  // Moon: a crescent on the left, full on the right.
  glow(ctx, 672, 72, 74, 'rgba(255,240,180,.5)');
  circle(ctx, 672, 72, 34, '#fef3c7');
  if (!changed.has('moon')) circle(ctx, 690, 60, 30, '#2a2160');
  else { circle(ctx, 660, 62, 6, '#fde68a'); circle(ctx, 684, 84, 8, '#fde68a'); }
  // Rooftops and lit windows behind the stalls.
  poly(ctx, [[0, 300], [0, 190], [90, 150], [180, 190], [180, 300]], '#2e1065');
  poly(ctx, [[560, 300], [560, 180], [660, 140], [760, 185], [760, 300]], '#2e1065');
  poly(ctx, [[180, 300], [180, 215], [380, 175], [560, 215], [560, 300]], '#3b1470');
  const random = rng(23);
  for (let i = 0; i < 26; i += 1) {
    rr(ctx, 18 + random() * 720, 205 + random() * 78, 13, 17, 3,
      random() > 0.35 ? '#fbbf24' : '#5b21b6');
  }
  flagString(ctx, 46, 92, 714, 92, 56, ['#f472b6', '#fbbf24', '#2dd4bf', '#a78bfa', '#fb7185'],
    changed.has('flag') ? 4 : -1, '#38bdf8');
  // Hanging lanterns; the big one at left is the first difference.
  line(ctx, 148, 0, 148, 76, '#1f1235', 4);
  lantern(ctx, 148, 118, 40, changed.has('lantern') ? '#e879f9' : '#fbbf24');
  line(ctx, 318, 0, 318, 52, '#1f1235', 3);
  lantern(ctx, 318, 84, 27, '#fb7185');
  line(ctx, 512, 0, 512, 46, '#1f1235', 3);
  lantern(ctx, 512, 76, 25, '#2dd4bf');
  line(ctx, 612, 0, 612, 108, '#1f1235', 3);
  lantern(ctx, 612, 140, 28, '#f97316');
  // Ground: cobbled market square.
  ctx.fillStyle = '#4a2a6b';
  ctx.fillRect(0, 470, PANEL_W, PANEL_H - 470);
  speckles(ctx, 31, 90, 478, 552, ['#5b3a7d', '#3d2260', '#6d4a8f']);
  ellipse(ctx, 380, 528, 330, 30, 'rgba(255,190,90,.13)');
  // Left stall: striped awning, spice jars, hanging herbs.
  poly(ctx, [[36, 268], [70, 218], [330, 218], [356, 268]], '#b91c1c');
  for (let i = 0; i < 6; i += 1) {
    poly(ctx, [[62 + i * 46, 268], [84 + i * 46, 220], [106 + i * 46, 220], [96 + i * 46, 268]],
      i % 2 ? '#fef3c7' : '#dc2626');
  }
  for (let i = 0; i < 9; i += 1) circle(ctx, 52 + i * 37, 270, 13, i % 2 ? '#fef3c7' : '#dc2626');
  rr(ctx, 56, 268, 14, 220, 5, '#6b3410');
  rr(ctx, 322, 268, 14, 220, 5, '#6b3410');
  rr(ctx, 44, 398, 304, 26, 8, '#92400e', '#5f2a08');
  rr(ctx, 58, 424, 276, 66, 8, '#78350f');
  for (let i = 0; i < 5; i += 1) line(ctx, 92 + i * 56, 428, 92 + i * 56, 486, 'rgba(0,0,0,.28)', 4);
  jar(ctx, 104, 372, '#f59e0b', '#7c2d12');
  jar(ctx, 152, 372, '#dc2626', '#7c2d12');
  jar(ctx, 196, 372, '#16a34a', '#7c2d12');
  if (!changed.has('jars')) jar(ctx, 238, 372, '#7c3aed', '#7c2d12');
  jar(ctx, 284, 372, '#0891b2', '#7c2d12');
  for (let i = 0; i < 4; i += 1) {
    line(ctx, 96 + i * 62, 282, 96 + i * 62, 306, '#365314', 3);
    bush(ctx, 96 + i * 62, 322, 20, ['#16a34a', '#22c55e', '#15803d'], null);
  }
  text(ctx, 'SPICE & STAR', 196, 456, 21, '#fde68a');
  // Right stall: teal awning, bread and the numbered sign.
  poly(ctx, [[420, 268], [452, 218], [706, 218], [732, 268]], '#0f766e');
  for (let i = 0; i < 6; i += 1) {
    poly(ctx, [[446 + i * 44, 268], [466 + i * 44, 220], [488 + i * 44, 220], [478 + i * 44, 268]],
      i % 2 ? '#fef3c7' : '#14b8a6');
  }
  for (let i = 0; i < 9; i += 1) circle(ctx, 436 + i * 36, 270, 13, i % 2 ? '#fef3c7' : '#14b8a6');
  rr(ctx, 440, 268, 14, 220, 5, '#6b3410');
  rr(ctx, 700, 268, 14, 220, 5, '#6b3410');
  rr(ctx, 428, 398, 304, 26, 8, '#92400e', '#5f2a08');
  rr(ctx, 442, 424, 276, 66, 8, '#78350f');
  for (let i = 0; i < 5; i += 1) line(ctx, 476 + i * 56, 428, 476 + i * 56, 486, 'rgba(0,0,0,.28)', 4);
  for (let i = 0; i < 4; i += 1) {
    ellipse(ctx, 486 + i * 58, 382, 26, 16, '#d97706');
    line(ctx, 472 + i * 58, 374, 500 + i * 58, 374, '#92400e', 3);
  }
  rr(ctx, 566, 258, 92, 68, 12, '#fef3c7', '#92400e');
  text(ctx, 'STALL', 612, 276, 17, '#92400e');
  text(ctx, changed.has('sign') ? '9' : '7', 612, 306, 38, '#b91c1c');
  text(ctx, 'MOON BREAD', 500, 456, 20, '#99f6e4');
  if (changed.has('moth')) moth(ctx, 452, 238, 1.05, '#f9a8d4', '#7c3aed');
  moth(ctx, 238, 168, 0.72, '#fde68a', '#b45309');
  flagString(ctx, 30, 300, 730, 300, 30, ['#fbbf24', '#f472b6', '#2dd4bf'], -1, null);
  bush(ctx, 36, 516, 34, ['#14532d', '#166534', '#22c55e'], '#f472b6');
  bush(ctx, 724, 516, 34, ['#14532d', '#166534', '#22c55e'], '#fbbf24');
  shopper(ctx, 392, 392, '#7c3aed', '#f2c29b', '#f59e0b');
  shopper(ctx, 92, 452, '#0e7490', '#c68642', '#dc2626');
  // Crates, sacks and the cat whose tail drops.
  rr(ctx, 352, 462, 58, 44, 6, '#92400e', '#5f2a08');
  line(ctx, 352, 484, 410, 484, '#5f2a08', 4);
  ellipse(ctx, 676, 486, 34, 24, '#a16207');
  ellipse(ctx, 676, 466, 22, 14, '#ca8a04');
  cat(ctx, 548, 452, 1.12, '#2f2438', !changed.has('cat'));
}

function gull(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath(); ctx.arc(-16, 0, 17, Math.PI * 1.08, Math.PI * 1.72);
  ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(16, 0, 17, Math.PI * 1.28, Math.PI * 1.92);
  ctx.stroke();
  ellipse(ctx, 0, 2, 13, 7, '#f8fafc');
  circle(ctx, 13, -3, 6, '#f8fafc');
  poly(ctx, [[18, -4], [28, -1], [18, 2]], '#f59e0b');
  ctx.restore();
}

export function paintHarbor(ctx, changed) {
  sky(ctx, [[0, '#312e81'], [0.38, '#7c3aed'], [0.62, '#f472b6'], [0.78, '#fbbf24'], [1, '#fde68a']]);
  stars(ctx, 41, 46, 150, 'rgba(255,244,200,.65)');
  glow(ctx, 400, 352, 150, 'rgba(255,190,80,.55)');
  circle(ctx, 400, 352, 52, '#fef3c7');
  cloud(ctx, 150, 92, 1.15, 'rgba(255,214,224,.85)');
  cloud(ctx, 620, 150, 0.9, 'rgba(255,190,205,.8)');
  cloud(ctx, 430, 66, 0.75, 'rgba(221,214,254,.8)');
  gull(ctx, 250, 130, 1);
  gull(ctx, 330, 92, 0.75);
  if (!changed.has('gull')) gull(ctx, 560, 110, 1.1);
  gull(ctx, 664, 66, 0.7);
  // Lighthouse on its rocks; its lamp is a difference.
  poly(ctx, [[28, 392], [70, 330], [168, 330], [210, 392]], '#475569');
  poly(ctx, [[52, 392], [92, 348], [150, 348], [188, 392]], '#64748b');
  poly(ctx, [[88, 338], [98, 168], [140, 168], [150, 338]], '#f8fafc');
  poly(ctx, [[94, 286], [97, 238], [141, 238], [144, 286]], '#dc2626');
  poly(ctx, [[99, 196], [101, 168], [137, 168], [139, 196]], '#dc2626');
  rr(ctx, 90, 150, 58, 20, 6, '#1e293b');
  if (!changed.has('lamp')) {
    glow(ctx, 118, 128, 86, 'rgba(255,230,140,.75)');
    poly(ctx, [[132, 118], [330, 78], [330, 168], [132, 140]], 'rgba(254,240,138,.30)');
  }
  rr(ctx, 98, 104, 40, 48, 8, changed.has('lamp') ? '#334155' : '#fde047', '#1e293b');
  line(ctx, 118, 104, 118, 152, '#1e293b', 4);
  poly(ctx, [[92, 104], [118, 76], [144, 104]], '#b91c1c');
  rr(ctx, 108, 300, 22, 38, 9, '#7c2d12');
  // Cottages along the quay, one window is a difference.
  for (const [x, wall, roof] of [[196, '#fef3c7', '#b45309'], [286, '#fce7f3', '#9d174d']]) {
    rr(ctx, x, 300, 84, 88, 6, wall);
    poly(ctx, [[x - 8, 302], [x + 42, 262], [x + 92, 302]], roof);
    rr(ctx, x + 12, 322, 20, 24, 4, '#fbbf24', '#92400e');
    rr(ctx, x + 52, 322, 20, 24, 4, '#fbbf24', '#92400e');
    rr(ctx, x + 32, 348, 22, 40, 8, '#7c2d12');
  }
  rr(ctx, 196, 318, 28, 26, 4, changed.has('window') ? '#fde047' : '#334155', '#92400e');
  if (changed.has('window')) glow(ctx, 210, 330, 42, 'rgba(255,220,100,.65)');
  // Sea with dawn sparkle.
  const sea = ctx.createLinearGradient(0, 388, 0, PANEL_H);
  sea.addColorStop(0, '#0e7490');
  sea.addColorStop(1, '#164e63');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 388, PANEL_W, PANEL_H - 388);
  const random = rng(53);
  for (let i = 0; i < 70; i += 1) {
    const y = 398 + random() * 148;
    const w = 14 + random() * 42;
    line(ctx, random() * PANEL_W, y, random() * PANEL_W + w, y,
      random() > 0.5 ? 'rgba(254,243,199,.55)' : 'rgba(165,243,252,.45)', 3);
  }
  for (let i = 0; i < 12; i += 1) {
    line(ctx, 356 + random() * 88, 402 + i * 13, 404 + random() * 70, 402 + i * 13,
      'rgba(253,224,71,.8)', 4);
  }
  // The big fishing boat: striped sail and painted number are differences.
  line(ctx, 372, 168, 372, 398, '#5f2a08', 7);
  poly(ctx, [[380, 178], [380, 356], [500, 356]], '#fff7ed', 'rgba(124,45,18,.4)');
  poly(ctx, [[380, 226], [452, 356], [380, 356]], changed.has('sail') ? '#14b8a6' : '#dc2626');
  poly(ctx, [[364, 196], [364, 356], [276, 356]], '#fef3c7', 'rgba(124,45,18,.4)');
  poly(ctx, [[364, 262], [364, 356], [318, 356]], '#f59e0b');
  poly(ctx, [[372, 168], [408, 180], [372, 194]], '#dc2626');
  poly(ctx, [[258, 386], [520, 386], [478, 442], [302, 442]], '#0f766e', '#134e4a');
  rr(ctx, 258, 372, 262, 20, 8, '#92400e');
  text(ctx, changed.has('boatnum') ? '12' : '21', 438, 414, 34, '#fef3c7');
  text(ctx, 'GULLWING', 356, 414, 18, '#ccfbf1');
  circle(ctx, 292, 414, 13, '#f8fafc', '#dc2626');
  circle(ctx, 292, 414, 6, '#dc2626');
  // Small rowboat, buoy and harbour flag.
  poly(ctx, [[560, 452], [700, 452], [668, 488], [588, 488]], '#b45309', '#7c2d12');
  rr(ctx, 556, 440, 148, 16, 7, '#92400e');
  line(ctx, 604, 440, 560, 492, '#d6a05a', 6);
  ellipse(ctx, 648, 446, 30, 12, 'rgba(255,255,255,.35)');
  poly(ctx, [[630, 428], [648, 392], [666, 428]], changed.has('buoy') ? '#22c55e' : '#ef4444');
  rr(ctx, 626, 424, 44, 14, 6, '#f8fafc');
  circle(ctx, 648, 388, 7, '#fde047');
  line(ctx, 690, 150, 690, 392, '#5f2a08', 6);
  poly(ctx, [[690, 190], [742, 210], [690, 232]], changed.has('harborflag') ? '#38bdf8' : '#f59e0b', 'rgba(90,40,5,.4)');
  // Quay, crates and the rope coil.
  ctx.fillStyle = '#78716c';
  ctx.fillRect(0, 492, PANEL_W, 68);
  speckles(ctx, 61, 60, 498, 552, ['#8a8178', '#655d55', '#9c948a']);
  rr(ctx, 96, 462, 56, 44, 6, '#92400e', '#5f2a08');
  rr(ctx, 160, 476, 46, 34, 6, '#b45309', '#7c2d12');
  if (!changed.has('rope')) {
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(292, 462 + i * 7, 34 - i * 6, 13 - i * 2, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#d6a05a';
      ctx.lineWidth = 6;
      ctx.stroke();
    }
  }
  cat(ctx, 520, 486, 0.82, '#78350f', true);
}

function plantPot(ctx, x, y, scale, pot, flower) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  poly(ctx, [[-26, 0], [26, 0], [19, 44], [-19, 44]], pot);
  rr(ctx, -29, -10, 58, 14, 5, pot);
  for (let i = -2; i <= 2; i += 1) {
    line(ctx, 0, -8, i * 15, -44 - Math.abs(i) * -6, '#15803d', 4);
    ellipse(ctx, i * 17, -48 + Math.abs(i) * 7, 15, 8, i % 2 ? '#22c55e' : '#16a34a', i * 0.5);
  }
  if (flower) {
    for (let i = -1; i <= 1; i += 1) {
      for (let p = 0; p < 5; p += 1) {
        const angle = (p / 5) * Math.PI * 2;
        circle(ctx, i * 22 + Math.cos(angle) * 8, -62 + Math.sin(angle) * 8, 7, flower);
      }
      circle(ctx, i * 22, -62, 5, '#fde047');
    }
  }
  ctx.restore();
}

export function paintGreenhouse(ctx, changed) {
  sky(ctx, [[0, '#bae6fd'], [0.55, '#d9f99d'], [1, '#65a30d']]);
  glow(ctx, 668, 74, 110, 'rgba(255,240,160,.8)');
  circle(ctx, 668, 74, 38, '#fef08a');
  cloud(ctx, 130, 70, 0.9, 'rgba(255,255,255,.9)');
  cloud(ctx, 520, 52, 0.7, 'rgba(255,255,255,.85)');
  // Glasshouse frame and panes; one pane catches the sun.
  ctx.fillStyle = 'rgba(224,242,254,.55)';
  poly(ctx, [[70, 500], [70, 210], [380, 66], [690, 210], [690, 500]], 'rgba(224,242,254,.5)');
  if (changed.has('pane')) poly(ctx, [[196, 268], [250, 150], [304, 268]], 'rgba(253,224,71,.75)');
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 7;
  for (const x of [70, 174, 278, 380, 482, 586, 690]) line(ctx, x, 500, x, x === 380 ? 66 : 210, '#166534', 6);
  line(ctx, 70, 210, 380, 66, '#166534', 8);
  line(ctx, 380, 66, 690, 210, '#166534', 8);
  line(ctx, 70, 332, 690, 332, '#166534', 5);
  line(ctx, 70, 500, 690, 500, '#14532d', 9);
  line(ctx, 174, 210, 278, 96, '#166534', 4);
  line(ctx, 586, 210, 482, 96, '#166534', 4);
  // Clock in the gable; its hands jump.
  circle(ctx, 380, 96, 36, '#fff7ed', '#166534');
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    circle(ctx, 380 + Math.sin(angle) * 28, 96 - Math.cos(angle) * 28, 2.6, '#166534');
  }
  line(ctx, 380, 96, 380, 74, '#14532d', 5);
  line(ctx, 380, 96, changed.has('clock') ? 402 : 362, changed.has('clock') ? 108 : 108, '#b91c1c', 5);
  circle(ctx, 380, 96, 5, '#b91c1c');
  // Back shelf of plants and hanging baskets.
  rr(ctx, 96, 330, 568, 16, 7, '#92400e');
  plantPot(ctx, 150, 286, 0.82, '#b45309', '#f472b6');
  plantPot(ctx, 262, 286, 0.72, '#0f766e', null);
  plantPot(ctx, 500, 286, 0.8, '#7c3aed', '#fbbf24');
  plantPot(ctx, 612, 286, 0.7, '#b91c1c', null);
  for (const x of [196, 380, 564]) {
    line(ctx, x, 150, x, 196, '#365314', 3);
    poly(ctx, [[x - 34, 196], [x + 34, 196], [x + 22, 228], [x - 22, 228]], '#92400e');
    bush(ctx, x, 192, 34, ['#22c55e', '#16a34a', '#4ade80'], '#f472b6');
  }
  if (changed.has('butterfly')) moth(ctx, 540, 210, 1.05, '#38bdf8', '#1e3a8a');
  moth(ctx, 150, 168, 0.7, '#fbbf24', '#92400e');
  // Monstera at right; a new leaf unfurls.
  rr(ctx, 596, 430, 92, 76, 12, '#9a3412');
  rr(ctx, 588, 416, 108, 20, 8, '#c2410c');
  for (const [x, y, r, a] of [[606, 360, 42, -0.6], [676, 352, 46, 0.55], [642, 300, 40, 0], [592, 300, 34, -0.9]]) {
    line(ctx, 642, 424, x, y + 24, '#15803d', 6);
    ellipse(ctx, x, y, r, r * 0.62, '#16a34a', a);
    ellipse(ctx, x - 8, y - 8, r * 0.55, r * 0.3, '#22c55e', a);
  }
  if (changed.has('leaf')) {
    line(ctx, 642, 424, 640, 318, '#15803d', 6);
    ellipse(ctx, 640, 300, 34, 52, '#4ade80', 0.15);
    line(ctx, 640, 252, 640, 348, '#15803d', 4);
  }
  // Front bench: the colour-changing flower, pots and tools.
  rr(ctx, 70, 486, 620, 20, 8, '#78350f');
  rr(ctx, 96, 506, 18, 44, 6, '#5f2a08');
  rr(ctx, 646, 506, 18, 44, 6, '#5f2a08');
  plantPot(ctx, 168, 428, 1.25, '#b91c1c', changed.has('flower') ? '#38bdf8' : '#f472b6');
  if (!changed.has('pot')) plantPot(ctx, 268, 452, 0.78, '#0f766e', '#fbbf24');
  plantPot(ctx, 356, 438, 0.95, '#7c3aed', '#fb7185');
  // Watering can; its colour turns.
  const canColor = changed.has('can') ? '#f59e0b' : '#0891b2';
  rr(ctx, 574, 424, 76, 52, 14, canColor, 'rgba(20,50,60,.4)');
  poly(ctx, [[574, 448], [528, 414], [542, 402], [580, 430]], canColor);
  circle(ctx, 534, 406, 13, canColor);
  ctx.beginPath(); ctx.arc(650, 450, 24, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = canColor; ctx.lineWidth = 9; ctx.stroke();
  line(ctx, 588, 424, 588, 404, canColor, 8);
  line(ctx, 636, 424, 636, 404, canColor, 8);
  line(ctx, 588, 404, 636, 404, canColor, 8);
  // Pond corner and the frog who may or may not be home.
  ellipse(ctx, 452, 514, 118, 34, '#38bdf8');
  ellipse(ctx, 420, 508, 70, 20, '#7dd3fc');
  ellipse(ctx, 398, 512, 30, 12, '#22c55e');
  ellipse(ctx, 506, 520, 36, 13, '#16a34a');
  circle(ctx, 506, 512, 9, '#f472b6');
  if (changed.has('frog')) {
    ellipse(ctx, 452, 486, 30, 22, '#22c55e');
    circle(ctx, 438, 466, 10, '#22c55e');
    circle(ctx, 466, 466, 10, '#22c55e');
    circle(ctx, 438, 464, 5, '#fef9c3');
    circle(ctx, 466, 464, 5, '#fef9c3');
    circle(ctx, 438, 465, 2.4, '#14532d');
    circle(ctx, 466, 465, 2.4, '#14532d');
    ctx.beginPath(); ctx.arc(452, 484, 14, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#14532d'; ctx.lineWidth = 3; ctx.stroke();
    ellipse(ctx, 452, 494, 16, 10, '#dcfce7');
    circle(ctx, 430, 484, 6, '#f9a8d4');
    circle(ctx, 474, 484, 6, '#f9a8d4');
  }
  bush(ctx, 84, 452, 42, ['#16a34a', '#22c55e', '#15803d'], '#ef4444');
  bush(ctx, 716, 462, 38, ['#16a34a', '#4ade80', '#15803d'], '#fbbf24');
  speckles(ctx, 71, 50, 516, 554, ['#65a30d', '#4d7c0f', '#84cc16']);
}
