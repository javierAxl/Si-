const Validar = {
  pagina(i, total) { return Number.isInteger(i) && i >= 0 && i < total ? i : 0; }
};
