// Halaman detail proyek: isi semua proyek ada di PROYEK, dipilih lewat detail.html?p=kunci
(() => {
  // layar: [nomor file gambar, judul, penjelasan], urut sesuai alur pakai
  const PROYEK = {
    montir: {
      nama: "ProMechanica",
      jenis: "Jasa montir online",
      aksen: "#2f8fff",
      ringkas: "Aplikasi untuk mencari montir motor atau mobil terdekat dan memesannya langsung dari ponsel.",
      tentang: "Saat kendaraan bermasalah, pengguna tidak perlu mencari bengkel satu per satu. Mereka memilih jenis kendaraan, melihat posisi di peta, lalu memesan montir dengan tarif per jam yang terlihat sejak awal.",
      pengguna: "Pemilik motor atau mobil, dan mekanik yang menerima pesanan. Keduanya punya pintu masuk sendiri.",
      fitur: ["Login terpisah untuk pengguna dan mekanik", "Pilihan servis motor atau mobil", "Daftar harga dan riwayat pesanan", "Lokasi di peta", "Pemesanan montir dengan tarif per jam", "Berita otomotif dan chat"],
      layar: [
        [4, "Perkenalan", "Menjelaskan layanan secara singkat. Bisa dilewati."],
        [3, "Halaman masuk", "Pengguna memilih masuk sebagai pelanggan atau mekanik."],
        [2, "Beranda", "Pintasan motor, mobil, daftar harga, riwayat, dan berita otomotif."],
        [1, "Pesan montir", "Peta lokasi, nama montir, tarif per jam, dan tombol pesan."],
      ],
    },
    resto: {
      nama: "Ampera",
      jenis: "Restoran",
      aksen: "#ff9800",
      ringkas: "Aplikasi restoran untuk melihat menu, reservasi, dan memesan makanan.",
      tentang: "Pelanggan bisa melihat menu beserta harganya, memesan tempat lewat tiga langkah, dan memantau pesanan yang sedang berjalan dari beranda.",
      pengguna: "Pelanggan restoran yang ingin memesan sebelum datang.",
      fitur: ["Login email, telepon, Google, Facebook, atau Apple", "Daftar menu dengan foto dan harga", "Reservasi tiga langkah", "Status pesanan berjalan", "Rekomendasi menu", "Keterangan jarak dan ketersediaan"],
      layar: [
        [4, "Login", "Masuk dengan email atau akun yang sudah ada."],
        [3, "Beranda", "Pintasan reservasi, menu, order, dan pesanan berjalan."],
        [2, "Menu makanan", "Kartu foto besar dengan nama dan harga."],
        [1, "Reservasi", "Pilih menu, isi info reservasi, lalu info pelanggan."],
      ],
    },
    boba: {
      nama: "Boba Bliss",
      jenis: "Toko minuman",
      aksen: "#e8773a",
      ringkas: "Aplikasi pemesanan boba, dari memilih rasa sampai checkout.",
      tentang: "Alur belanja dibuat pendek: cari atau pilih kategori, atur jumlah, masukkan keranjang, lalu checkout. Tampilan gelap membuat foto minuman menonjol.",
      pengguna: "Pembeli minuman yang ingin memesan cepat dari ponsel.",
      fitur: ["Pencarian minuman", "Kategori menu", "Detail produk dan pengatur jumlah", "Favorit", "Keranjang dengan total otomatis", "Notifikasi"],
      layar: [
        [4, "Pembuka", "Perkenalan merek dengan satu tombol mulai."],
        [3, "Beranda", "Pencarian, kategori, dan produk terlaris."],
        [2, "Detail produk", "Jumlah, harga, volume, dan tombol tambah ke keranjang."],
        [1, "Keranjang", "Daftar pesanan, total harga, dan checkout."],
      ],
    },
  };

  const main = document.getElementById("detail");
  const kunci = new URLSearchParams(location.search).get("p");
  if (!Object.hasOwn(PROYEK, kunci)) {
    main.innerHTML = '<p class="dt-kosong">Proyek tidak ditemukan. <a href="galeri.html">Kembali ke galeri</a></p>';
    return;
  }
  const d = PROYEK[kunci];
  const urut = Object.keys(PROYEK);
  const lanjut = urut[(urut.indexOf(kunci) + 1) % urut.length];
  const gambar = (n) => "assets/img/karya/" + kunci + n + ".svg";

  document.title = d.nama + " - ZIVECTOR";
  main.style.setProperty("--aksen", d.aksen);
  main.innerHTML = `
    <a class="dt-balik" href="galeri.html">&#8249; Semua karya</a>
    <header class="dt-kepala">
      <h1>${d.nama}</h1>
      <p>${d.ringkas}</p>
    </header>
    <div class="dt-isi">
      <div>
        <h2>Tentang proyek</h2>
        <p>${d.tentang}</p>
        <dl>
          <dt>Kategori</dt><dd>${d.jenis}</dd>
          <dt>Platform</dt><dd>Aplikasi mobile</dd>
          <dt>Pengguna</dt><dd>${d.pengguna}</dd>
        </dl>
      </div>
      <div>
        <h2>Fitur</h2>
        <ul>${d.fitur.map((f) => `<li>${f}</li>`).join("")}</ul>
      </div>
    </div>
    <h2>Alur layar</h2>
    <ol class="dt-layar">${d.layar
      .map(
        ([n, judul, teks]) => `
      <li>
        <button type="button" class="dt-buka" aria-label="Perbesar ${judul}">
          <span class="gl-layar"><img src="${gambar(n)}" alt="${d.nama}: ${judul}" /></span>
        </button>
        <h3>${judul}</h3>
        <p>${teks}</p>
      </li>`,
      )
      .join("")}</ol>
    <div class="dt-aksi">
      <a class="btn" href="index.html#kontak">Konsultasi proyek serupa</a>
      <a class="btn o" href="detail.html?p=${lanjut}">Berikutnya: ${PROYEK[lanjut].nama}</a>
    </div>
    <dialog class="dt-besar" aria-label="Tampilan besar">
      <button type="button" data-geser="-1" aria-label="Sebelumnya">&#8249;</button>
      <span class="gl-layar"><img alt="" /></span>
      <button type="button" data-geser="1" aria-label="Berikutnya">&#8250;</button>
      <button type="button" class="dt-tutup" aria-label="Tutup">&#215;</button>
    </dialog>`;

  const dialog = main.querySelector("dialog");
  const foto = dialog.querySelector("img");
  const kecil = Array.from(main.querySelectorAll(".dt-layar img"));
  let posisi = 0;
  const tampil = (n) => {
    posisi = (n + kecil.length) % kecil.length;
    foto.src = kecil[posisi].src;
    foto.alt = kecil[posisi].alt;
  };
  main.querySelectorAll(".dt-buka").forEach((tombol, i) =>
    tombol.addEventListener("click", () => {
      tampil(i);
      dialog.showModal();
    }),
  );
  dialog.addEventListener("click", (e) => {
    const geser = e.target.closest("[data-geser]");
    if (geser) tampil(posisi + Number(geser.dataset.geser));
    else if (e.target === dialog || e.target.closest(".dt-tutup")) dialog.close();
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") tampil(posisi - 1);
    if (e.key === "ArrowRight") tampil(posisi + 1);
  });
})();
