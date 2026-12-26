// Animasi logo di menu atas: bentuk digambar, lalu huruf muncul satu per satu.
(() => {
  const logo = document.querySelector("nav .logo");
  if (!logo || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const garis = logo.querySelector("svg path");
  if (!garis) return;
  garis.setAttribute("pathLength", "1");

  const teks = [...logo.childNodes].filter((n) => n.nodeType === 3);
  const nama = teks.map((n) => n.textContent).join("").trim();
  teks.forEach((n) => n.remove());
  const wadah = document.createElement("span");
  wadah.className = "huruf";
  wadah.setAttribute("aria-hidden", "true");
  [...nama].forEach((c, i) => {
    const s = document.createElement("span");
    s.textContent = c;
    s.style.animationDelay = 0.9 + i * 0.07 + "s";
    wadah.append(s);
  });
  logo.append(wadah);
  logo.setAttribute("aria-label", nama);

  let sibuk = false;
  const putar = () => {
    if (sibuk) return;
    sibuk = true;
    logo.classList.remove("main");
    void logo.offsetWidth; // ulangi animasi dari awal
    logo.classList.add("main");
    setTimeout(() => (sibuk = false), 1800);
  };
  putar();
  logo.addEventListener("pointerenter", putar); // diulang saat di-hover
})();
