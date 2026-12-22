// Ejecutar con Playwright instalado solo en el entorno de desarrollo.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
(async () => {
  const navegador = await chromium.launch({
    executablePath: process.env.CHROMIUM || undefined,
  });
  try {
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
      [320, 568],
      [844, 390],
    ]) {
      const p = await navegador.newPage({
        viewport: { width, height },
        hasTouch: true,
      });
      const errores = [],
        externas = [];
      p.setDefaultTimeout(5000);
      p.on("pageerror", (e) => errores.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errores.push(m.text());
      });
      p.on("request", (r) => {
        if (!r.url().startsWith("file:")) externas.push(r.url());
      });
      await p.addInitScript(() => {
        Math.random = () => 0.5;
        window.prueba = {
          mapping: "standard",
          axes: [0],
          buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
        };
        Object.defineProperty(navigator, "getGamepads", {
          value: () => [window.prueba],
        });
      });
      await p.goto(pathToFileURL(resolve(__dirname, "../index.html")).href);
      const tocar = (id) => p.locator("#" + id).tap();
      const texto = (id) => p.locator("#" + id).innerText();
      const ajustar = async () =>
        assert(
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              [...document.querySelectorAll("dialog[open]")].every(
                (d) =>
                  d.scrollWidth <= d.clientWidth + 1 &&
                  d.scrollHeight <= d.clientHeight + 1,
              ),
          ),
          "Desborde en " + width,
        );
      await ajustar();
      await tocar("favoritos");
      assert(await p.isVisible("#vacio"));
      await tocar("restablecer");
      await tocar("buscar");
      await p.fill("#consulta", "zzzz");
      assert(await p.isVisible("#vacio"));
      await p.fill("#consulta", "orbita");
      assert.equal(await p.textContent("#titulo"), "Órbita");
      await tocar("cerrarBusqueda");
      await tocar("guardar");
      await p.reload();
      await tocar("favoritos");
      assert.equal(await p.textContent("#titulo"), "Órbita");
      await tocar("todos");
      await tocar("avatar");
      await p.fill("#nombre", "Samu");
      await p.click("#preferencias .principal");
      assert.equal(await texto("avatar"), "S");
      await tocar("info");
      await p.keyboard.press("Escape");
      const mando = async (n) => {
        for (const pressed of [true, false])
          await p.evaluate(
            async ([n, pulsado]) => {
              window.prueba.buttons[n].pressed = pulsado;
              await new Promise((r) =>
                requestAnimationFrame(() => requestAnimationFrame(r)),
              );
            },
            [n, pressed],
          );
      };
      await mando(15);
      assert.equal(await p.textContent("#titulo"), "Valle");
      await mando(0);
      assert(await p.isVisible("#partida"));
      await mando(1);
      await p.waitForSelector("#partida", { state: "hidden" });
      for (const id of ["ruta", "orbita", "valle"]) {
        await p.locator('[data-id="' + id + '"]').tap();
        await tocar("jugar");
        await ajustar();
        await tocar("continuar");
        await p.keyboard.down("ArrowRight");
        await p.waitForTimeout(120);
        await p.keyboard.up("ArrowRight");
        await tocar("accion");
        await tocar("pausa");
        assert.equal(await texto("estado"), "Pausa");
        await tocar("continuar");
        await tocar("salir");
        await p.waitForFunction(
          (id) =>
            JSON.parse(localStorage.getItem("emu.perfil.1")).juegos[id]
              .partidas === 1,
          id,
        );
      }
      if (width === 1366) {
        await p.click("[data-id=ruta]");
        await tocar("jugar");
        await tocar("continuar");
        await p.waitForFunction(
          () =>
            document.querySelector("#estado").textContent ===
            "Fin de la partida",
        );
        await tocar("continuar");
        await p.keyboard.down("ArrowRight");
        await p.waitForFunction(
          () => document.querySelector("#puntos").textContent === "1 pts",
        );
        await p.keyboard.up("ArrowRight");
        await tocar("salir");
        await p.waitForFunction(
          () =>
            JSON.parse(localStorage.getItem("emu.perfil.1")).juegos.ruta
              .record === 1,
        );
      }
      assert.deepEqual(externas, []);
      assert.deepEqual(errores, []);
      console.log(width + " × " + height + " OK");
      await p.close();
    }
  } finally {
    await navegador.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
