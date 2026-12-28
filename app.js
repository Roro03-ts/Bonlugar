
// =====================================
// BONLUGAR - Aplicación
// Granada, Meta - Colombia
// =====================================

const Bonlugar = {
  nombre: "BONLUGAR",
  ubicacion: "Granada - Meta",
  eslogan: "Cada rincón tiene una historia que contar.",

  categorias: [
    "Restaurantes",
    "Hoteles",
    "Cafés",
    "Turismo",
    "Comercios"
  ],

  iniciar() {
    console.log("¡Bienvenido a BONLUGAR!");
    console.log(this.eslogan);
  }
};

Bonlugar.iniciar();
