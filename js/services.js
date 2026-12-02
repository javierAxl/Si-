const Flores = {
  colores: {
    rosa: ["#f5a3c7", "#fcc8dc"], amarilla: ["#ffe08a", "#fff0b8"],
    naranja: ["#ffb394", "#ffd2bd"], fucsia: ["#ee7aa6", "#f8a9c6"]
  },
  // Gerbera: dos tonos de pétalos alternados y centro oscuro.
  svg(color) {
    const [a, b] = this.colores[color] || this.colores.rosa;
    let p = "";
    for (let i = 0; i < 24; i++)
      p += `<ellipse cx="50" cy="20" rx="5" ry="17" fill="${i % 2 ? b : a}" transform="rotate(${i * 15} 50 50)"/>`;
    return `<svg viewBox="0 0 100 100" class="gerbera">${p}<circle cx="50" cy="50" r="11" fill="#7a3b5a"/><circle cx="50" cy="50" r="6" fill="#f2c14e"/></svg>`;
  }
};

const Fiesta = {
  lluvia(cantidad = 50) {
    const caja = document.getElementById("lluvia");
    const emojis = ["🌼", "🌸", "💛", "🌷", "✨"];
    for (let i = 0; i < cantidad; i++) {
      const s = document.createElement("span");
      s.textContent = emojis[i % emojis.length];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDuration = 3 + Math.random() * 4 + "s";
      s.style.animationDelay = Math.random() * 2 + "s";
      s.style.fontSize = 18 + Math.random() * 22 + "px";
      caja.appendChild(s);
    }
  },
  esquivar(btn) {
    const x = (Math.random() - 0.5) * 220, y = (Math.random() - 0.5) * 160;
    btn.style.transform = `translate(${x}px, ${y}px) rotate(${x / 12}deg)`;
  }
};

// Tiempo transcurrido desde INICIO hasta la fecha del sistema (se recalcula cada vez que se abre la página).
const Tiempo = {
  calcular(hoy = new Date()) {
    const ini = new Date(INICIO.anio, INICIO.mes - 1, INICIO.dia);
    const fin = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    const DIA = 864e5;
    const dias = Math.round((fin - ini) / DIA) + INICIO.extra;
    let meses = (fin.getFullYear() - ini.getFullYear()) * 12 + fin.getMonth() - ini.getMonth();
    let ancla = new Date(ini.getFullYear(), ini.getMonth() + meses, ini.getDate());
    if (ancla > fin) { meses--; ancla = new Date(ini.getFullYear(), ini.getMonth() + meses, ini.getDate()); }
    const resto = Math.round((fin - ancla) / DIA) + INICIO.extra;
    return { dias, meses, resto };
  },
  frase(hoy) {
    const { dias, meses, resto } = this.calcular(hoy);
    const partes = [];
    if (meses > 0) partes.push(`${meses} ${meses === 1 ? "mes" : "meses"}`);
    if (resto > 0 || !partes.length) partes.push(`${resto} ${resto === 1 ? "día" : "días"}`);
    return `han pasado ${dias} ${dias === 1 ? "día" : "días"}` + (meses > 0 ? `; es decir, ${partes.join(" y ")}` : "");
  }
};
