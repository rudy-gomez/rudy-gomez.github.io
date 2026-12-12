/* =============================================================
   CLASE VISOR
   Abre un <dialog> y hace que su contenido "salga" del objeto
   que se tocó, con la técnica FLIP:
     First  → medimos dónde está el objeto
     Last   → medimos dónde queda la pieza abierta
     Invert → la movemos/escalamos para que parezca el objeto
     Play   → animamos hasta su lugar final
   Al cerrar, hace el camino inverso y el objeto "vuelve".
   ============================================================= */

"use strict";

class Visor {
  #dialogo;
  #pieza;
  #origen = null;
  #cerrando = false;

  constructor(dialogo, { alCerrar } = {}) {
    this.#dialogo = dialogo;
    this.#pieza = $("[data-pieza]", dialogo);
    this.alCerrar = alCerrar;

    $("[data-cerrar]", dialogo).addEventListener("click", () => this.cerrar());

    // Esc: cerramos con nuestra animación en lugar del cierre instantáneo
    dialogo.addEventListener("cancel", (e) => {
      e.preventDefault();
      this.cerrar();
    });

    // clic en el fondo oscuro = cerrar
    dialogo.addEventListener("click", (e) => {
      if (e.target === dialogo) this.cerrar();
    });
  }

  get pieza() {
    return this.#pieza;
  }

  /* Transformación que hace que la pieza parezca el objeto de origen */
  #invertir() {
    const a = this.#origen.getBoundingClientRect();
    const b = this.#pieza.getBoundingClientRect();
    const dx = a.left + a.width / 2 - (b.left + b.width / 2);
    const dy = a.top + a.height / 2 - (b.top + b.height / 2);
    const giro = parseFloat(this.#origen.style.getPropertyValue("--r")) || 0;
    return `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height}) rotate(${giro}deg)`;
  }

  abrir(origen = null) {
    this.#origen = origen;
    this.#dialogo.scrollTop = 0;
    this.#dialogo.showModal();

    if (origen && !movimientoReducido()) {
      this.#pieza.animate(
        [{ transform: this.#invertir(), opacity: 0.4 }, { transform: "none", opacity: 1 }],
        { duration: 720, easing: "cubic-bezier(0.2, 0.85, 0.25, 1)" }
      );
    }
    origen?.classList.add("levantado");
  }

  async cerrar() {
    if (!this.#dialogo.open || this.#cerrando) return;
    this.#cerrando = true;

    if (this.#origen && !movimientoReducido()) {
      const animacion = this.#pieza.animate(
        [{ transform: "none", opacity: 1 }, { transform: this.#invertir(), opacity: 0.2 }],
        { duration: 520, easing: "cubic-bezier(0.55, 0, 0.75, 0.2)", fill: "forwards" }
      );
      // esperamos el final de la animación (o 650 ms, por si el navegador la pausa)
      await Promise.race([animacion.finished, esperar(650)]);
      animacion.cancel();
    }

    this.#origen?.classList.remove("levantado");
    this.#dialogo.close();
    this.#cerrando = false;
    this.#origen?.focus({ preventScroll: true });
    this.alCerrar?.();
  }
}
