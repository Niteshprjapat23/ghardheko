// Generates illustrated "property" scenes as CSS background-image values.
// Used for sample data so the site never depends on remote image links.
export function scene(a, b, k = 0) {
  k = Number(k) || 0;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="400" fill="url(#g)"/><circle cx="500" cy="80" r="38" fill="#fff" opacity=".55"/>`;
  const bl = [
    [60, 130, 150, 270, '#f4e6d3'],
    [220, 70, 170, 330, '#fff'],
    [400, 150, 140, 250, '#e9d5bd']
  ];
  if (k % 3 === 1) {
    bl[0] = [40, 180, 200, 220, '#fff'];
    bl[1] = [270, 120, 150, 280, '#f4e6d3'];
  }
  if (k % 3 === 2) {
    bl[1] = [200, 200, 260, 200, '#fff'];
    bl[0] = [30, 110, 140, 290, '#e9d5bd'];
    bl[2] = [480, 160, 100, 240, '#f4e6d3'];
  }
  bl.forEach(([x, y, w, hh, c]) => {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="12" fill="#0B1F3A" opacity=".85"/>`;
    for (let r = 0; r < Math.floor((hh - 30) / 50); r++) {
      for (let q = 0; q < Math.floor(w / 45); q++) {
        const lit = (r + q + k) % 3 === 0;
        s += `<rect x="${x + 12 + q * 45}" y="${y + 28 + r * 50}" width="28" height="32" rx="3" fill="${lit ? '#F97316' : '#7fb4d8'}" opacity="${lit ? 0.75 : 0.8}"/>`;
      }
    }
  });
  s += `<rect y="360" width="600" height="40" fill="#2f6b4a"/><rect y="352" width="600" height="14" fill="#0B1F3A" opacity=".25"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
}
