/* =============================================================
   APP.JS — punto de arranque
   1. Escala el escritorio a la pantalla (Escenario)
   2. Coloca los objetos y la credencial colgante
   3. Prepara los visores que se abren desde cada objeto
   4. Indicador "Clic para abrir" y otros detalles
   ============================================================= */

"use strict";

/* ---------- 1. Escenario ---------- */
const escenario = new Escenario($("#escenario"), { alCambiar: reorganizar });

/* ---------- 2. Contenido de los visores ---------- */
Libreta.iniciar();
Proyectos.iniciar();
Habilidades.iniciar();
Contacto.iniciar();
Estado.iniciar();

const visores = {
  libreta: new Visor($("#visor-libreta")),
  proyecto: new Visor($("#visor-proyecto")),
  habilidades: new Visor($("#visor-habilidades")),
  contacto: new Visor($("#visor-contacto")),
};

/* Qué hacer al abrir cada tipo de objeto */
function abrir(objeto) {
  const el = objeto.elemento;
  ocultarIndicador(true);

  switch (el.dataset.abre) {
    case "libreta":
      Libreta.mostrar("perfil");
      visores.libreta.abrir(el);
      break;
    case "proyecto":
      Proyectos.mostrar(Number(el.dataset.indice));
      visores.proyecto.abrir(el);
      break;
    case "habilidades":
      Habilidades.destacar(objeto.id);
      visores.habilidades.abrir(el);
      break;
    case "contacto":
      visores.contacto.abrir(el);
      break;
  }
}

/* ---------- 3. Objetos del escritorio ---------- */
const objetos = $$(".objeto").map((el, i) => {
  el.style.setProperty("--orden", i);
  return new Objeto(el, escenario, { alAbrir: abrir, alTocar: () => ocultarIndicador(true) });
});

function colocarObjetos() {
  const posiciones = escenario.datos.objetos;
  objetos.forEach((objeto) => objeto.posicionar(posiciones[objeto.id]));
}

/* ---------- 4. Credencial colgante ---------- */
const credencial = $("#credencial");

function girarCredencial() {
  const girada = credencial.classList.toggle("girada");
  credencial.setAttribute("aria-pressed", String(girada));
}

// Dorso: monograma "RG" en matriz de puntos (1 = punto encendido)
const MONOGRAMA = ["11110 01110", "10001 10001", "10001 10000", "11110 10111", "10100 10001", "10010 10001", "10001 01110"];
MONOGRAMA.join("").replace(/ /g, "0").split("").forEach((celda) => {
  const punto = document.createElement("span");
  if (celda === "1") punto.className = "lleno";
  $("#monograma").append(punto);
});

colocarObjetos();
const colgante = new Colgante(escenario, $("#cordon"), credencial, {
  alGirar: girarCredencial,
  alInteractuar: () => ocultarIndicador(true),
});

/* Al cambiar el tamaño de la ventana: nueva composición */
function reorganizar() {
  colocarObjetos();
  colgante.configurar(false);
  if (indicadorActivo) señalar(objetos[0]);
}

/* ---------- 5. Indicador "Clic para abrir" ---------- */
const indicador = $("#indicador");
let indicadorActivo = true; // se muestra hasta que el visitante interactúe

// En pantallas táctiles no hay "clic" sino toque
if (window.matchMedia("(hover: none)").matches) {
  $(".indicador__texto", indicador).textContent = "Toca para abrir";
}

function señalar(objeto) {
  const { x, y, w } = objeto.posicion;
  // que la etiqueta nunca se salga del borde derecho del escenario
  const maximo = escenario.datos.ancho - 150;
  indicador.style.setProperty("--ix", `${Math.min(x + w * 0.62, maximo)}px`);
  indicador.style.setProperty("--iy", `${y - 52}px`);
  // se muestra en el siguiente cuadro: así aparece en su lugar, sin venir deslizándose
  requestAnimationFrame(() => indicador.classList.add("visible"));
}

function ocultarIndicador(definitivo = false) {
  indicador.classList.remove("visible");
  if (definitivo) indicadorActivo = false;
}

// Al pasar el cursor, el indicador acompaña al objeto (solo con mouse)
if (window.matchMedia("(hover: hover)").matches) {
  objetos.forEach((objeto) => {
    objeto.elemento.addEventListener("pointerenter", () => señalar(objeto));
    objeto.elemento.addEventListener("pointerleave", () => {
      if (!indicadorActivo) ocultarIndicador();
      else señalar(objetos[0]);
    });
  });
}

// Al inicio señala la libreta, cuando los objetos ya cayeron sobre la mesa
setTimeout(() => indicadorActivo && señalar(objetos[0]), 1800);

/* ---------- 6. Accesos de teclado ---------- */
$("#saltar").addEventListener("click", (e) => {
  e.preventDefault();
  abrir(objetos[0]);
});
