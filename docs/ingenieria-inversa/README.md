# Auditoría de ps5simu.com

**Fecha:** 21 de diciembre de 2026 (Colombia). **Objetivo:** distinguir un emulador, streaming de juegos reales y una simulación audiovisual, y definir una arquitectura legítima para Emu.

## Dictamen

La hipótesis mejor respaldada es que el lanzador web ofrece simulaciones audiovisuales controladas por JavaScript. Las 24 fichas declaradas en el catálogo fueron recuperadas y las 24 contienen etiquetas de video. En Stray se observó directamente una reproducción de 45,014 segundos que acabó en una pantalla de validación. El código de esa ficha usa elementos multimedia, controles de reproducción, eventos del video y un grafo de escenas. No se ha encontrado evidencia de que ejecute el binario comercial de Stray o un sistema PS5. Algunos títulos pueden simular interacción, ramificación de escenas y menús: ello no constituye emulación del original.

**Eliminar la verificación en Emu es posible porque Emu es nuestro programa. Eliminar una pantalla o ampliar una duración no crea el motor, los niveles, las físicas ni el programa comercial que faltan.** No se verificó la existencia de un juego completo después de la validación (ni se intentó acceder).

## Archivos de esta auditoría

- [Análisis técnico](analisis-tecnico.md): arquitectura observada y límites.
- [Catálogo](catalogo.md): 24 títulos y resultados de inspección individual.
- [Evidencia resumida](evidencia.json): huellas SHA-256, resultados de REA, conteos estáticos y revisión en Chromium sin scripts.
- [Diseño para Emu](arquitectura-emu.md): sesiones sin verificación publicitaria, rutas de implementación y requisitos verificables.

No se adjunta código, videos, ejecutables, credenciales, cookies ni recursos gráficos del sitio. El código de Emu 1.0 se conserva intacto. Solo se añaden documentos.
