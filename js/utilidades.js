/* =============================================================
   UTILIDADES.JS
   Funciones pequeñas que usan varios archivos.
   ============================================================= */

"use strict";

/* Atajos para buscar elementos */
const $ = (selector, contexto = document) => contexto.querySelector(selector);
const $$ = (selector, contexto = document) => [...contexto.querySelectorAll(selector)];

/* Espera n milisegundos; se usa con await */
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

/* ¿El usuario pidió menos movimiento en su sistema? */
const movimientoReducido = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Rellena con ceros: 3 → "03" */
const conCeros = (numero, largo = 2) => String(numero).padStart(largo, "0");

/* Limita un número entre un mínimo y un máximo */
const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor));

/* Curva de aceleración suave (entra y sale despacio) */
const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* Escapa texto antes de usar innerHTML (seguridad: evita inyectar HTML) */
function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

/* Aviso breve en la parte superior */
let temporizadorAviso;
function avisar(texto) {
  const aviso = $("#aviso");
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2200);
}
