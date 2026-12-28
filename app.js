
/* =====================================
   BONLUGAR
   Navegación y bienvenida animada
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // PANTALLAS
  const pantallas = {
    carga: document.getElementById("pantalla-carga"),
    bienvenida: document.getElementById("pantalla-bienvenida"),
    inicio: document.getElementById("pantalla-inicio")
  };

  // CAMBIAR DE PANTALLA
  function mostrarPantalla(nombre) {
    Object.values(pantallas).forEach(pantalla => {
      if (pantalla) {
        pantalla.classList.remove("activa");
      }
    });

    if (pantallas[nombre]) {
      pantallas[nombre].classList.add("activa");
    }
  }

  // INICIO DE LA APLICACIÓN
  mostrarPantalla("carga");

  setTimeout(() => {
    mostrarPantalla("bienvenida");
  }, 2500);


  // =====================================
  // ANIMACIÓN DE SOMBREROS LLANEROS
  // =====================================

  const botonExplorar = document.getElementById("boton-explorar");
  const efectosSombreros = document.getElementById("efectos-sombreros");

  if (botonExplorar && efectosSombreros) {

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
  }


  // =====================================
  // CATEGORÍAS DE BONLUGAR
  // =====================================

  const botonVerMas = document.getElementById("ver-mas-categorias");
  const contenedorCategorias = document.getElementById("categorias-inicio");

  const categoriasAdicionales = [
    "Celulares / Técnico",
    "Remates",
    "Papelería",
    "Bancos",
    "Supermercados",
    "Farmacias",
    "Mecánicos",
    "Heladerías",
    "Moda y accesorios"
  ];

  let categoriasExpandidas = false;

  if (botonVerMas && contenedorCategorias) {

    botonVerMas.addEventListener("click", () => {

      if (!categoriasExpandidas) {

        categoriasAdicionales.forEach(nombre => {
          const boton = document.createElement("button");

          boton.classList.add("categoria");
          boton.textContent = nombre;
          boton.dataset.categoria = nombre;

          contenedorCategorias.appendChild(boton);
        });

        botonVerMas.textContent = "Ver menos ↑";
        categoriasExpandidas = true;

      } else {

        const categorias = contenedorCategorias.querySelectorAll(".categoria");

        categorias.forEach((categoria, indice) => {
          if (indice >= 4) {
            categoria.remove();
          }
        });

        botonVerMas.textContent = "Ver más →";
        categoriasExpandidas = false;

      }

    });
  }

});
