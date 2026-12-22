# Qué ocurrió al pulsar Jugar

Observación de caja negra, 21 de diciembre de 2026. Una sesión de navegador y una ficha. No se descargaron juegos ni se completó la verificación.

| Acción | Resultado observado | Decisión para Emu |
| --- | --- | --- |
| Entrar y elegir Player | El panel mostró un catálogo, búsqueda, ajustes, estadísticas y controles. | Perfil local editable sin registro. |
| Seleccionar Stray | Cambiaron el fondo y las opciones. Aparecieron Play, Options y datos de actividad. | Una selección actualiza portada, pistas de control, récord y acción principal. |
| Pulsar Play | Se abrió un marco con título de simulación web no oficial. En él un elemento VIDEO de 1363 × 767 indicaba 45,014 s de duración. La reproducción avanzó de 26,58 a 39,53 s durante las mediciones. | Jugar inicializa directamente un bucle local en Canvas que responde a entradas. |
| Dejar terminar la escena | La pestaña navegó a la verificación del mismo dominio. Mostró una supuesta IPv4 con un octeto de 573 (el máximo es 255), una fecha de octubre y una búsqueda ajena a la sesión. | No hay transiciones a otros dominios, formularios de verificación ni ofertas. |

## Límites

El video y el formulario no demuestran que haya una partida disponible después. No se comprobó ninguna ejecución de software PS5. La oferta de un teléfono fue descrita por el usuario y no se abrió. No se extrapola a las demás fichas ni se atribuye malware a un archivo concreto.

La observación se hizo con la interfaz y los elementos multimedia visibles del navegador. El entorno del navegador remoto no expone a la CLI local de REA una sesión CDP de bucle local ni un HAR del sitio. No se obtuvo un paquete fuente de terceros. El análisis reproducible con REA se aplica al código de Emu. No hay archivos extraídos, material comercial ni instrucciones para saltar controles.

