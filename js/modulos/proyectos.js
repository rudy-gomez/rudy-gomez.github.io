/* =============================================================
   MÓDULO PROYECTOS
   Llena el expediente de cada carpeta con los datos de
   PROYECTOS. Los que aún no existen llevan un sello de
   "En preparación". Se puede pasar de un proyecto a otro.
   ============================================================= */

"use strict";

const Proyectos = (() => {
  const hoja = $("#expediente-hoja");
  const contador = $("#proyecto-contador");
  let actual = 0;

  function fichaHTML(p, i) {
    const n = conCeros(i + 1);

    if (p.pendiente) {
      return `
        <p class="exp__codigo">Expediente N.º ${n}</p>
        <h2 class="exp__titulo" id="expediente-titulo">${escapar(p.titulo)}</h2>
        <p class="exp__resumen">Esta carpeta está reservada para un próximo proyecto.</p>
        <div class="exp__captura" style="margin-top:28px">Captura por agregar</div>
        <span class="sello">En preparación</span>`;
    }

    const capturas = p.capturas.length
      ? p.capturas.map((c) => `<figure class="exp__captura"><img src="${escapar(c.src)}" alt="${escapar(c.alt)}"></figure>`).join("")
      : `<div class="exp__captura">Captura por agregar</div>`;

    const enlaces = p.enlaces.map((e) => `<a href="${escapar(e.url)}" target="_blank" rel="noopener">${escapar(e.texto)} ↗</a>`).join(" · ");

    return `
      <p class="exp__codigo">Expediente N.º ${n} · ${escapar(p.tipo)}</p>
      <h2 class="exp__titulo" id="expediente-titulo">${escapar(p.titulo)}</h2>
      <p class="exp__resumen">${escapar(p.resumen)}</p>
      <dl class="exp__meta">
        <div><dt>Rol</dt><dd>${escapar(p.rol)}</dd></div>
        <div><dt>Año</dt><dd>${escapar(p.anio)}</dd></div>
        <div><dt>Estado</dt><dd>${escapar(p.estado)}</dd></div>
        ${p.stack.length ? `<div><dt>Tecnologías</dt><dd>${p.stack.map(escapar).join(" · ")}</dd></div>` : ""}
      </dl>
      <div class="exp__cuerpo">
        <div>
          <section class="exp__bloque"><h3>El problema</h3><p>${escapar(p.problema)}</p></section>
          <section class="exp__bloque"><h3>La solución</h3><p>${escapar(p.solucion)}</p></section>
          <section class="exp__bloque"><h3>Lo que aprendí</h3>
            <ul class="lista-guiones">${p.aprendizajes.map((a) => `<li>${escapar(a)}</li>`).join("")}</ul>
          </section>
        </div>
        <div>${capturas}${enlaces ? `<p class="exp__bloque" style="margin-top:14px">${enlaces}</p>` : ""}</div>
      </div>`;
  }

  /* Muestra un proyecto; "direccion" anima la hoja hacia un lado */
  function mostrar(indice, direccion = 0) {
    actual = (indice + PROYECTOS.length) % PROYECTOS.length; // navegación en bucle
    hoja.innerHTML = fichaHTML(PROYECTOS[actual], actual);
    hoja.scrollTop = 0;
    contador.textContent = `${conCeros(actual + 1)} / ${conCeros(PROYECTOS.length)}`;

    if (direccion && !movimientoReducido()) {
      hoja.animate(
        [{ transform: `translateX(${direccion * 60}px) rotate(${direccion * 2}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 420, easing: "cubic-bezier(0.2, 0.85, 0.25, 1)" }
      );
    }
  }

  function iniciar() {
    $("#proyecto-anterior").addEventListener("click", () => mostrar(actual - 1, -1));
    $("#proyecto-siguiente").addEventListener("click", () => mostrar(actual + 1, 1));
    $("#visor-proyecto").addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") mostrar(actual + 1, 1);
      if (e.key === "ArrowLeft") mostrar(actual - 1, -1);
    });
  }

  return { iniciar, mostrar };
})();
