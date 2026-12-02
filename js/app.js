(function () {
  const total = PAGINAS.length + 1;
  let actual = 0; // siempre empieza en la portada

  function ir(n, dir) {
    if (n < 0 || n >= total) return;
    actual = n;
    UI.render(actual, total, dir);
    enlazarFinal();
  }

  function enlazarFinal() {
    const si = document.getElementById("si"), no = document.getElementById("no");
    if (!si) return;
    si.addEventListener("click", () => UI.agradecer());
    ["mouseenter", "touchstart"].forEach(e =>
      no.addEventListener(e, ev => { ev.preventDefault(); Fiesta.esquivar(no); }, { passive: false }));
  }

  UI.crearPuntos(total);
  UI.atras.addEventListener("click", () => ir(actual - 1, -1));
  UI.sig.addEventListener("click", () => ir(actual + 1, 1));
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") ir(actual + 1, 1);
    if (e.key === "ArrowLeft") ir(actual - 1, -1);
  });
  let x0 = null;
  document.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60) ir(actual + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    x0 = null;
  });
  ir(actual, 1);
})();
