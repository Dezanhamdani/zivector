if (NOMOR_WA) {
  const a = document.getElementById("wa");
  a.href =
    "https://wa.me/" +
    NOMOR_WA +
    "?text=" +
    encodeURIComponent("Halo ZIVECTOR, saya ingin konsultasi.");
  a.hidden = false;
}
