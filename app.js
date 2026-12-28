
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

// ANIMACIÓN DE SOMBREROS
const botonExplorar = document.getElementById("boton-explorar");
const efectosSombreros = document.getElementById("efectos-sombreros");

botonExplorar.addEventListener("click", () => {

  botonExplorar.disabled = true;

  const sombreros = ["🤠", "🤠", "🤠", "🤠", "🤠", "🤠", "🤠", "🤠"];

  sombreros.forEach((sombrero, indice) => {
    const elemento = document.createElement("span");

    elemento.textContent = sombrero;
    elemento.classList.add("sombrero-volador");

    elemento.style.left = "50%";
    elemento.style.top = "85%";
    elemento.style.setProperty("--direccion-x",
      `${Math.cos(indice * Math.PI / 4) * 180}px`
    );
    elemento.style.setProperty("--direccion-y",
      `${Math.sin(indice * Math.PI / 4) * 180 - 100}px`
    );
    elemento.style.animationDelay = `${indice * 0.07}s`;

    efectosSombreros.appendChild(elemento);
  });

  setTimeout(() => {
    mostrarPantalla("inicio");
  }, 1600);

});
