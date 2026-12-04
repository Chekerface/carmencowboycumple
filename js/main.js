/* =========================================================
   Cumple cowboy de Carmen · lo que se mueve en la web
   ========================================================= */

// 1) Pega aquí el "ENLACE PARA LA WEB" que te da el script del formulario
//    (termina en ?embedded=true). Mientras esté vacío, sale un aviso.
const ENLACE_FORMULARIO = 'https://docs.google.com/forms/d/e/1FAIpQLSd7qcDx3Jp7LUxKIfLdU8gcuZPegBdA9R7LL9JBXYny6Bwa7Q/viewform?embedded=true';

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

// ---------- Formulario de Google ----------
(function formulario() {
  if (!ENLACE_FORMULARIO) return;
  const iframe = document.getElementById('formulario');
  iframe.src = ENLACE_FORMULARIO;
  iframe.hidden = false;
  document.getElementById('formulario-aviso').hidden = true;
})();
