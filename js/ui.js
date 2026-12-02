const HOJA = `<svg viewBox="0 0 120 170" class="hoja" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M8 170C10 115 30 60 96 8"/><path d="M38 104C18 94 8 72 10 48c30 4 44 28 28 56z"/><path d="M62 64C46 52 42 30 50 10c24 10 30 36 12 54z"/><path d="M26 138c-14-6-20-20-18-34 20 2 28 18 18 34z"/></svg>`;
const CORAZON = `<svg viewBox="0 0 200 64" class="corazon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M0 50C40 38 80 58 100 48C58 30 70 4 88 10C98 14 100 28 100 38C100 28 102 14 112 10C130 4 142 30 100 48C120 58 160 38 200 50"/></svg>`;

const UI = {
  pagina: document.getElementById("pagina"),
  puntos: document.getElementById("puntos"),
  atras: document.getElementById("atras"),
  sig: document.getElementById("sig"),

  crearPuntos(total) {
    this.puntos.innerHTML = Array.from({ length: total }, () => "<i></i>").join("");
  },

  flores(lista) {
    return lista.map((c, i) => `<div class="flor f${i}">${Flores.svg(c)}</div>`).join("");
  },

  // Reduce la letra hasta que todo el texto quepa sin barra de desplazamiento.
  ajustar() {
    const t = this.pagina.querySelector(".texto");
    if (!t) return;
    let s = 1.35;
    t.style.fontSize = s + "rem";
    while (this.pagina.scrollHeight > this.pagina.clientHeight + 1 && s > 0.8) {
      s -= 0.05;
      t.style.fontSize = s + "rem";
    }
  },

  render(i, total, dir) {
    const esFinal = i === total - 1;
    const d = esFinal ? FINAL : PAGINAS[i];
    const parrafos = d.texto.map(t => `<p>${t.replace("{{tiempo}}", Tiempo.frase())}</p>`).join("");
    let html = `<span class="hoja-a">${HOJA}</span><span class="hoja-b">${HOJA}</span>` + this.flores(d.flores) +
      `<div class="texto ${d.portada ? "portada" : ""}">${parrafos}`;
    if (esFinal) {
      html += `<h2>${d.pregunta}</h2>
        <div class="botones"><button id="si" class="si">${d.si}</button><button id="no" class="no">${d.no}</button></div>
        ${CORAZON}<p class="firma">${d.firma}</p>`;
    }
    html += "</div>";
    this.pagina.className = "pagina";
    void this.pagina.offsetWidth; // reinicia la animación
    this.pagina.innerHTML = html;
    this.pagina.classList.add(dir < 0 ? "vuelve" : "pasa");
    [...this.puntos.children].forEach((p, n) => p.classList.toggle("on", n === i));
    this.atras.disabled = i === 0;
    this.sig.disabled = esFinal;
    this.ajustar();
  },

  agradecer() {
    this.pagina.querySelector(".botones").innerHTML = `<p class="gracias">${FINAL.gracias}</p>`;
    Fiesta.lluvia();
  }
};
window.addEventListener("resize", () => UI.ajustar());
if (document.fonts) document.fonts.ready.then(() => UI.ajustar());
