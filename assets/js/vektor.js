const b = $("#bm").getContext("2d");
b.fillStyle = "#06142f";
b.fillRect(0, 0, 48, 48);
b.fillStyle = "#f4f4f4";
b.fill(new Path2D("M4 29.12L23.96 23.86V18.89H44L30.8 24.11V29.12Z"));
$("#z").oninput = (e) => {
  all(".zz").forEach((el) => {
    el.style.transformOrigin = "78% 45%";
    el.style.transform = `scale(${e.target.value})`;
  });
  $("#zv").textContent = (+e.target.value).toFixed(1) + "×";
};
const pts = [
    [60, 300],
    [170, 40],
    [420, 380],
    [540, 90],
  ],
  hs = all(".h"),
  v = $("#v");
function curve() {
  const [a, b, d, e] = pts;
  $("#cur").setAttribute("d", `M${a}C${b} ${d} ${e}`);
  $("#hl").setAttribute("d", `M${a}L${b}M${d}L${e}`);
  hs.forEach((h, i) => {
    h.setAttribute("cx", pts[i][0]);
    h.setAttribute("cy", pts[i][1]);
  });
}
hs.forEach((h, i) => {
  h.onpointerdown = (e) => h.setPointerCapture(e.pointerId);
  h.onpointermove = (e) => {
    if (!h.hasPointerCapture(e.pointerId)) return;
    const r = v.getBoundingClientRect();
    pts[i] = [
      Math.round(((e.clientX - r.left) / r.width) * 600),
      Math.round(((e.clientY - r.top) / r.height) * 400),
    ];
    curve();
  };
});
curve();
