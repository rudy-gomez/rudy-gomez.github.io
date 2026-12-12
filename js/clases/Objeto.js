/* =============================================================
   CLASE OBJETO
   Un objeto del escritorio (libreta, nota, carpeta, celular):
   se puede arrastrar por la mesa y, con un clic sin arrastrar
   (o Enter), se abre su sección.
   ============================================================= */

"use strict";

class Objeto {
  static capaSuperior = 10; // el último objeto tocado queda encima

  #el;
  #escenario;
  #arrastre = null;
  #arrastro = false;

  constructor(el, escenario, { alAbrir, alTocar } = {}) {
    this.#el = el;
    this.#escenario = escenario;
    this.id = el.dataset.objeto;
    this.alAbrir = alAbrir;
    this.alTocar = alTocar;
    this.#escuchar();
  }

  get elemento() {
    return this.#el;
  }

  /* Coloca el objeto según los datos del escritorio */
  posicionar({ x, y, w, h, r }) {
    const s = this.#el.style;
    s.setProperty("--x", x);
    s.setProperty("--y", y);
    s.setProperty("--w", w);
    s.setProperty("--h", h);
    s.setProperty("--r", r);
    this.posicion = { x, y, w, h };
  }

  /* ---------- Arrastrar ---------- */
  #escuchar() {
    const el = this.#el;

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const pos = this.#escenario.aEscenario(e.clientX, e.clientY);
      this.#arrastre = {
        pantallaX: e.clientX,
        pantallaY: e.clientY,
        desdeX: pos.x,
        desdeY: pos.y,
        baseX: this.posicion.x,
        baseY: this.posicion.y,
        ultimaX: pos.x,
      };
      this.#arrastro = false;
      el.style.zIndex = ++Objeto.capaSuperior;
      this.alTocar?.(this);
    });

    el.addEventListener("pointermove", (e) => {
      const a = this.#arrastre;
      if (!a) return;
      // hasta moverse 6 px es un clic, no un arrastre
      if (!this.#arrastro && Math.hypot(e.clientX - a.pantallaX, e.clientY - a.pantallaY) < 6) return;
      if (!this.#arrastro) {
        this.#arrastro = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("arrastrando");
      }

      const pos = this.#escenario.aEscenario(e.clientX, e.clientY);
      const x = a.baseX + (pos.x - a.desdeX);
      const y = a.baseY + (pos.y - a.desdeY);
      el.style.setProperty("--x", x);
      el.style.setProperty("--y", y);
      // se inclina según la velocidad horizontal, como un objeto real
      el.style.setProperty("--inclinar", `${limitar((pos.x - a.ultimaX) * 0.6, -10, 10)}deg`);
      a.ultimaX = pos.x;
      this.posicion.x = x;
      this.posicion.y = y;
    });

    const soltar = () => {
      if (!this.#arrastre) return;
      this.#arrastre = null;
      el.classList.remove("arrastrando");
      el.style.setProperty("--inclinar", "0deg");
    };
    el.addEventListener("pointerup", soltar);
    el.addEventListener("pointercancel", soltar);

    // El clic (también Enter o Espacio en un <button>) abre la sección,
    // salvo que el usuario haya estado arrastrando
    el.addEventListener("click", (e) => {
      if (this.#arrastro) {
        e.preventDefault();
        this.#arrastro = false;
        return;
      }
      this.alAbrir?.(this);
    });
  }
}
