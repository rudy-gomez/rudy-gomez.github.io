/* =============================================================
   MÓDULO CONTACTO (la app dentro del celular)
   - Valida el formulario con JavaScript (el HTML usa novalidate)
   - Al enviar, abre el correo del visitante con el mensaje listo
     (mailto), así funciona de verdad sin servidor
   - Botón para copiar el correo y enlaces a redes
   ============================================================= */

"use strict";

const Contacto = (() => {
  const formulario = $("#formulario");
  const estado = $("#formulario-estado");

  /* Cada regla devuelve "" si está bien, o el mensaje de error */
  const reglas = {
    nombre: (v) => (v.trim().length >= 3 ? "" : "Escribe tu nombre (mínimo 3 caracteres)."),
    correo: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Revisa el correo. Ejemplo: nombre@dominio.com"),
    mensaje: (v) => {
      const faltan = 20 - v.trim().length;
      return faltan <= 0 ? "" : `Cuéntame un poco más (faltan ${faltan} caracteres).`;
    },
  };

  function validar(campo) {
    const regla = reglas[campo.name];
    if (!regla) return true;
    const error = regla(campo.value);
    $(`#error-${campo.name}`).textContent = error;
    campo.setAttribute("aria-invalid", error ? "true" : "false");
    return !error;
  }

  function escucharFormulario() {
    const campos = $$("input[type=text], input[type=email], textarea", formulario);

    campos.forEach((campo) => {
      campo.addEventListener("blur", () => campo.value && validar(campo));
      campo.addEventListener("input", () => {
        if (campo.getAttribute("aria-invalid") === "true") validar(campo);
      });
    });

    formulario.addEventListener("submit", (e) => {
      e.preventDefault();
      if (campos.map(validar).includes(false)) {
        $('[aria-invalid="true"]', formulario)?.focus();
        estado.textContent = "Hay campos por corregir.";
        return;
      }
      const datos = Object.fromEntries(new FormData(formulario));
      const asunto = `${datos.motivo} — ${datos.nombre}`;
      const cuerpo = `${datos.mensaje}\n\n— ${datos.nombre} (${datos.correo})`;
      window.location.href = `mailto:${PERFIL.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
      estado.textContent = "Se abrió tu aplicación de correo con el mensaje listo para enviar.";
      formulario.reset();
    });
  }

  function escucharCopiar() {
    const boton = $("#btn-copiar");
    boton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PERFIL.correo);
        boton.textContent = "Copiado";
        boton.classList.add("copiado");
        await esperar(1800);
        boton.textContent = "Copiar";
        boton.classList.remove("copiado");
      } catch {
        avisar("No se pudo copiar: selecciona el correo a mano");
      }
    });
  }

  function construirRedes() {
    $("#redes").innerHTML = REDES.map(({ nombre, url }) =>
      url
        ? `<li><a href="${escapar(url)}" target="_blank" rel="noopener">${escapar(nombre)} ↗</a></li>`
        : `<li class="pendiente">${escapar(nombre)} · pendiente</li>`
    ).join("");
  }

  function iniciar() {
    escucharFormulario();
    escucharCopiar();
    construirRedes();
  }

  return { iniciar };
})();
