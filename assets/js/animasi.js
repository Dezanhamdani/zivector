$("#mq").textContent =
  "Web  ✦  Aplikasi mobile  ✦  UI/UX  ✦  Desain  ✦  Fasilitator IT  ✦  ".repeat(
    6,
  );
const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 },
);
all(".r").forEach((e) => io.observe(e));
all(".tilt").forEach((el) => {
  el.onpointermove = (e) => {
    if (calm || e.pointerType != "mouse") return;
    const r = el.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", x * 100 + "%");
    el.style.setProperty("--y", y * 100 + "%");
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg)`;
  };
  el.onpointerleave = () => (el.style.transform = "");
});
function scroll() {
  $("#bar").style.width =
    (scrollY / (document.body.scrollHeight - innerHeight)) * 100 + "%";
  const s = $(".steps").getBoundingClientRect(),
    y = innerHeight * 0.65;
  $("#fill").style.height = Math.max(0, Math.min(s.height, y - s.top)) + "px";
  all(".step").forEach((e) =>
    e.classList.toggle("on", e.getBoundingClientRect().top < y),
  );
}
addEventListener("scroll", scroll, { passive: true });
scroll();
let n = 0;
all("h1>span").forEach((line) => {
  const walk = (el) =>
    [...el.childNodes].forEach((t) => {
      if (t.nodeType != 3) return walk(t);
      t.replaceWith(
        ...[...t.textContent].map((ch) => {
          if (ch == " ") return ch;
          const m = document.createElement("em");
          m.textContent = ch;
          m.style.animationDelay = calm ? "0s" : `${0.2 + n++ * 0.06}s, 2.6s`;
          return m;
        }),
      );
    });
  walk(line);
});
setInterval(() => {
  if (scrollY < 500 && !document.hidden)
    $("h1")
      .getAnimations({ subtree: true })
      .forEach((a) => {
        if (a.animationName != "glow") {
          a.currentTime = 0;
          a.play();
        }
      });
}, 7000);
const sc = $("#stars"),
  sx = sc.getContext("2d"),
  st = Array.from({ length: 110 }, () => [
    Math.random(),
    Math.random(),
    Math.random(),
  ]);
(function stars(t = 0) {
  const W = (sc.width = sc.clientWidth),
    H = (sc.height = sc.clientHeight);
  st.forEach(([x, y, z]) => {
    const yy = (((y - (calm ? 0 : t * 0.000015 * (0.3 + z))) % 1) + 1) % 1;
    sx.fillStyle = `rgba(126,176,255,${0.15 + z * 0.6})`;
    sx.fillRect(x * W, yy * H, 1 + z * 2, 1 + z * 2);
  });
  if ((!calm && scrollY < 900) || !t) requestAnimationFrame(stars);
  else setTimeout(() => requestAnimationFrame(stars), 400);
})();
