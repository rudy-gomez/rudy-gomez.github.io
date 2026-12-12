/* =============================================================
   CLASE ESCENARIO
   El escritorio se diseña a un tamaño fijo (1600 × 900, o
   600 × 1250 en celular) y esta clase lo escala para que la
   composición se vea igual en cualquier pantalla.
   También convierte coordenadas pantalla ↔ escenario.
   ============================================================= */

"use strict";

class Escenario {
  #elemento;

  constructor(elemento, { alCambiar } = {}) {
    this.#elemento = elemento;
    this.alCambiar = alCambiar;
    this.disposicion = "horizontal";
    this.escala = 1;
    this.ox = 0; // desplazamiento en pantalla
    this.oy = 0;

    this.#calcular();

    let temporizador;
    window.addEventListener("resize", () => {
      clearTimeout(temporizador);
      temporizador = setTimeout(() => {
        this.#calcular();
        this.alCambiar?.(this);
      }, 120);
    });
  }

  get datos() {
    return ESCRITORIO[this.disposicion];
  }

  #calcular() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    // pantallas angostas o verticales usan la composición vertical
    this.disposicion = ancho < 760 || ancho / alto < 0.9 ? "vertical" : "horizontal";
    const { ancho: an, alto: al } = this.datos;

    this.escala = Math.min(ancho / an, alto / al);
    this.ox = (ancho - an * this.escala) / 2;
    this.oy = alto - al * this.escala; // pegado abajo: las carpetas "salen" del borde

    this.#elemento.classList.toggle("vertical", this.disposicion === "vertical");
    this.#elemento.style.transform = `translate(${this.ox}px, ${this.oy}px) scale(${this.escala})`;
  }

  /* Pantalla → coordenadas del escenario */
  aEscenario(x, y) {
    return { x: (x - this.ox) / this.escala, y: (y - this.oy) / this.escala };
  }
}
