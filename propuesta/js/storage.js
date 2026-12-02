// Guarda la última página leída (si el navegador lo permite).
const Guardado = {
  clave: "propuesta-ashley",
  leer() { try { return parseInt(localStorage.getItem(this.clave), 10) || 0; } catch (e) { return 0; } },
  escribir(i) { try { localStorage.setItem(this.clave, i); } catch (e) {} }
};
