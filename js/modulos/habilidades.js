/* =============================================================
   MÓDULO HABILIDADES
   Construye el tablero: una columna por grupo y una nota
   adhesiva por habilidad (con su nivel de 1 a 5). La nota que
   se tocó en el escritorio aparece destacada.
   ============================================================= */

"use strict";

const Habilidades = (() => {
  const contenedor = $("#tablero-grupos");
  const NIVELES = ["", "Inicial", "Básico", "Intermedio", "Sólido", "Avanzado"];

  // qué nota del escritorio corresponde a qué habilidad
  const DESDE_ESCRITORIO = {
    "nota-1": "Python",
    "nota-2": "SQL y PostgreSQL",
    "nota-3": "Power BI y Excel",
    "nota-4": "Next.js",
  };

  function construir() {
    let indice = 0;
    contenedor.innerHTML = HABILIDADES.map(({ grupo, items }) => `
      <section class="grupo">
        <h3 class="grupo__titulo">${escapar(grupo)}</h3>
        <div class="grupo__notas">
          ${items.map((h) => {
            const giro = [-2, 1.5, -1, 2.5, -1.5][indice % 5];
            const puntos = Array.from({ length: 5 }, (_, k) => `<i class="${k < h.nivel ? "lleno" : ""}"></i>`).join("");
            return `
              <article class="nota-grande" data-habilidad="${escapar(h.nombre)}" style="--r:${giro}deg; --i:${indice++}">
                <h4 class="nota-grande__nombre">${escapar(h.nombre)}</h4>
                <p class="nota-grande__nivel" aria-label="Nivel ${h.nivel} de 5">${puntos}<span>${NIVELES[h.nivel]}</span></p>
                <p class="nota-grande__descripcion">${escapar(h.descripcion)}</p>
              </article>`;
          }).join("")}
        </div>
      </section>`).join("");
  }

  function destacar(idObjeto) {
    const nombre = DESDE_ESCRITORIO[idObjeto];
    $$(".nota-grande", contenedor).forEach((nota) => nota.classList.toggle("destacada", nota.dataset.habilidad === nombre));
  }

  return { iniciar: construir, destacar };
})();
