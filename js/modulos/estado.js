/* =============================================================
   MÓDULO ESTADO
   - Hora local de Huamanga en la pantalla de los celulares
   - Clima en vivo con fetch + async/await (API pública Open-Meteo)
     Si no hay internet, todo lo demás sigue funcionando.
   ============================================================= */

"use strict";

const Estado = (() => {
  const formatoHora = new Intl.DateTimeFormat("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: PERFIL.zonaHoraria,
  });

  function actualizarReloj() {
    const texto = formatoHora.format(new Date());
    $$(".reloj").forEach((reloj) => (reloj.textContent = texto));
  }

  function describir(codigo) {
    if (codigo === 0) return "despejado";
    if (codigo <= 3) return "nubes";
    if (codigo <= 48) return "neblina";
    if (codigo <= 67 || (codigo >= 80 && codigo <= 82)) return "lluvia";
    if (codigo <= 86) return "granizo";
    return "tormenta";
  }

  async function cargarClima() {
    const url =
      "https://api.open-meteo.com/v1/forecast" +
      `?latitude=${PERFIL.latitud}&longitude=${PERFIL.longitud}` +
      "&current=temperature_2m,weather_code&timezone=America%2FLima";

    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), 6000);

    try {
      const respuesta = await fetch(url, { signal: control.signal });
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
      const { current } = await respuesta.json();
      $("#clima").textContent = `${Math.round(current.temperature_2m)} °C · ${describir(current.weather_code)}`;
    } catch (error) {
      console.info("Clima no disponible:", error.message);
    } finally {
      clearTimeout(temporizador);
    }
  }

  function iniciar() {
    actualizarReloj();
    setInterval(actualizarReloj, 15000);
    cargarClima();
  }

  return { iniciar };
})();
