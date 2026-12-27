// Kategori di Karya pilihan: Web, Mobile, IoT, Creative Desain.
// Tambah atau ganti isi lewat DATA. Isi "gambar" dengan alamat foto asli untuk mengganti ilustrasi.
(() => {
  const section = document.querySelector("#karya .w");
  const head = section && section.querySelector(".head");
  if (!head) return;

  const kotak = (x, y, w, h, f, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const layar = (isi) => `<svg viewBox="0 0 320 200" aria-hidden="true">${kotak(0, 0, 320, 200, "#0b1636", 14)}${isi}</svg>`;
  const ART = {
    situs: layar(kotak(20,40,130,14,"#f4f7ff")+kotak(20,62,100,14,"#f4f7ff")+kotak(20,92,120,6,"#ffffff44")+kotak(20,118,74,24,"#0055ff",12)+'<circle cx="236" cy="100" r="58" fill="#12337a"/><path d="M196 130Q220 40 286 80M196 130Q260 60 292 118" stroke="#7eb0ff" stroke-width="2" fill="none"/>'),
    dashboard: layar(kotak(16,16,54,168,"#12265a")+[0,1,2].map(i=>kotak(84+i*76,20,68,40,"#132a63")).join("")+[30,58,42,74,52,88].map((h,i)=>kotak(90+i*36,180-h,22,h,i%2?"#7eb0ff":"#0055ff",4)).join("")),
    toko: layar(kotak(16,16,288,48,"#0055ff")+[0,1,2].map(i=>kotak(16+i*100,78,88,66,"#132a63")+kotak(16+i*100,154,60,8,"#ffffff55")+kotak(16+i*100,170,40,12,"#7eb0ff")).join("")),
    sensor: layar(['28°C','65%','ON'].map((t,i)=>kotak(16+i*100,20,88,62,"#132a63",10)+`<text x="${60+i*100}" y="58" text-anchor="middle" fill="#fff" font-size="20">${t}</text>`).join("")+'<path d="M16 160L60 134L100 150L150 108L200 128L250 96L304 112" stroke="#7eb0ff" stroke-width="4" fill="none"/>'),
    rumah: layar('<path d="M70 100l90-64 90 64v70H70z" fill="#132a63" stroke="#7eb0ff" stroke-width="2"/><circle cx="160" cy="122" r="16" fill="#0055ff"/><path d="M128 98a46 46 0 0164 0M140 110a30 30 0 0140 0" stroke="#7eb0ff" stroke-width="4" fill="none"/>'),
    deck: layar(kotak(40,26,220,130,"#132a63",8)+kotak(58,46,120,14,"#fff")+kotak(58,70,86,8,"#ffffff66")+'<circle cx="212" cy="108" r="30" fill="#0055ff"/><path d="M212 108V78a30 30 0 0130 30z" fill="#7eb0ff"/>'+[0,1,2,3].map(i=>kotak(72+i*46,170,36,18,"#12337a",3)).join("")),
    logo: layar('<path d="M50 135L150 85V62H270L190 112V135Z" fill="#f4f4f4"/><path d="M50 135Q120 40 270 62" stroke="#0055ff" stroke-width="2" stroke-dasharray="6 5" fill="none"/>'+[[50,135],[150,62],[270,62]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#0055ff" stroke="#fff" stroke-width="2"/>`).join("")),
    banner: layar(kotak(20,30,190,140,"#0055ff",10)+kotak(38,52,110,16,"#fff")+kotak(38,76,80,16,"#fff")+kotak(38,128,70,22,"#081430",11)+kotak(224,30,76,140,"#132a63",10)+kotak(236,46,52,52,"#7eb0ff",26)+kotak(236,114,52,8,"#ffffff66")),
  };

  const DATA = {
    web: { aksen: "#2f8fff", kartu: [
      ["Company profile", "SolterFarm", "Website profil peternakan yang memperkenalkan usaha, produk, dan kegiatan kepada masyarakat.", ["Laravel", "PHP", "HeidiSQL"], "assets/img/karya/solterfarm-web.jpg", { p: "solterfarm-web",
        deskripsi: "Platform web untuk memperkenalkan profil, informasi, dan aktivitas peternakan SolterFarm. Memuat profil perusahaan, produk (sapi, domba, pakan, obat dan vitamin), galeri, video edukasi, artikel, dan dokumentasi kegiatan.",
        hasil: "Media informasi digital bagi masyarakat dan calon pelanggan untuk mengenal perusahaan, melihat produk yang tersedia, dan membaca seputar dunia peternakan.",
        stack: ["Laravel", "PHP", "JavaScript", "CSS", "HeidiSQL"] }],
      ["Karya sendiri", "Website ZIVECTOR", "Situs studio dengan globe interaktif dan animasi pembuka.", ["Company profile", "Responsif", "Animasi"], "situs"],
    ] },
    mobile: { aksen: "#2f8fff", kartu: [] },
    iot: { aksen: "#22d3a6", kartu: [
      ["Web + IoT", "SolterFarm Smart Farming", "Sistem informasi peternakan sapi dengan pemantauan suhu tubuh sapi dan suhu kandang secara real-time.", ["Sensor suhu", "Data ternak", "Hak akses"], "assets/img/karya/solterfarm-iot.jpg", { p: "solterfarm-iot",
        deskripsi: "Sistem informasi peternakan sapi berbasis web dan IoT untuk SolterFarm Suci Kidul: pengelolaan data ternak, riwayat kesehatan, data penjualan, serta monitoring suhu tubuh sapi dan lingkungan kandang. Dibangun dengan metode Prototype.",
        hasil: "Informasi ternak, riwayat kesehatan, penjualan, dan hasil monitoring suhu yang diakses Admin, Owner, dan Peternak sesuai hak aksesnya.",
        stack: ["Laravel", "PHP", "JavaScript", "CSS", "HeidiSQL", "Sensor IoT"] }],
    ] },
    desain: { aksen: "#b47cff", kartu: [
      ["Contoh layanan", "Pitch deck", "Slide yang merapikan cerita bisnis Anda untuk investor atau klien.", ["Struktur cerita", "Grafik data", "PPTX dan PDF"], "deck"],
      ["Contoh layanan", "Logo dan aset vektor", "Identitas yang tetap tajam dari ikon sampai baliho.", ["SVG, AI, EPS", "Panduan warna", "Ikon"], "logo"],
      ["Contoh layanan", "Banner dan media sosial", "Materi promosi yang seragam untuk cetak dan digital.", ["Banner", "Template unggahan", "Siap cetak"], "banner"],
    ], event: true },  };
  const TAB = [["web","Web","&lt;/&gt;"],["mobile","Mobile","▯"],["iot","IoT","◉"],["desain","Creative Desain","✦"]];

  const el = (tag, kelas, isi = "") => Object.assign(document.createElement(tag), { className: kelas, innerHTML: isi });
  const tab = el("div", "kt-tab");
  tab.setAttribute("role", "tablist");
  tab.setAttribute("aria-label", "Kategori karya");

  // isi lama (aplikasi mobile) dipindahkan utuh ke tab Mobile
  const panel = {};
  const lama = [...section.children].filter((c) => c !== head);
  TAB.forEach(([k]) => (panel[k] = el("div", "kt-panel")));
  panel.mobile.append(...lama);

  TAB.forEach(([k]) => {
    const { aksen, kartu } = DATA[k];
    if (!kartu.length) return;
    panel[k].append(el("div", "kt-grid", kartu.map(([tag, judul, teks, fitur, art, info], n) =>
      `<article class="kt-kartu${info ? " kt-besar" : ""}" data-n="${n}" style="--aksen:${aksen}"><div class="kt-gambar">${ART[art] || `<img src="${art}" alt="Tampilan ${judul}" style="display:block;width:100%;border-radius:12px">`}</div><div class="kt-isi"><span class="case-tag">${tag}</span><h3>${judul}</h3><p>${teks}</p><ul>${fitur.map((f) => `<li>${f}</li>`).join("")}</ul>${info ? `<a class="btn kt-detail" href="detail.html?p=${info.p}">Lihat detail proyek</a>` : ""}<a class="btn o" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=zivector01@gmail.com&su=${encodeURIComponent("Konsultasi: " + judul)}">Diskusikan proyek</a></div></article>`).join("")));
  });

  // Media creative event: taruh foto di assets/img/karya/event1.jpg sampai event3.jpg
  const acara = [["Dokumentasi acara", "Foto dan video rangkaian kegiatan."], ["Desain publikasi", "Poster, feed, dan story sebelum acara."], ["Materi panggung", "Backdrop, layar, spanduk, dan ID card."]];
  panel.desain.append(el("div", "kt-acara", `<h3>Media Creative Event</h3><p>Materi visual untuk sebelum, saat, dan sesudah acara.</p><div class="kt-grid">${acara.map(([j, t], i) => `<figure><div class="kt-foto"><span aria-hidden="true">✦</span><img src="assets/img/karya/event${i + 1}.jpg" alt="${j}" onerror="this.remove()"></div><figcaption><b>${j}</b><br>${t}</figcaption></figure>`).join("")}</div>`));

  const pilih = (k) => TAB.forEach(([id], i) => {
    panel[id].hidden = id !== k;
    tab.children[i].setAttribute("aria-selected", id === k);
  });
  TAB.forEach(([k, nama, ikon]) => {
    const b = el("button", "", `<span aria-hidden="true">${ikon}</span>${nama}`);
    b.type = "button";
    b.setAttribute("role", "tab");
    b.onclick = () => pilih(k);
    tab.append(b);
  });

  head.querySelector("p").textContent = "Web, aplikasi mobile, IoT, dan desain kreatif. Pilih kategori untuk melihat contohnya.";
  head.after(tab, ...TAB.map(([k]) => panel[k]));
  pilih("mobile");
})();
