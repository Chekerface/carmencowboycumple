# Cumple cowboy de Carmen 🤠

Web de invitación para el sábado 3 de abril de 2027 en el CC Pablo Ruiz Picasso (Torremolinos).
Está pensada para el móvil y no la indexan los buscadores.

Dirección: https://chekerface.github.io/carmencowboycumple/

## Qué hay en cada archivo

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Todos los textos de la web, en el orden en que salen |
| `css/estilo.css` | Colores, fuentes y tamaños (los colores principales están al principio) |
| `js/main.js` | Enlace del formulario, datos del evento, cuenta atrás y puertas del saloon |
| `cumple.ics` | Evento de calendario para iPhone y Outlook |
| `img/` | Recortes en formato `.webp`; `compartir.jpg` es la vista previa de WhatsApp |

## Cambios típicos

- **Poner el formulario:** en `js/main.js`, pega el enlace entre las comillas de `ENLACE_FORMULARIO = ''`.
- **Cambiar un texto:** búscalo en `index.html` y edítalo. No toques lo que va entre `<` y `>`.
- **Cambiar una imagen:** sube la nueva a `img/` con el mismo nombre, o cambia el `src="img/..."` en `index.html`.
- **Cambiar la hora de fin:** en `js/main.js` (`fin`) y en `cumple.ics` (`DTEND`, en hora UTC: en abril se restan 2 horas).

Se puede editar desde la propia web de GitHub (botón del lápiz en cada archivo). Los cambios tardan uno o dos minutos en verse.
