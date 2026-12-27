// Proyek tambahan di Karya pilihan. Muat setelah karya-tab.js
(() => {
  const panel = document.querySelectorAll("#karya .kt-panel"); // 0 = Web, 1 = Mobile
  if (!panel.length) return;

  const gambar = (ikon) =>
    `<svg viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" rx="14" fill="#0b1636"/>
     <g fill="none" stroke="#7eb0ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${ikon}</g></svg>`;

  const PROYEK = [
    { tab: 0, kunci: "spk-jurusan", aksen: "#2f8fff", label: "Sistem pendukung keputusan",
      judul: "SPK Rekomendasi Jurusan", teks: "Membantu siswa memilih program studi berdasarkan minat RIASEC dengan metode SAW.",
      fitur: ["Laravel", "Tailwind CSS", "MySQL"],
      ikon: '<path d="M90 80l70-34 70 34-70 34zM120 96v40c25 20 55 20 80 0V96M230 80v55"/>' },
    { tab: 0, kunci: "villa-booking", aksen: "#2f8fff", label: "Pemesanan online",
      judul: "Villa Booking", teks: "Cari, pilih, dan pesan villa dengan pilihan tanggal serta ringkasan biaya.",
      fitur: ["Laravel", "Tailwind CSS", "MySQL"],
      ikon: '<path d="M90 100l70-55 70 55M108 90v65h104V90M145 155v-40h30v40"/>' },
    { tab: 1, kunci: "jabar-saber-hoaks", aksen: "#22b8f0", label: "Informasi publik",
      judul: "Jabar Saber Hoaks", teks: "Aplikasi untuk mengakses klarifikasi hoaks, literasi digital, dan artikel edukasi.",
      fitur: ["Flutter", "CodeIgniter 4", "REST API"],
      ikon: '<rect x="122" y="25" width="76" height="150" rx="14"/><path d="M142 98l13 13 25-27"/>' },
  ];

  PROYEK.forEach((p) => {
    let grid = panel[p.tab].querySelector(".kt-grid");
    if (!grid) {
      grid = Object.assign(document.createElement("div"), { className: "kt-grid" });
      panel[p.tab].append(grid);
    }
    grid.insertAdjacentHTML("beforeend", `
      <article class="kt-kartu kt-besar" style="--aksen:${p.aksen}">
        <div class="kt-gambar">${gambar(p.ikon)}</div>
        <div class="kt-isi">
          <span class="case-tag">${p.label}</span>
          <h3>${p.judul}</h3>
          <p>${p.teks}</p>
          <ul>${p.fitur.map((f) => `<li>${f}</li>`).join("")}</ul>
          <a class="btn kt-detail" href="detail.html?p=${p.kunci}">Lihat detail proyek</a>
        </div>
      </article>`);
  });
})();
