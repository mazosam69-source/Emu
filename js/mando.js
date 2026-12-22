// Solo se consulta el mando tras una conexión detectada por el navegador.
(() => {
  let anterior = new Set(),
    activo = false;
  function leer() {
    let mando;
    try {
      mando = Array.from(navigator.getGamepads()).find(
        (m) => m?.mapping === "standard",
      );
    } catch {
      activo = false;
      return;
    }
    const actual = new Set();
    const pulsado = (n) => mando?.buttons[n]?.pressed;
    if (mando && document.hasFocus()) {
      if (pulsado(14) || mando.axes[0] < -0.5) actual.add("ArrowLeft");
      if (pulsado(15) || mando.axes[0] > 0.5) actual.add("ArrowRight");
      if (pulsado(0)) actual.add("Space");
      if (pulsado(1)) actual.add("Escape");
      if (pulsado(9)) actual.add("KeyP");
    }
    for (const code of anterior)
      if (!actual.has(code))
        window.dispatchEvent(new KeyboardEvent("keyup", { code }));
    for (const code of actual) {
      if (anterior.has(code)) continue;
      const ventana = document.querySelector("dialog[open]");
      if (code === "Escape") {
        ventana?.close();
        continue;
      }
      if (code === "Space" && !ventana) {
        if (!document.querySelector("#portada").hidden)
          document.querySelector("#jugar").click();
        continue;
      }
      if (
        code === "Space" &&
        ventana?.id === "partida" &&
        !document.querySelector("#capa").hidden
      ) {
        document.querySelector("#continuar").click();
        continue;
      }
      document.dispatchEvent(
        new KeyboardEvent("keydown", { code, key: code, bubbles: true }),
      );
    }
    anterior = actual;
    activo = !!mando;
    if (activo) requestAnimationFrame(leer);
  }
  if (navigator.getGamepads) {
    window.addEventListener("gamepadconnected", () => {
      if (!activo) leer();
    });
    leer();
  }
})();
