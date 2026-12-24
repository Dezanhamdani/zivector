(() => {
  const el = (tag, props = {}, ...anak) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...anak);
    return e;
  };
  const kartu = (t) => {
    const f = el("figure", { className: "quote" });
    f.append(
      el("div", {
        className: "nilai",
        textContent: "★ " + t.rating.toFixed(1).replace(".", ",") + " / 5",
      }),
      el("blockquote", { textContent: "“" + t.ulasan + "”" }),
    );
    if (t.bukti)
      f.append(
        el("a", {
          href: t.bukti,
          target: "_blank",
          textContent: "Lihat bukti ulasan →",
        }),
      );
    f.append(
      el(
        "figcaption",
        {},
        el("span", { textContent: t.nama[0].toUpperCase() }),
        el(
          "div",
          {},
          el("b", { textContent: t.nama }),
          el("br"),
          t.negara + " · Ilustrasi vektor · Fiverr, " + t.waktu,
        ),
      ),
    );
    return f;
  };

  const daftar = document.querySelector(".quotes");
  daftar.tabIndex = 0;
  daftar.setAttribute("aria-label", "Ulasan klien, geser ke samping");
  const urut = [...TESTIMONI].sort((a, b) => b.utama - a.utama);
  // Salinan kedua membuat putaran tersambung tanpa loncatan
  const salinan = urut.map(kartu);
  salinan.forEach((k) => {
    k.inert = true;
    k.setAttribute("aria-hidden", "true");
  });
  daftar.replaceChildren(...urut.map(kartu), ...salinan);
  const rata = TESTIMONI.reduce((s, t) => s + t.rating, 0) / TESTIMONI.length;
  document.getElementById("rata").textContent =
    "★ " +
    rata.toFixed(1).replace(".", ",") +
    " rata-rata dari " +
    TESTIMONI.length +
    " ulasan";

  const JEDA = 3000; // jarak antar geseran (milidetik)
  const geser = (arah) => {
    const langkah = daftar.firstElementChild.offsetWidth + 14;
    const putaran = langkah * urut.length;
    const x = daftar.scrollLeft;
    if (arah > 0 && x >= putaran - 2)
      daftar.scrollTo({ left: x - putaran, behavior: "instant" });
    if (arah < 0 && x < langkah - 2)
      daftar.scrollTo({ left: x + putaran, behavior: "instant" });
    daftar.scrollBy({ left: arah * langkah });
  };
  const area = document.getElementById("testimoni");
  const diam = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let sentuh = 0;
  area.addEventListener("touchstart", () => (sentuh = Date.now()), {
    passive: true,
  });
  area.addEventListener("touchmove", () => (sentuh = Date.now()), {
    passive: true,
  });
  setInterval(() => {
    const disorot =
      matchMedia("(hover:hover)").matches &&
      area.querySelector(".quotes:hover, .geser:hover");
    const fokus = area.querySelector(":focus-visible");
    if (
      diam ||
      document.hidden ||
      disorot ||
      fokus ||
      Date.now() - sentuh < 5000
    )
      return;
    geser(1);
  }, JEDA);
  document.getElementById("kiri").onclick = () => geser(-1);
  document.getElementById("kanan").onclick = () => geser(1);

  // Popup saat negara di globe dipilih (hanya jika negara itu punya ulasan)
  const d = document.getElementById("neg");
  const isi = document.getElementById("nb");
  let timer;
  document.querySelectorAll("#chips button").forEach((b) =>
    b.addEventListener("click", () => {
      clearTimeout(timer);
      const n = b.textContent;
      const list = TESTIMONI.filter((t) => t.negara === n);
      if (!list.length) return;
      timer = setTimeout(() => {
        document.getElementById("nt").textContent = "Testimoni klien dari " + n;
        isi.replaceChildren(...list.map(kartu));
        if (!d.open) d.showModal();
      }, 700);
    }),
  );
  document.getElementById("nc").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target == d) d.close();
  };
})();
