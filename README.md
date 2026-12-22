# Emu

Biblioteca web con tres juegos arcade originales. Funciona sin cuentas, anuncios, verificaciones ni conexión al sitio estudiado. No ejecuta software, discos ni ROM de PS5.

![Biblioteca de Emu con Ruta 86, Órbita y Valle](docs/biblioteca.jpg)

## Jugar

Descargá el ZIP desde **Code → Download ZIP**, descomprimilo y abrí **index.html**. No hace falta instalar nada para jugar. También podés abrir la carpeta con VS Code y servirla con Live Server.

Seleccioná una portada, pulsá **Jugar** y luego **Empezar**. Las flechas mueven al personaje o al vehículo. Usá **P** para pausar y **Esc** para salir. En pantalla táctil usá los botones debajo del juego.

| Juego | Objetivo | Espacio |
| --- | --- | --- |
| Ruta 86 | Superar autos sin chocar | Frenar |
| Órbita | Impedir que caigan meteoritos | Disparar |
| Valle | Esquivar las espinas | Saltar |

Con un mando de mapeo estándar, la cruceta o el stick izquierdo cambian de juego y permiten moverte. El botón inferior confirma y activa la acción. El derecho cierra la partida. Start pausa. El acceso al mando puede requerir localhost o HTTPS y pulsar primero un botón físico.

El avatar abre el perfil y el sonido. El corazón guarda favoritos. El botón de información muestra controles, tiempo jugado y récord. Los datos se conservan en el almacenamiento local del navegador con la clave `emu.perfil.1`. Si está bloqueado, duran hasta recargar. El almacenamiento con archivos locales puede variar entre navegadores.

## Código

- `index.html` contiene los diálogos y una política de contenido que bloquea conexiones y marcos externos.
- `css/estilos.css` organiza cabecera, portada, colección, partida y ajustes de pantalla.
- `js/juegos.js` contiene el catálogo, reglas, temporización y colisiones. Para agregar un juego, ampliá `catalogo`, `reglas`, el estado inicial y el arte correspondiente.
- `js/arte.js` genera los paisajes y portadas en Canvas.
- `js/biblioteca.js` controla filtros, perfil, resultados y sonido.
- `js/mando.js` traduce las entradas de Gamepad API.

## Evidencia y pruebas

[Observación de la referencia](docs/observacion.md) · [Resumen del análisis de Emu](docs/rea.json)

Usamos [REA](https://github.com/morluto/rea) 7.1.0 sobre los cuatro archivos locales de `js`. Procesó los cuatro, sin errores de análisis. Sus dos hallazgos fueron lectura y escritura de almacenamiento local. El inventario de rutas no detectó rutas de red. Esto describe la versión examinada y no certifica la seguridad del sitio de referencia.

Para reproducir el análisis desde la raíz con Node.js 24.24.0 y npm, sin instalar REA como dependencia del juego, ejecutá en una terminal Bash:

```bash
npx --yes --ignore-scripts rea-agents@7.1.0 analyze-javascript-application ./js --detail complete --json > evidencia-local.json
```

La evidencia completa contiene rutas de la máquina. El resumen publicado conserva las huellas de los archivos y los recuentos, sin esas rutas.

Para repetir las pruebas opcionales con Node.js y Chromium:

```bash
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node pruebas/interfaz.cjs
```

También podés indicar el ejecutable con la variable de entorno `CHROMIUM`. Se probó la apertura local en Chromium a 1366 × 768, 390 × 844, 320 × 568 y 844 × 390. La prueba comprueba filtros sin resultados, favoritos tras recargar, perfil, mando simulado, controles táctiles, pausa, salida y ausencia de solicitudes externas. En escritorio también verifica choque, reintento y puntuación. Faltan pruebas en un mando físico y Safari de iPhone.

