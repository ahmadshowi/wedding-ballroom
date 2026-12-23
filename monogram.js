// Crest of the couple: italic S & N inside two laurel branches. Uses the page font (Playfair Display); load it first.
// Draws in the current fillStyle/strokeStyle on a 1024 x 1024 design square; scale the context to resize.
export function drawMonogram(g, { ring = true } = {}) {
  const T = (t, x, y, size, w = 500) => { g.font = `italic ${w} ${size}px "Playfair Display", Georgia, serif`; g.fillText(t, x, y); };
  g.save(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineCap = 'round';
T('S', 338, 636, ring ? 360 : 470, 600); T('N', 694, 636, ring ? 340 : 445, 600); T('&', 506, 636, ring ? 236 : 310, 400);
  if (ring) {
    const leaf = (x, y, a, l, w) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * .3, -w, l * .75, -w * .8, l, 0); g.bezierCurveTo(l * .75, w * .55, l * .3, w * .6, 0, 0); g.fill(); g.restore(); };
    for (const s of [-1, 1]) { g.save(); g.translate(512, 512); g.scale(s, 1);
      const R = 418, A0 = Math.PI / 2 - .1, A1 = -Math.PI / 2 + .42;   // from the bottom, up the side, open at the top
      g.lineWidth = 7; g.beginPath(); g.arc(0, 0, R, A0 + .16, A1, true); g.stroke();
      for (let i = 0; i < 15; i++) { const u = i / 14, a = A0 - .06 + (A1 - A0) * u, x = Math.cos(a) * R, y = Math.sin(a) * R, l = 96 - 40 * u, t = a - Math.PI / 2; leaf(x, y, t + .62, l, 25 - 9 * u); leaf(x, y, t - .62, l * .92, 24 - 9 * u);
        if (i % 3 === 1) { const r = R + 46; g.beginPath(); g.arc(Math.cos(a - .06) * r, Math.sin(a - .06) * r, 9, 0, 7); g.fill(); } }
      leaf(Math.cos(A1) * R, Math.sin(A1) * R, A1 - Math.PI / 2, 66, 15); g.restore(); }
    // a small bow of lozenges where the branches cross, and one between their tips
    for (const [x, y, r] of [[512, 930, 20], [476, 930, 9], [548, 930, 9], [512, 118, 15], [512, 82, 7]]) { g.beginPath(); g.moveTo(x - r, y); g.lineTo(x, y - r * 1.25); g.lineTo(x + r, y); g.lineTo(x, y + r * 1.25); g.fill(); }
    g.lineWidth = 3; g.beginPath(); g.moveTo(330, 772); g.lineTo(480, 772); g.moveTo(544, 772); g.lineTo(694, 772); g.stroke(); g.beginPath(); g.arc(512, 772, 7, 0, 7); g.fill();
  }
  g.restore();
}
