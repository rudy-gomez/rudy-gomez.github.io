/* =============================================================
   CLASE COLGANTE
   La credencial colgando de un cordón en "V" con física real.

   - Cada tira del cordón es una cadena de puntos unidos por
     distancias fijas (integración de Verlet: la velocidad es la
     diferencia entre la posición actual y la anterior).
   - Las dos tiras comparten su último punto: el broche.
   - La credencial es un péndulo: un punto pesado a media altura
     de la tarjeta, unido al broche.
   - Se puede agarrar y lanzar con el mouse o con el dedo.
   ============================================================= */

"use strict";

class Colgante {
  static GRAVEDAD = 2400;      // unidades del escenario por s²
  static PASO = 1 / 120;       // paso fijo: simulación estable
  static AMORTIGUACION = 0.992;
  static ITERACIONES = 22;
  static SEGMENTOS = 10;

  #escenario;
  #lienzo;
  #ctx;
  #tarjeta;
  #tiras = [];          // dos arreglos de puntos
  #todos = [];          // cada punto móvil una sola vez
  #broche = null;
  #centro = null;
  #anclas = [];
  #largos = [];
  #mitad = 0;
  #escalaTarjeta = 1;
  #agarre = null;
  #acumulado = 0;
  #anterior = 0;
  #tiempo = 0;

  constructor(escenario, lienzo, tarjeta, { alGirar, alInteractuar } = {}) {
    this.#escenario = escenario;
    this.#lienzo = lienzo;
    this.#ctx = lienzo.getContext("2d");
    this.#tarjeta = tarjeta;
    this.alGirar = alGirar;
    this.alInteractuar = alInteractuar;

    this.configurar(!movimientoReducido());
    this.#escuchar();
    if (movimientoReducido()) for (let i = 0; i < 600; i++) this.#paso(Colgante.PASO);
    requestAnimationFrame(this.#bucle);
  }

  /* ---------- Preparar según la composición actual ---------- */
  configurar(caer = false) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.#lienzo.width = Math.round(window.innerWidth * dpr);
    this.#lienzo.height = Math.round(window.innerHeight * dpr);
    this.dpr = dpr;

    const cfg = this.#escenario.datos.credencial;
    this.#escalaTarjeta = cfg.escala;
    this.#mitad = (this.#tarjeta.offsetHeight * cfg.escala) / 2;

    // las tiras nacen en el borde superior de la ventana
    const arriba = this.#escenario.aEscenario(0, 0).y - 30;
    this.#anclas = cfg.anclas.map(([x]) => ({ x, y: arriba }));
    const broche = { x: cfg.xReposo, y: cfg.largo };
    this.#largos = this.#anclas.map((a) => Math.hypot(broche.x - a.x, broche.y - a.y) / Colgante.SEGMENTOS);

    // posición inicial: en reposo, o arriba y a un lado para que "caiga"
    const despY = caer ? -(cfg.largo + this.#mitad * 2 + 260) : 0;
    const despX = caer ? 160 : 0;
    const punto = (x, y) => ({ x, y, px: x, py: y });

    this.#broche = punto(broche.x + despX, broche.y + despY);
    this.#tiras = this.#anclas.map((a) => {
      const tira = [];
      for (let i = 0; i < Colgante.SEGMENTOS; i++) {
        const t = i / Colgante.SEGMENTOS;
        tira.push(punto(a.x + (this.#broche.x - a.x) * t, a.y + (this.#broche.y - a.y) * t));
      }
      tira.push(this.#broche); // el último punto es compartido
      return tira;
    });
    this.#todos = [...this.#tiras[0].slice(1, -1), ...this.#tiras[1].slice(1, -1), this.#broche];
    this.#centro = punto(this.#broche.x + despX * 0.4, this.#broche.y + this.#mitad);
  }

  /* ---------- Física ---------- */
  #mover(p, dt) {
    const vx = limitar((p.x - p.px) * Colgante.AMORTIGUACION, -40, 40);
    const vy = limitar((p.y - p.py) * Colgante.AMORTIGUACION, -40, 40);
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + Colgante.GRAVEDAD * dt * dt;
  }

  /* Mantiene dos puntos a una distancia; pesoA = cuánto se corrige A (0 = fijo) */
  #unir(a, b, distancia, pesoA) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const actual = Math.hypot(dx, dy) || 0.0001;
    const d = (actual - distancia) / actual;
    a.x += dx * d * pesoA;
    a.y += dy * d * pesoA;
    b.x -= dx * d * (1 - pesoA);
    b.y -= dy * d * (1 - pesoA);
  }

  #paso(dt) {
    this.#tiempo += dt;
    this.#todos.forEach((p) => this.#mover(p, dt));

    const c = this.#centro;
    if (this.#agarre) {
      c.px = c.x;
      c.py = c.y;
      c.x += (this.#agarre.x - c.x) * 0.35;
      c.y += (this.#agarre.y - c.y) * 0.35;
    } else {
      this.#mover(c, dt);
      if (!movimientoReducido()) c.x += Math.sin(this.#tiempo * 0.8) * 0.01; // brisa
    }

    for (let k = 0; k < Colgante.ITERACIONES; k++) {
      this.#tiras.forEach((tira, t) => {
        tira[0].x = this.#anclas[t].x;
        tira[0].y = this.#anclas[t].y;
        for (let i = 0; i < tira.length - 1; i++) {
          this.#unir(tira[i], tira[i + 1], this.#largos[t], i === 0 ? 0 : 0.5);
        }
      });
      this.#unir(this.#broche, c, this.#mitad, this.#agarre ? 1 : 0.8);
    }
  }

  /* ---------- Dibujo ---------- */
  #dibujarTira(tira) {
    const ctx = this.#ctx;
    const trazar = () => {
      ctx.beginPath();
      ctx.moveTo(tira[0].x, tira[0].y);
      for (let i = 1; i < tira.length - 1; i++) {
        const mx = (tira[i].x + tira[i + 1].x) / 2;
        const my = (tira[i].y + tira[i + 1].y) / 2;
        ctx.quadraticCurveTo(tira[i].x, tira[i].y, mx, my);
      }
      ctx.lineTo(this.#broche.x, this.#broche.y);
    };

    trazar();
    ctx.strokeStyle = "#a4430f"; // borde
    ctx.lineWidth = 27;
    ctx.stroke();

    trazar();
    ctx.strokeStyle = "#e8661d"; // cinta
    ctx.lineWidth = 24;
    ctx.stroke();

    trazar();
    ctx.setLineDash([1.5, 3]);   // tejido de la cinta
    ctx.strokeStyle = "rgba(90, 30, 0, 0.18)";
    ctx.lineWidth = 22;
    ctx.stroke();
    ctx.setLineDash([]);

    trazar();
    ctx.strokeStyle = "rgba(255, 220, 190, 0.18)"; // brillo central
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  #dibujar() {
    const ctx = this.#ctx;
    const { escala, ox, oy } = this.#escenario;
    const dpr = this.dpr;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.#lienzo.width, this.#lienzo.height);
    // dibujamos en coordenadas del escenario
    ctx.setTransform(dpr * escala, 0, 0, dpr * escala, dpr * ox, dpr * oy);
    ctx.lineCap = "butt";
    ctx.lineJoin = "round";
    this.#tiras.forEach((tira) => this.#dibujarTira(tira));

    // la credencial: su broche va en la punta del cordón
    const p = this.#broche;
    const c = this.#centro;
    const giro = -Math.atan2(c.x - p.x, c.y - p.y);
    const inclinacion = limitar((c.x - c.px) * 2.2, -28, 28);

    this.#tarjeta.style.transform =
      `translate3d(${p.x - 150}px, ${p.y}px, 0) rotate(${giro}rad) ` +
      `perspective(1200px) rotateY(${inclinacion}deg) scale(${this.#escalaTarjeta})`;
    this.#tarjeta.style.setProperty("--brillo", `${50 + giro * 160 + inclinacion * 1.5}%`);
  }

  #bucle = (ahora) => {
    requestAnimationFrame(this.#bucle);
    const dt = Math.min((ahora - (this.#anterior || ahora)) / 1000, 0.05);
    this.#anterior = ahora;
    this.#acumulado += dt;
    while (this.#acumulado >= Colgante.PASO) {
      this.#paso(Colgante.PASO);
      this.#acumulado -= Colgante.PASO;
    }
    this.#dibujar();
  };

  /* ---------- Acciones ---------- */
  empujar(fuerza) {
    this.#centro.px -= fuerza;
  }

  /* ---------- Interacción ---------- */
  #escuchar() {
    const t = this.#tarjeta;
    let inicio = null;
    let desfase = null;
    let arrastro = false;
    const punto = (e) => this.#escenario.aEscenario(e.clientX, e.clientY);

    t.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      t.setPointerCapture(e.pointerId);
      const pos = punto(e);
      inicio = { x: e.clientX, y: e.clientY };
      desfase = { x: pos.x - this.#centro.x, y: pos.y - this.#centro.y };
      arrastro = false;
      this.alInteractuar?.();
    });

    t.addEventListener("pointermove", (e) => {
      if (!inicio) return;
      if (!arrastro && Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) < 5) return;
      arrastro = true;
      t.classList.add("arrastrando");
      const pos = punto(e);
      this.#agarre = { x: pos.x - desfase.x, y: pos.y - desfase.y };
    });

    const soltar = () => {
      if (!inicio) return;
      if (!arrastro) this.alGirar?.(); // clic sin arrastrar: dar la vuelta
      this.#agarre = null;
      inicio = null;
      t.classList.remove("arrastrando");
    };
    t.addEventListener("pointerup", soltar);
    t.addEventListener("pointercancel", soltar);

    t.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.alGirar?.();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        this.empujar(e.key === "ArrowRight" ? 22 : -22);
      }
    });

    document.addEventListener("visibilitychange", () => { this.#anterior = 0; });
  }
}
