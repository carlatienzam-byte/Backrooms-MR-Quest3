/* ════════════════════════════════════════════════════════════════════
   Sonido de portal (el mismo «whoosh» que en la versión RA): suena cada
   vez que cambias de mundo, ya sea cruzando un portal, volviendo al hub
   o, en realidad mixta, entrando y saliendo del aula.
   ════════════════════════════════════════════════════════════════════ */
(function () {
  const SRC = 'portal_whoosh.mp3', VOLUMEN = 0.6;
  let anterior = '#world_1', primerAula = true, ultimo = 0, audio = null;

  function sonar() {
    const ahora = performance.now();
    if (ahora - ultimo < 600) return;          // un solo whoosh por cruce
    ultimo = ahora;
    try {
      audio = audio || new Audio(SRC);
      const a = audio.paused ? audio : audio.cloneNode();
      a.volume = VOLUMEN; a.currentTime = 0;
      a.play().catch(() => {});
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    const s = document.querySelector('a-scene'); if (!s) return;
    s.addEventListener('mundo-cambiado', (e) => {
      const m = e.detail && e.detail.mundo;
      if (!m) return;
      // al ponerse las gafas en RM se entra al aula: eso no es cruzar un portal
      if (m === 'aula' && primerAula) { primerAula = false; anterior = m; return; }
      if (m !== anterior) sonar();
      anterior = m;
    });
  });
})();
