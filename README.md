# Cumple cowboy de Carmen 🤠

Web de invitación para el sábado 3 de abril de 2027 en el CC Pablo Ruiz Picasso (Torremolinos).
Está pensada para el móvil y no la indexan los buscadores.

Dirección: https://chekerface.github.io/carmencowboycumple/

## Qué hay en cada archivo

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Todos los textos de la web, en el orden en que salen |
| `css/estilo.css` | Colores, fuentes y tamaños (los colores principales están al principio) |
| `js/main.js` | Envío del formulario, datos del evento, cuenta atrás y puertas del saloon |
| `cumple.ics` | Evento de calendario para iPhone y Outlook |
| `img/` | Recortes en formato `.webp`; `compartir.jpg` es la vista previa de WhatsApp |

## Cambios típicos

- **Formulario:** está hecho en `index.html` y envía las respuestas a tu Google Form, que las guarda en la hoja de Drive. Cada pregunta tiene un `name="entry.XXXX"`, que es su código en Google. Si cambias una pregunta o una opción en Google Forms, cámbiala igual en `index.html`: las opciones tienen que coincidir letra a letra. Si añades una pregunta nueva, vuelve a ejecutar el script `sacar-ids-formulario` para tener su código.
- **Cambiar un texto:** búscalo en `index.html` y edítalo. No toques lo que va entre `<` y `>`.
- **Cambiar una imagen:** sube la nueva a `img/` con el mismo nombre, o cambia el `src="img/..."` en `index.html`.
- **Cambiar la hora de fin:** en `js/main.js` (`fin`) y en `cumple.ics` (`DTEND`, en hora UTC: en abril se restan 2 horas).

Se puede editar desde la propia web de GitHub (botón del lápiz en cada archivo). Los cambios tardan uno o dos minutos en verse.
