# Arquitectura propuesta: Emu con partidas reales

## Alcance

Conservar EMU como lanzador independiente, con arranque animado propio, perfiles, catálogo, fondos originales, fichas de juego y controles. Permitir iniciar títulos comerciales que el usuario posea legalmente cuando un motor y la licencia lo permitan. No copiar la apariencia exacta de una consola, escenas, logotipos o archivos de juegos protegidos. No utilizar recursos ni servicios de ps5simu.com.

## Modos de ejecución

| Modo | Qué ejecuta | Requisito |
|---|---|---|
| Web local | Juego original u otro juego autorizado exportado a HTML/JS/WASM | Recursos y licencia verificados; funciona con hosting estático. |
| PC local | Juego instalado y autorizado en un equipo del usuario | Lanzador nativo, selección explícita y lista de aplicaciones permitidas. El navegador solo no ejecuta un EXE. |
| Streaming personal | El equipo anfitrión ejecuta y codifica la partida; el cliente transmite controles | Equipo capaz de correr el juego, permiso, capacidad de codificación, conexión y emparejamiento. |
| Remoto PS5 | Consola propia mediante cliente oficial PS Remote Play | Consola, juego y cuenta autorizados. No asumir una API web de Sony. |
| Emulación | Motor externo compatible, juego obtenido legalmente | Validación individual del motor y del título. No se garantiza compatibilidad con PS5. |

Sunshine ofrece streaming a clientes Moonlight (https://docs.lizardbyte.dev/projects/sunshine/latest/), pero su interfaz web es de configuración/emparejamiento: no debe presentarse como reproductor web universal. Para integración de navegador sería necesario un proveedor autorizado con cliente web o construir un sistema WebRTC propio. WebRTC conecta pares y permite transporte interactivo (https://developer.mozilla.org/es/docs/Web/API/RTCPeerConnection). PS Remote Play oficial: https://www.playstation.com/es-co/support/games/playstation-remote-play-on-pc-and-mac/.

## Separación de responsabilidades

```mermaid
flowchart TD
 A[Interfaz Emu] --> B[Catálogo y gestor de sesiones]
 B --> C[Adaptador de juego web]
 B --> D[Adaptador de anfitrión autorizado]
 C --> E[Motor original o autorizado]
 D --> F[Servicio de señalización y autorización]
 F --> G[Equipo que ejecuta el juego]
 G -->|Video y audio en directo| A
 A -->|Entradas de mando| G
 B --> H[Estado, guardado y errores]
```

Para una implementación posterior, separar interfaz, catálogo, adaptadores y gestor de sesión. El catálogo registra título, tipo de ejecución, licencia declarada, disponibilidad comprobada y una referencia interna de motor. Nunca admitir comandos o URLs arbitrarios desde un formulario. Si falta motor o licencia, mostrar No disponible.

### Contrato de adaptador

- iniciar(tipo, juegoAutorizado): inicia sesión real y confirma cuando el motor responde.
- enviarEntrada(entrada): entrega controles de teclado, táctil o mando al motor.
- pausar/reanudar(): gestionan la pausa cuando el motor lo admita.
- finalizar(): cierra la sesión y guarda la actividad de forma explícita.
- error/desconexion(): ofrece salida, reconexión controlada y recuperación cuando corresponda.

Estados: biblioteca → preparando → jugando → pausado/reconectando → finalizado. Los tiempos de carga o de inactividad de seguridad son distintos de un límite comercial a la partida. No se agrega ninguna transición a una pantalla publicitaria al llegar a 45 segundos. El juego puede terminar por el propio motor, una decisión del jugador, un fallo real o una condición de seguridad. Para sesiones remotas, la autenticación del anfitrión y los límites operativos legítimos siguen siendo necesarios.

## Seguridad y privacidad

- Para el primer piloto remoto, red local o VPN privada; nunca publicar el puerto del anfitrión directamente a Internet.
- Autorización de usuario y juego por sesión; permisos mínimos; credenciales y tokens solo en el servidor seguro. No ponerlos en GitHub.
- HTTPS/WSS, origen permitido, validación de entradas, sesión revocable y control de concurrencia. Si se integra streaming, adaptar la CSP por orígenes concretos.
- No instalar un ejecutable desde un catálogo; preferir tiendas oficiales o proyectos verificables. No ofrecer ROM o claves ni incluir imágenes o código de juegos sin permiso.
- No enviar analítica ni abrir publicidad por defecto; documentar los permisos de mando, micrófono, etc. cuando realmente sean necesarios.
- GitHub Pages puede alojar la interfaz estática; el anfitrión gráfico y la señalización necesitan infraestructura aparte.

## Hoja de ruta y aceptación

1. Interfaz de Emu 2.0: arranque y selector de usuario originales, navegación por mando, catálogo y estados de disponibilidad. Mantener la rama actual hasta verificar.
2. Prueba vertical web: juego propio con una sesión de al menos 10 minutos sin redirección, inputs verificables y guardado; pausa, retorno y reanudación.
3. Prueba vertical remota privada: elegir un juego que el usuario ya posea y un anfitrión capaz. Medir latencia entrada-imagen, FPS, tiempo de arranque y pérdida de paquetes. Comparar conexión local y remota; medir, no prometer rendimiento.
4. Catálogo progresivo: verificar versión/plataforma oficial, licencia y requisitos de cada título; habilitar solo los probados. Un video promocional no cuenta como instalación jugable.
5. Seguridad y despliegue: sesiones autenticadas, manejo de desconexión, cierre de procesos, controles móviles y de mando real, accesibilidad, pruebas en distintos navegadores y revisión de licencias.

El equipo conocido del usuario (i5-4590, 8 GB, Intel HD 4600) es un punto de partida para el cliente y los juegos ligeros; no se presupone que pueda ejecutar los comerciales modernos. Para elegir anfitrión, primero confirmar hardware disponible y qué títulos posee. Sin anfitrión/licencias no hay entrega de los 24 juegos completos. No se ha implementado esta arquitectura todavía.
