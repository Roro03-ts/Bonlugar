
/* =====================================
   BONLUGAR
   Navegación inicial
===================================== */

const pantallas = {
  carga: document.getElementById("pantalla-carga"),
  bienvenida: document.getElementById("pantalla-bienvenida"),
  inicio: document.getElementById("pantalla-inicio")
};

// Cambiar de pantalla
function mostrarPantalla(nombre) {
  Object.values(pantallas).forEach(pantalla => {
    pantalla.classList.remove("activa");
  });

  pantallas[nombre].classList.add("activa");
}

// Al iniciar la aplicación
document.addEventListener("DOMContentLoaded", () => {

  // Mostrar el mapa durante 2.5 segundos
  mostrarPantalla("carga");

  setTimeout(() => {
    mostrarPantalla("bienvenida");
  }, 2500);

});

// Al tocar la imagen de bienvenida
document.getElementById("imagen-bienvenida").addEventListener("click", () => {
  mostrarPantalla("inicio");
});
