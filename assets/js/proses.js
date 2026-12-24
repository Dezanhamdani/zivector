(() => {
  const n = document.querySelectorAll(".flow span"),
    st = document.querySelectorAll(".step"),
    bar = document.querySelector(".flow b");
  let i = 0;
  const go = () => {
    n.forEach((e, j) => e.classList.toggle("act", j == i));
    st.forEach((e, j) => e.classList.toggle("act", j == i));
    bar.style.width = i * 25 + "%";
    i = (i + 1) % 4;
  };
  go();
  setInterval(go, 2200);
})();
