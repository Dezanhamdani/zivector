if (NOMOR_WA) {
  const url =
    "https://wa.me/" + NOMOR_WA + "?text=" +
    encodeURIComponent("Halo ZIVECTOR, saya ingin konsultasi.");
  document.querySelectorAll("#wa, .wa-link").forEach((a) => {
    a.href = url;
    a.hidden = false;
  });
}