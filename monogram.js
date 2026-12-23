// Monogram S & N as vector strokes (Didone italic with vertical stress, ball terminals). No font is used, so it looks the same
// on every device. Draws in the current fillStyle/strokeStyle on a 1024 x 1024 design square; scale the context to resize.
export function drawMonogram(g, { ring = true } = {}) {
  const bez = (p0, p1, p2, p3, n = 40) => { const out = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; out.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); } return out; };
  const path = segs => { let pts = [], cur = segs[0]; for (const s of segs.slice(1)) { const b = bez(cur, s[0], s[1], s[2]); pts = pts.concat(pts.length ? b.slice(1) : b); cur = s[2]; } return pts; };
  const xf = (pts, ox, oy, k, slant = .2, h = 420) => pts.map(([x, y]) => [ox + (x + (h - y) * slant) * k, oy + y * k]);
  // stroke with width from tangent direction: vertical runs thick, horizontal runs hairline
  const stroke = (pts, thin, thick, pw = 1.6) => { const L = [], R = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], th = Math.atan2(b[1] - a[1], b[0] - a[0]), w = (thin + (thick - thin) * Math.abs(Math.sin(th - .2)) ** pw) / 2, nx = -Math.sin(th), ny = Math.cos(th); L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); R.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); }
    g.beginPath(); g.moveTo(...L[0]); L.forEach(p => g.lineTo(...p)); for (let i = R.length - 1; i >= 0; i--) g.lineTo(...R[i]); g.closePath(); g.fill(); };
  const ball = (p, r) => { g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); };
  const poly = pts => { g.beginPath(); g.moveTo(...pts[0]); pts.forEach(p => g.lineTo(...p)); g.closePath(); g.fill(); };
  const k = .78, oyy = 512 - 420 * k / 2 + 10;
  // S
  { const ox = 175, s = xf(path([[222, 78], [[205, 12], [70, -4], [52, 92]], [[36, 182], [226, 214], [228, 312]], [[232, 424], [46, 436], [22, 336]]]), ox, oyy, k); stroke(s, 7, 52); ball(s[0], 21); ball(s[s.length - 1], 22); }
  // N: hairline stems, heavy diagonal, bracketed hairline serifs
  { const ox = 590, P = pts => xf(pts, ox, oyy, k); const sw = 52, hl = 8;
    poly(P([[22, 0], [22 + hl, 0], [22 + hl, 420], [22, 420]])); poly(P([[262, 0], [262 + hl, 0], [262 + hl, 420], [262, 420]]));
    poly(P([[14, 0], [14 + sw, 0], [270, 420], [270 - sw, 420]]));
    for (const [x0, x1, y] of [[-14, 56, 0], [236, 300, 0], [-14, 66, 420]]) { poly(P([[x0, y - (y ? 6 : 0)], [x1, y - (y ? 6 : 0)], [x1, y + (y ? 0 : 6)], [x0, y + (y ? 0 : 6)]])); } }
  // ampersand, smaller and lighter
  { const ox = 455, oy2 = 512 - 10, k2 = .62, s = xf(path([[166, 264], [[112, 196], [18, 120], [30, 60]], [[40, 2], [122, 6], [112, 62]], [[104, 112], [-2, 150], [14, 214]], [[30, 284], [136, 276], [154, 172]]]), ox, oy2, k2, .2, 260); stroke(s, 4, 24); ball(s[s.length - 1], 9); }
  if (ring) {   // frame: double ring with four small lozenges
  g.lineWidth = 12; g.beginPath(); g.arc(512, 512, 476, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(512, 512, 446, 0, 7); g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, x = 512 + Math.cos(a) * 461, y = 512 + Math.sin(a) * 461; g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x, y - 16); g.lineTo(x + 16, y); g.lineTo(x, y + 16); g.fill(); } }
}
