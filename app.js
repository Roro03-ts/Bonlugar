
/* =====================================
   BONLUGAR
   Navegación y bienvenida animada
===================================== */

const pantallas = {
  carga: document.getElementById("pantalla-carga"),
  bienvenida: document.getElementById("pantalla-bienvenida"),
  inicio: document.getElementById("pantalla-inicio")
};

function mostrarPantalla(nombre) {
  Object.values(pantallas).forEach(pantalla => {
    pantalla.classList.remove("activa");
  });

  pantallas[nombre].classList.add("activa");
}

// CARGA INICIAL
document.addEventListener("DOMContentLoaded", () => {
  mostrarPantalla("carga");

  setTimeout(() => {
    mostrarPantalla("bienvenida");
  }, 2500);
});

// ANIMACIÓN DE SOMBREROS LLANEROS
const botonExplorar = document.getElementById("boton-explorar");
const efectosSombreros = document.getElementById("efectos-sombreros");

botonExplorar.addEventListener("click", () => {

  botonExplorar.disabled = true;

  for (let i = 0; i < 8; i++) {

    const elemento = document.createElement("img");

    elemento.src = "assets/sombrero-llanero.png";
    elemento.alt = "";
    elemento.classList.add("sombrero-volador");

    elemento.style.left = "50%";
    elemento.style.top = "85%";

    const angulo = (i * Math.PI) / 4;

    elemento.style.setProperty(
      "--direccion-x",
      `${Math.cos(angulo) * 220}px`
    );

    elemento.style.setProperty(
      "--direccion-y",
      `${Math.sin(angulo) * 180 - 100}px`
    );

    elemento.style.animationDelay = `${i * 0.07}s`;

    efectosSombreros.appendChild(elemento);
  }

  setTimeout(() => {
    mostrarPantalla("inicio");
  }, 1600);

});
