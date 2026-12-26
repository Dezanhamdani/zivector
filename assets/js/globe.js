const g = $("#globe"),
  c = g.getContext("2d"),
  K = Math.PI / 180;
let lon = 100,
  lat = 12,
  goal = null,
  drag = null,
  sel = 0,
  S = 0;
const vec = (a, b) => [
  Math.cos(b * K) * Math.sin(a * K),
  Math.sin(b * K),
  Math.cos(b * K) * Math.cos(a * K),
];
function pr([x, y, z]) {
  const a = lon * K,
    b = lat * K,
    X = x * Math.cos(a) - z * Math.sin(a),
    Z = x * Math.sin(a) + z * Math.cos(a);
  return [
    X,
    y * Math.cos(b) - Z * Math.sin(b),
    y * Math.sin(b) + Z * Math.cos(b),
  ];
}
const dots = PETA.map((d) => vec(...d)),
  pins = C.map((p) => vec(p[1], p[2]));
function frame(t) {
  const s = g.clientWidth,
    dpr = devicePixelRatio || 1;
  if (s !== S) {
    S = s;
    g.width = g.height = s * dpr;
  }
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, s, s);
  const m = s / 2,
    R = s * 0.4,
    P = (v) => [m + v[0] * R, m - v[1] * R];
  if (goal) {
    const d = ((goal[0] - lon + 540) % 360) - 180;
    lon += d * 0.06;
    lat += (goal[1] - lat) * 0.06;
  } else if (!drag && !calm) lon += 0.12;
  let q = c.createRadialGradient(m, m, R * 0.8, m, m, R * 1.25);
  q.addColorStop(0, "#0055ff55");
  q.addColorStop(1, "#0055ff00");
  c.fillStyle = q;
  c.fillRect(0, 0, s, s);
  q = c.createRadialGradient(m - R * 0.4, m - R * 0.4, 0, m, m, R);
  q.addColorStop(0, "#12337a");
  q.addColorStop(1, "#030a1e");
  c.fillStyle = q;
  c.beginPath();
  c.arc(m, m, R, 0, 7);
  c.fill();
  for (const d of dots) {
    const v = pr(d);
    if (v[2] > 0) {
      c.fillStyle = `rgba(126,176,255,${0.2 + v[2] * 0.7})`;
      const [x, y] = P(v);
      c.fillRect(x - 1, y - 1, 2, 2);
    }
  }
  const h = pins[0];
  pins.slice(1).forEach((p, i) => {
    const on = sel == 0 || sel == i + 1;
    let prev = null;
    const pulse = (t / 2600 + i * 0.17) % 1;
    for (let j = 0; j <= 40; j++) {
      const f = j / 40;
      let v = h.map((n, k) => n * (1 - f) + p[k] * f);
      const L = Math.hypot(...v),
        up = 1 + Math.sin(f * Math.PI) * 0.22;
      v = pr(v.map((n) => (n / L) * up));
      const pt = v[2] > 0 ? P(v) : null;
      if (pt && prev) {
        c.strokeStyle = !on
          ? "#ffffff12"
          : Math.abs(f - pulse) < 0.08
            ? "#fff"
            : "#2f7bffaa";
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(...prev);
        c.lineTo(...pt);
        c.stroke();
      }
      prev = pt;
    }
  });
  pins.forEach((p, i) => {
    const v = pr(p);
    if (v[2] < 0) return;
    const [x, y] = P(v),
      w = calm ? 0 : (t / 900 + i * 0.3) % 1;
    c.strokeStyle = `rgba(255,255,255,${1 - w})`;
    c.beginPath();
    c.arc(x, y, 3 + w * 12, 0, 7);
    c.stroke();
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(x, y, i ? 3.5 : 6, 0, 7);
    c.fill();
    if (sel == i && (i || goal)) {
      c.font = "800 14px Manrope,sans-serif";
      c.fillText(C[i][0], x + 12, y - 8);
    }
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
g.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY];
  goal = null;
  g.setPointerCapture(e.pointerId);
};
g.onpointermove = (e) => {
  if (!drag) return;
  lon -= (e.clientX - drag[0]) * 0.35;
  lat = Math.max(-60, Math.min(60, lat + (e.clientY - drag[1]) * 0.25));
  drag = [e.clientX, e.clientY];
};
g.onpointerup = g.onpointercancel = () => (drag = null);
const press = (i) =>
  all("#chips button").forEach((b, j) =>
    b.setAttribute("aria-pressed", i == j),
  );
["Semua", ...C.slice(1).map((p) => p[0])].forEach((n, i) => {
  const b = document.createElement("button");
  b.textContent = n;
  b.onclick = () => {
    sel = i;
    goal = i ? [C[i][1], C[i][2]] : null;
    press(i);
  };
  $("#chips").append(b);
});
press(0);
