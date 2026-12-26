# Catatan Perubahan

## 2026-12-26 - Desain ulang "Karya pilihan" dan halaman Galeri

- 2026-12-26: galeri.html diringkas menjadi tiga kartu proyek; detail.html (detail.js) baru untuk halaman tiap proyek; galeri.js dihapus.
- Tiap aplikasi: layar besar, thumbnail di kanannya, detail singkat; posisi berselang-seling.
- Halaman baru `galeri.html` lewat tombol "Lihat semua karya".
- Teks disesuaikan dengan isi gambar.

## 2026-12-24 - Susun ulang struktur folder dan pembaruan tampilan

### Struktur
- Halaman tunggal `index.html` dipecah menjadi struktur folder.
- CSS dipisah per bagian di `assets/css/`.
- JavaScript dipisah per fitur di `assets/js/`.
- Data (negara, peta, detail layanan, ulasan, nomor WhatsApp) di `assets/js/data/`.
- Gambar dan favicon di `assets/img/`.
- Menambahkan `README.md` dan `.prettierignore`.

### Perbaikan
- Hover thumbnail pada "Karya pilihan" tidak lagi ikut menggerakkan ikon di sebelahnya.

### Tampilan
- Latar samar miring pada kartu "Mengapa memilih ZIVECTOR" dan kartu layanan.

### Ulasan klien
- Testimoni contoh diganti dengan 9 ulasan dari Fiverr.
- Slider ringkas yang berputar otomatis dan berhenti saat di-hover.
- Ringkasan rata-rata rating.
- Popup globe menampilkan ulasan per negara.

### Perlu diperhatikan
- Foto karya sekarang dibaca dari `assets/img/karya/`.
- Kartu karya keempat masih berisi teks contoh.
- Tombol WhatsApp tersembunyi sampai nomor diisi di `assets/js/data/config.js`.