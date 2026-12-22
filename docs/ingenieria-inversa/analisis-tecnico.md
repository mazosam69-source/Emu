# Análisis técnico y alcance

## Metodología

1. Se conserva la observación interactiva previa (21/12/2026) del navegador: arranque, perfil, catálogo, ficha de Stray, reproducción del clip en un marco y navegación a la verificación. Se detuvo allí sin completar ofertas.
2. En esta auditoría se efectuaron GET HTTPS de documentos públicos, CSS y JavaScript referenciados por el HTML y sus importaciones. Se siguió el catálogo declarado para inspeccionar los documentos de entrada de las 24 simulaciones. No se enviaron formularios, no se modificaron parámetros de verificación, no se enumeraron rutas privadas y no se ejecutaron los scripts recuperados. Los parámetros observados de versión de los recursos se conservaron cuando fueron necesarios para recuperar el recurso referenciado. No se descargaron archivos multimedia, instaladores, ROM, paquetes de juegos ni ejecutables del sitio.
3. Se abrió una copia local de los tres documentos (portada, Stray y verificación) en Chromium, con JavaScript deshabilitado y sin solicitudes externas. Se contaron las etiquetas del DOM. Esta revisión offline no representa una nueva traza de ejecución real. Complementa la observación interactiva anterior.
4. REA 7.1.0 analizó los archivos como texto inerte, en modo estructural para el conjunto; también se analizó específicamente la lógica local de Stray en modo semántico completo. Los resultados no son un análisis de malware certificado. Los hashes y el resumen de resultados están en evidencia.json.

## Capas públicas

| Capa | Hallazgo | Interpretación |
| --- | --- | --- |
| HTTP | La portada respondió 200, HTML UTF-8. Cabeceras con identificadores de release/mobile, CSP y nosniff. | Entrega de un frontend versionado. El proxy/CDN visible no identifica la infraestructura de ejecución real. HTTPS no certifica legitimidad. |
| HTML | Contenedor app, vistas, overlays y canvas de fondo. El DOM local contó 5 scripts y 12 hojas de estilo enlazadas en portada. | Aplicación de página única; los módulos construyen la interfaz. |
| CSS | Base, home, library, store, settings, quickmenu, overlays, teclado virtual, boot, setup, novedades y browser. Otras hojas de estilo acompañan simulaciones. | Apariencia y animaciones, no un motor de consola. |
| JavaScript de interfaz | Módulos de perfiles, estado, entrada, DualSense, sonido, búsqueda, fichas, biblioteca y temas. | Esqueleto de un lanzador con mandos. |
| Puente de navegador | browser-bridge.js y browser-games.js enlazan interfaz y simulaciones. La adaptación web ofrece operaciones locales y alternativas para funciones propias de escritorio. | Una llamada con nombre de lanzamiento o emulador no implica ejecución de un binario en el navegador. |
| Multimedia | Todas las fichas tienen uno o más elementos video; los módulos propios de ellas hacen referencia a reproducción. Hay referencias a MP4, imágenes, grafos y manifiestos de medios. | Clips y simulaciones de escenas. Algunas ofrecen respuesta a entradas y transiciones. |
| Renderizado | Se encontraron menciones de WebGL en siete módulos del lanzador, relacionados principalmente con arranque y efectos de interfaz. Ninguna mención en los scripts de simulación inspeccionados. | WebGL del fondo no demuestra un emulador. |
| Emulación y streaming | No se hallaron coincidencias textuales de WebAssembly, .wasm, RTCPeerConnection, WebSocket o navigator.gpu en los scripts recuperados. Dos scripts sí referencian MediaSource. | MediaSource permite alimentar un reproductor; por sí solo no acredita streaming de una partida real. La ausencia de coincidencias es limitada a la muestra, no prueba de inexistencia global. |
| Entradas | Se encontró acceso a Gamepad API en numerosos recursos, incluidos juegos. | Un mando puede controlar el menú o escoger/reproducir escenas sin ejecutar el videojuego real. |
| Persistencia | localStorage y un módulo de analítica. | Hay almacenamiento local y lógica asociada a Google Analytics/Tag Manager. No se verificó envío efectivo de datos en esta auditoría. |

### Procedencia del lanzador

El HTML y los módulos del dashboard incluyen un aviso de procedencia y licencia MIT que atribuye partes a Aris y al proyecto PS5 Game Launcher 2.0.0 (https://github.com/arisqz/PS5-GameLauncher). La descripción pública del proyecto original confirma que es un lanzador para Windows con Rust/Tauri e integraciones de tiendas y emuladores. No se pudo verificar la etiqueta exacta 2.0.0 desde el índice web. El aviso es evidencia de la procedencia declarada, no concede licencia sobre videos, juegos, logotipos, arte ni partes de otro titular. El proyecto independiente puede estudiar su arquitectura y sus partes debidamente licenciadas, preservando atribuciones y avisos cuando corresponda.

## Caso Stray

La observación en navegador encontró un marco cuyo título se identificaba como simulación no oficial del navegador. Su reproductor tenía dimensiones 1363 × 767, duración 45,014 s y avanzó de 26,58 s a 39,53 s al muestrearlo. Al finalizar la escena, el navegador mostró la validación. La copia del HTML contiene un elemento video y ningún canvas de juego. Su módulo de lógica contiene referencias a dos variantes de archivo MP4, lectura de un grafo de escenas, control de reproducción, evento de finalización y lectura de mando. Es evidencia convergente de reproducción audiovisual. No demuestra que exista el resto de Stray disponible detrás de la validación.

## Verificación, riesgo y red

La página de validación observada presentaba una supuesta comprobación de robot con una IPv4 inválida (un octeto excedía 255), fecha ajena a la sesión y una búsqueda ajena a la acción de jugar. El HTML recuperado actualmente incluye un medio instructivo y elementos de script; no se ejecutaron. Existe código separado que coordina la validación con la simulación. El usuario reportó ofertas de premios. Es razonable tratarlo como contenido potencialmente engañoso; no se identificó un archivo malicioso concreto ni se verificó el proveedor de las ofertas.

La CSP observada limita recursos principalmente al propio origen y permite dominios de Analytics/Tag Manager en determinadas directivas. Se identifican solicitudes GET reales exitosas para los documentos y recursos del inventario. En JavaScript se observan referencias a solicitudes de manifiestos y recursos, y código de analítica. Se distingue esa evidencia estática de una captura HAR real.

No se capturó HAR/CDP del navegador remoto, no se recorrieron las 24 escenas en vivo, no se descargaron binarios o clips y no se auditó la parte servidor. Este informe no puede certificar cobertura del 100 %, ni probar que detrás del bloqueo no haya un servicio adicional, ni clasificar todo el sitio como malware. No se incluye ningún procedimiento de evasión. Para ampliar la evidencia, puede analizarse un HAR sanitizado de una sesión pública que termine al aparecer la validación, mediante REA inspect-web-network-capture. Nunca conservar tokens, cookies o cuerpos con datos personales.

## Referencias

- https://github.com/morluto/rea
- https://github.com/morluto/rea/blob/main/docs/guides/web/web-network-captures.md
- https://github.com/arisqz/PS5-GameLauncher
- https://ps5simu.com/ (documentos públicos recuperados como texto, no enlace recomendado para jugar).
