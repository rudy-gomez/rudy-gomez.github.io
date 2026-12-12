/* =============================================================
   MÓDULO LIBRETA
   Llena las dos páginas del libro abierto según la pestaña
   (Perfil, Formación, Experiencia). Al cambiar de pestaña, una
   hoja gira en 3D y el contenido se cambia a mitad del giro.
   ============================================================= */

"use strict";

const Libreta = (() => {
  const libro = $(".libro");
  const izquierda = $("#pagina-izq");
  const derecha = $("#pagina-der");
  const pestanas = $$(".libro__pestana");
  let actual = null;

  /* Copia de la foto de la credencial para el retrato (sin id repetido) */
  function retrato() {
    const copia = $("#foto").cloneNode(true);
    copia.removeAttribute("id");
    copia.alt = "";
    return copia.outerHTML;
  }

  /* ---------- Contenido de cada sección ---------- */
  const paginas = {
    perfil: () => ({
      izq: `
        <p class="hoja__etiqueta">01 — Perfil</p>
        <h2 class="hoja__titulo" id="libro-titulo">Hola, soy Rudy.</h2>
        <p class="hoja__lead">Estudiante de 8.º ciclo de Ingeniería de Sistemas en la Universidad Nacional de San Cristóbal de Huamanga.</p>
        <p class="hoja__texto">Tengo experiencia en desarrollo de software, integración de sistemas y gestión de datos. He participado en el desarrollo de sistemas web, APIs y aplicaciones orientadas al procesamiento de información, y en investigación aplicada con inteligencia artificial.</p>
        <p class="hoja__texto">Me interesa especialmente el análisis de datos y su uso en proyectos reales.</p>`,
      der: `
        <div class="hoja__retrato">${retrato()}</div>
        <dl class="hoja__datos">
          <div><dt>Nombre</dt><dd>Rudy Gomez Bellido</dd></div>
          <div><dt>Ciudad</dt><dd>Huamanga, Ayacucho</dd></div>
          <div><dt>Ciclo</dt><dd>8.º de 10</dd></div>
          <div><dt>Enfoque</dt><dd>Desarrollo de software y datos</dd></div>
          <div><dt>Idiomas</dt><dd>Español, inglés intermedio</dd></div>
        </dl>
        <h3 class="hoja__subtitulo">Cómo trabajo</h3>
        <ol class="principios">
          <li><span>i.</span><span><strong>Entender el problema.</strong> Antes de escribir código, saber para quién es.</span></li>
          <li><span>ii.</span><span><strong>Datos en orden.</strong> Una base bien pensada ahorra muchos parches.</span></li>
          <li><span>iii.</span><span><strong>Llevarlo a producción.</strong> Que funcione fuera de mi máquina.</span></li>
        </ol>`,
    }),

    formacion: () => ({
      izq: `
        <p class="hoja__etiqueta">02 — Formación</p>
        <h2 class="hoja__titulo" id="libro-titulo">Formación</h2>
        <ol class="cronologia">
          ${FORMACION.map((f) => `
            <li class="${f.actual ? "actual" : ""}">
              <p class="cronologia__fecha">${escapar(f.fecha)}</p>
              <p class="cronologia__titulo">${escapar(f.titulo)}</p>
              <p class="cronologia__detalle">${escapar(f.lugar)}. ${escapar(f.detalle)}</p>
            </li>`).join("")}
        </ol>`,
      der: `
        <h3 class="hoja__subtitulo">Cursos y certificaciones</h3>
        <table class="tabla-simple">
          <thead><tr><th scope="col">Curso</th><th scope="col">Institución</th><th scope="col">Periodo</th></tr></thead>
          <tbody>
            ${CURSOS.map((c) => `
              <tr class="${c.pendiente ? "pendiente" : ""}">
                <td>${escapar(c.curso)}</td><td>${escapar(c.institucion)}</td><td>${escapar(c.periodo)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
        <p class="hoja__mano">Egreso estimado: 2027</p>`,
    }),

    experiencia: () => ({
      izq: `
        <p class="hoja__etiqueta">03 — Experiencia</p>
        <h2 class="hoja__titulo" id="libro-titulo">Experiencia</h2>
        ${EXPERIENCIA.map((e) => `
          <div class="experiencia__item ${e.pendiente ? "pendiente-texto" : ""}">
            <p class="experiencia__periodo">${escapar(e.periodo)}</p>
            <h3 class="experiencia__rol">${escapar(e.rol)}</h3>
            <p class="experiencia__org">${escapar(e.organizacion)}</p>
            <ul class="lista-guiones">${e.detalle.map((d) => `<li>${escapar(d)}</li>`).join("")}</ul>
          </div>`).join("")}`,
      der: `
        <h3 class="hoja__subtitulo">Lo que busco</h3>
        <p class="hoja__lead">Prácticas y proyectos donde pueda seguir creciendo en desarrollo de software y análisis de datos.</p>
        <p class="hoja__texto">Me gusta trabajar en equipo y aprender de gente con más experiencia. Cuando algo no sale a la primera, busco otra forma hasta entender por qué falla.</p>
        <p class="hoja__mano">¿Hablamos? El celular está en la mesa →</p>`,
    }),
  };

  function pintar(nombre) {
    const { izq, der } = paginas[nombre]();
    izquierda.innerHTML = izq;
    derecha.innerHTML = der;
    izquierda.scrollTop = 0;
    derecha.scrollTop = 0;
    pestanas.forEach((p) => p.setAttribute("aria-pressed", String(p.dataset.pagina === nombre)));
  }

  /* Cambia de sección; si "animar", una hoja gira y el contenido cambia a mitad del giro */
  function mostrar(nombre, animar = false) {
    if (nombre === actual) return;
    actual = nombre;

    const angosto = window.innerWidth < 760;
    if (!animar || angosto || movimientoReducido()) {
      pintar(nombre);
      return;
    }

    const hoja = document.createElement("div");
    hoja.className = "hoja-volteo";
    libro.append(hoja);
    setTimeout(() => pintar(nombre), 340);
    hoja.addEventListener("animationend", () => hoja.remove());
  }

  function iniciar() {
    pestanas.forEach((p) => p.addEventListener("click", () => mostrar(p.dataset.pagina, true)));
    mostrar("perfil");
  }

  return { iniciar, mostrar };
})();
