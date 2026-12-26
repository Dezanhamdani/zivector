// Karya pilihan, dua mode:
//  3D Layer: 4 halaman ditumpuk rapi; halaman yang dipilih pindah ke depan.
//  Slide: 4 gambar dalam satu blok; yang dipilih melebar.
// Klik halaman yang sudah di depan untuk memperbesar, klik lagi atau Esc untuk kembali.
(() => {
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const section = document.querySelector("#karya");
  if (!section) return;

  const buat = (induk, kelas, tag = "div") => {
    const el = document.createElement(tag);
    el.className = kelas;
    induk.append(el);
    return el;
  };

  // tombol ganti mode
  const mode = document.createElement("div");
  mode.className = "karya-mode";
  mode.setAttribute("role", "group");
  mode.setAttribute("aria-label", "Mode tampilan");
  const pilihan = ["3D Layer", "Slide"].map((nama, i) => {
    const b = buat(mode, "", "button");
    b.type = "button";
    b.textContent = nama;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      section.classList.toggle("mode-slide", i === 1);
      pilihan.forEach((x, j) => x.setAttribute("aria-pressed", i === j));
      section.querySelectorAll(".case").forEach((c) => c.classList.remove("dekat"));
    });
    return b;
  });
  section.querySelector(".case")?.before(mode);

  section.querySelectorAll(".case").forEach((card) => {
    const media = card.querySelector(".case-media");
    const img = card.querySelector(".karya-preview");
    const buttons = Array.from(card.querySelectorAll(".karya-pick-btn[data-src]"));
    if (!media || !img || !buttons.length) return;

    const hp = document.createElement("div");
    hp.className = "hp";
    img.replaceWith(hp);
    hp.append(img);
    img.style.opacity = 0; // tetap ada untuk ukuran dan pembaca layar
    const ruang = buat(buat(hp, "hp-apung"), "hp-ruang");
    const geser = buat(media, "kr-geser");

    const lembar = buttons.map((btn, i) => {
      const nama = btn.getAttribute("aria-label");
      const lapis = buat(ruang, "hp-lapis");
      const halaman = buat(lapis, "hp-halaman");
      halaman.style.backgroundImage = `url("${btn.dataset.src}")`;
      buat(halaman, "hp-label").textContent = `${i + 1}. ${nama}`;
      lapis.addEventListener("click", () => btn.click());

      const panel = buat(geser, "kr-panel", "button");
      panel.type = "button";
      panel.setAttribute("aria-label", nama);
      const foto = buat(panel, "", "img");
      foto.src = btn.dataset.src;
      foto.alt = "";
      buat(panel, "hp-label", "span").textContent = `${i + 1}. ${nama}`;
      panel.addEventListener("click", () => btn.click());
      return { lapis, panel };
    });

    let aktif = 0;
    let sibukSampai = Date.now() + 3000;
    function tampil(n) {
      aktif = n;
      lembar.forEach(({ lapis, panel }, i) => {
        // kedalaman 0 = paling depan
        lapis.style.setProperty("--d", (i - n + lembar.length) % lembar.length);
        lapis.classList.toggle("is-active", i === n);
        panel.classList.toggle("is-active", i === n);
        panel.setAttribute("aria-pressed", i === n);
        buttons[i].classList.toggle("is-active", i === n);
        buttons[i].setAttribute("aria-pressed", i === n);
      });
      img.src = buttons[n].dataset.src;
      img.alt = buttons[n].dataset.alt;
      sibukSampai = Date.now() + 2800;
    }
    tampil(0);

    // putar otomatis selama terlihat; berhenti begitu pengunjung memilih sendiri
    let otomatis = !tenang;
    let terlihat = false;
    buttons.forEach((btn, i) =>
      btn.addEventListener("click", () => {
        otomatis = false;
        if (i === aktif) card.classList.toggle("dekat");
        else tampil(i);
      }),
    );
    card.addEventListener("keydown", (e) => e.key === "Escape" && card.classList.remove("dekat"));
    new IntersectionObserver(([e]) => (terlihat = e.isIntersecting), { threshold: 0.4 }).observe(media);
    setInterval(() => {
      if (otomatis && terlihat && !document.hidden && Date.now() > sibukSampai && !card.matches(":hover, :focus-within"))
        tampil((aktif + 1) % buttons.length);
    }, 1000);
  });
})();
