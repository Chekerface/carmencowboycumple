/* =========================================================
   Cumple cowboy de Carmen · lo que se mueve en la web
   ========================================================= */

// 1) Google Form al que se envían las respuestas del formulario de la web
const FORMULARIO_ENVIO = 'https://docs.google.com/forms/d/e/1FAIpQLSd7qcDx3Jp7LUxKIfLdU8gcuZPegBdA9R7LL9JBXYny6Bwa7Q/formResponse';
const FORMULARIO_GOOGLE = 'https://docs.google.com/forms/d/e/1FAIpQLSd7qcDx3Jp7LUxKIfLdU8gcuZPegBdA9R7LL9JBXYny6Bwa7Q/viewform';

// 2) Datos del evento (se usan para la cuenta atrás y el calendario)
const EVENTO = {
  titulo: 'Cumple cowboy de Carmen 🤠',
  inicio: '2027-04-03T11:30:00+02:00',
  fin: '2027-04-03T20:00:00+02:00',
  lugar: 'Centro Cultural Pablo Ruiz Picasso, Calle de la Cruz 42, Torremolinos',
  detalles: 'Line dancing, picnic y juegos. Toda la info: https://chekerface.github.io/carmencowboycumple/'
};

document.documentElement.classList.add('js');

// ---------- Cuenta atrás ----------
(function cuentaAtras() {
  const el = document.getElementById('dias');
  const ms = new Date(EVENTO.inicio) - new Date();
  const dias = Math.ceil(ms / 86400000);
  el.textContent = dias > 0 ? dias : '¡Hoy!';
  if (dias <= 0) el.nextElementSibling.textContent = '';
})();

// ---------- Botón de Google Calendar ----------
(function googleCalendar() {
  const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent(EVENTO.titulo) +
    '&dates=' + utc(EVENTO.inicio) + '/' + utc(EVENTO.fin) +
    '&location=' + encodeURIComponent(EVENTO.lugar) +
    '&details=' + encodeURIComponent(EVENTO.detalles);
  document.getElementById('google-calendar').href = url;
})();

// ---------- Puertas de saloon ----------
(function puertas() {
  const boton = document.getElementById('abrir-puertas');
  const marco = document.getElementById('saloon');
  const pista = document.getElementById('pista-puertas');
  boton.addEventListener('click', () => {
    marco.classList.add('saloon--abierto');
    boton.setAttribute('aria-expanded', 'true');
    boton.tabIndex = -1;
    pista.textContent = '¡Adelante, forastera!';
    marco.querySelector('.saloon__indice a').focus({ preventScroll: true });
  });
})();

// ---------- Aparecer al hacer scroll ----------
(function aparecer() {
  const elementos = document.querySelectorAll('.aparece');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  elementos.forEach((el) => obs.observe(el));
})();

// ---------- Formulario (envía a Google Forms) ----------
(function formulario() {
  const form = document.getElementById('formulario');
  const error = document.getElementById('formulario-error');
  const gracias = document.getElementById('formulario-gracias');
  const boton = form.querySelector('.formulario__enviar');

  const mostrarError = (texto) => { error.textContent = texto; error.hidden = false; };

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    error.hidden = true;
    form.querySelectorAll('.campo--falta').forEach((c) => c.classList.remove('campo--falta'));

    // Comprobar las preguntas obligatorias
    const faltan = [...form.querySelectorAll('[required]')].filter((campo) =>
      campo.type === 'radio' ? !form.querySelector(`[name="${campo.name}"]:checked`) : !campo.value.trim()
    );
    if (faltan.length) {
      faltan.forEach((campo) => campo.closest('.campo').classList.add('campo--falta'));
      mostrarError('Falta tu nombre o decirme si vienes.');
      faltan[0].focus();
      return;
    }

    boton.disabled = true;
    boton.textContent = 'Enviando…';
    try {
      // Google no deja leer su respuesta (modo no-cors): si no hay error de red, se da por enviado
      // Solo se envían las preguntas con código de Google (entry.números)
      const datos = new URLSearchParams();
      new FormData(form).forEach((valor, nombre) => { if (/^entry\.\d+$/.test(nombre)) datos.append(nombre, valor); });
      await fetch(FORMULARIO_ENVIO, { method: 'POST', mode: 'no-cors', body: datos });
      form.reset();
      form.hidden = true;
      gracias.hidden = false;
      gracias.focus();
    } catch (e) {
      mostrarError('No se ha podido enviar. Revisa tu conexión o responde aquí: ' + FORMULARIO_GOOGLE);
    } finally {
      boton.disabled = false;
      boton.textContent = 'Me apunto al equipo';
    }
  });

  document.getElementById('otra-respuesta').addEventListener('click', () => {
    gracias.hidden = true;
    form.hidden = false;
    form.querySelector('input').focus();
  });
})();
