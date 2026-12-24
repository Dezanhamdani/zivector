(() => {
  const d = document.getElementById("info"),
    $ = (i) => document.getElementById(i);
  document.querySelectorAll(".tilt,.step").forEach((el) => {
    const h = el.querySelector("h3"),
      name = h.textContent.trim();
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    const open = () => {
      $("it").textContent = name;
      $("ip").textContent = el.querySelector("p").textContent;
      $("il").replaceChildren(
        ...(DETAIL[name] || []).map((t) =>
          Object.assign(document.createElement("li"), { textContent: t }),
        ),
      );
      $("ia").href =
        "mailto:zivector01@gmail.com?subject=" +
        encodeURIComponent("Konsultasi: " + name);
      d.showModal();
    };
    el.onclick = open;
    el.onkeydown = (e) => {
      if (e.key == "Enter" || e.key == " ") {
        e.preventDefault();
        open();
      }
    };
  });
  $("ic").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target == d) d.close();
  };
  const m = [...document.querySelectorAll(".tilt i")].find(
    (i) => i.textContent == "▯",
  );
  if (m)
    m.innerHTML =
      '<svg width="40" height="62" viewBox="0 0 40 62" fill="none" stroke="currentColor" stroke-width="5"><rect x="3" y="3" width="34" height="56" rx="8"/><path d="M15 49h10"/></svg>';
})();
