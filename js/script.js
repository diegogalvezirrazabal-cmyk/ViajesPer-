// =============================================================
// ViajesPerú — script.js
// Contenido repetido (tarjetas, reseñas, rutas, timeline) vive
// aquí como datos. Para agregar/editar algo, solo tocas estos
// arrays; el HTML se genera solo.
// =============================================================

const paquetes = [
  // sección: nuevos
  { sec:'nuevos', cat:'internacional', badge:'NUEVO', img:'paris.jpg', alt:'Torre Eiffel en París', titulo:'París Romántico', desc:'7 días en la ciudad del amor. Torre Eiffel, Louvre y Versalles.', precio:'$1,299' },
  { sec:'nuevos', cat:'internacional', badge:'NUEVO', img:'nueva-york.jpg', alt:'Puente y skyline de Nueva York', titulo:'Nueva York Express', desc:'5 días en la gran manzana. Manhattan, Central Park y Broadway.', precio:'$1,150' },
  { sec:'nuevos', cat:'internacional', badge:'NUEVO', img:'dubrovnik.jpg', alt:'Vista de un pueblo costero blanco al atardecer', titulo:'Costa Adriática', desc:'6 días recorriendo pueblos frente al mar y atardeceres inolvidables.', precio:'$1,380' },

  // sección: más vendidos
  { sec:'vendidos', img:'machu-picchu.jpg', alt:'Fortaleza inca, Machu Picchu', titulo:'Machu Picchu', desc:'4 días en la ciudadela inca. Tren, guía y hotel incluidos.', precio:'$450' },
  { sec:'vendidos', img:'cancun.jpg', alt:'Playa y hoteles de Cancún', titulo:'Cancún Todo Incluido', desc:'7 días en el Caribe. Hotel 5 estrellas frente al mar.', precio:'$980' },
  { sec:'vendidos', img:'santorini.jpg', alt:'Atardecer en Santorini', titulo:'Santorini Grecia', desc:'6 días en la isla más bella del Mediterráneo.', precio:'$1,650' },

  // sección: ofertas
  { sec:'ofertas', badge:'-30%', img:'bali.jpg', alt:'Templo flotante en Bali', titulo:'Bali Indonesia', desc:'8 días en el paraíso. Templos, playas y cultura balinesa.', precio:'$890', antes:'$1,270' },
  { sec:'ofertas', badge:'-25%', img:'kenia.jpg', alt:'Safari con jeep en Kenia', titulo:'Safari en Kenia', desc:'9 días de aventura africana. Big Five garantizado.', precio:'$2,100', antes:'$2,800' },
  { sec:'ofertas', badge:'-20%', img:'roma.jpg', alt:'Coliseo Romano de noche', titulo:'Roma Eterna', desc:'5 días en la ciudad eterna. Coliseo y Vaticano.', precio:'$1,040', antes:'$1,300' },

  // sección: catálogo (con filtro nacional/internacional)
  { sec:'catalogo', cat:'nacional', badge:'PERÚ', img:'machu-picchu.jpg', alt:'Fortaleza inca de Machu Picchu', titulo:'Machu Picchu', desc:'4 días. Ciudadela inca, tren panorámico y guía certificado.', precio:'$450' },
  { sec:'catalogo', cat:'nacional', badge:'PERÚ', img:'titicaca.jpg', alt:'Lago Titicaca desde la Isla del Sol', titulo:'Lago Titicaca', desc:'3 días. Islas flotantes, cultura uros y paisajes andinos.', precio:'$320' },
  { sec:'catalogo', cat:'internacional', badge:'EUROPA', img:'paris.jpg', alt:'Torre Eiffel en París', titulo:'París Romántico', desc:'7 días. Torre Eiffel, Louvre y crucero por el Sena.', precio:'$1,299' },
  { sec:'catalogo', cat:'internacional', badge:'CARIBE', img:'cancun.jpg', alt:'Playa y hoteles de Cancún', titulo:'Cancún Todo Incluido', desc:'7 días. Hotel 5 estrellas frente al mar con todo incluido.', precio:'$980' },
  { sec:'catalogo', cat:'internacional', badge:'ASIA', img:'japon.jpg', alt:'Pabellón dorado en Japón', titulo:'Japón Milenario', desc:'10 días. Tokio, Kioto, Osaka y Monte Fuji.', precio:'$2,100' },
  { sec:'catalogo', cat:'internacional', badge:'ÁFRICA', img:'kenia.jpg', alt:'Safari con jeep en Kenia', titulo:'Safari Kenia', desc:'9 días. Big Five, Masái Mara y lodge de lujo.', precio:'$2,100' },
];

// Nuevas rutas: ahora con foto real de fondo en vez de emoji
const rutas = [
  { img:'ruta-asia-sur.jpg', titulo:'Asia del Sur' },
  { img:'ruta-africa-oriental.jpg', titulo:'África Oriental' },
  { img:'ruta-america-sur.jpg', titulo:'América del Sur' },
  { img:'ruta-pacifico-sur.jpg', titulo:'Pacífico Sur' },
  { img:'ruta-escandinavia.jpg', titulo:'Escandinavia' },
];

const resenas = [
  { texto:'El viaje a Machu Picchu fue inolvidable. Todo perfectamente organizado y el guía excelente.', autor:'María G.', ciudad:'Lima, Perú' },
  { texto:'Viajamos a París y superaron todas nuestras expectativas. Atención al cliente excepcional.', autor:'Carlos R.', ciudad:'Arequipa, Perú' },
  { texto:'El safari en Kenia fue la experiencia de mi vida. Los precios son los mejores del mercado.', autor:'Ana L.', ciudad:'Cusco, Perú' },
];

const trayectoria = [
  { anio:2014, titulo:'Fundación', texto:'ViajesPerú nace en Lima con un equipo de 3 personas y el sueño de llevar a los peruanos al mundo.' },
  { anio:2016, titulo:'Expansión Nacional', texto:'Abrimos sucursales en Arequipa y Cusco, consolidándonos a nivel nacional.' },
  { anio:2018, titulo:'Premio al Mejor Servicio', texto:'Reconocidos como la mejor agencia de viajes del Perú por la Cámara de Turismo Nacional.' },
  { anio:2021, titulo:'Plataforma Digital', texto:'Lanzamos nuestra plataforma online para facilitar reservas desde cualquier lugar.' },
  { anio:2025, titulo:'Hoy', texto:'Más de 5,000 viajeros felices al año, 80 destinos y un equipo de 50 profesionales.' },
];

// ---- PLANTILLAS (generan el HTML a partir de los datos) ----
const tarjetaHTML = (p) => `
  <div class="col-12 col-md-6 col-lg-4">
    <div class="card-viaje" data-cat="${p.cat || ''}">
      <div class="card-img-wrap">
        <img src="assets/img/${p.img}" alt="${p.alt}" loading="lazy">
        ${p.badge ? `<span class="badge-oferta">${p.badge}</span>` : ''}
      </div>
      <div class="card-body p-4">
        <h3>${p.titulo}</h3>
        <p>${p.desc}</p>
        <div class="precio">${p.precio} ${p.antes ? `<del>${p.antes}</del>` : '<span>/ persona</span>'}</div>
        <a href="#contacto" class="btn-rosa" style="font-size:.78rem;padding:9px 20px;">Reservar</a>
      </div>
    </div>
  </div>`;

const rutaHTML = (r) => `
  <div class="col-6 col-md-4 col-lg-2">
    <div class="ruta" style="background-image:url('assets/img/${r.img}');">
      <div class="ruta-overlay"><h3>${r.titulo}</h3></div>
    </div>
  </div>`;

const resenaHTML = (r) => `
  <div class="col-12 col-md-4">
    <div class="resena">
      <div class="estrellas" aria-label="5 de 5 estrellas">★★★★★</div>
      <p>${r.texto}</p>
      <div class="autor">${r.autor} <span>— ${r.ciudad}</span></div>
    </div>
  </div>`;

const trayectoriaHTML = (t) => `
  <div class="timeline-item">
    <div class="anio">${t.anio}</div>
    <div class="tl-texto"><h3>${t.titulo}</h3><p>${t.texto}</p></div>
  </div>`;

// ---- RENDER: pinta cada sección en su contenedor ----
function renderTodo() {
  const pinta = (id, sec, plantilla) =>
    document.getElementById(id).innerHTML = paquetes.filter(p => p.sec === sec).map(plantilla).join('');

  pinta('grid-nuevos', 'nuevos', tarjetaHTML);
  pinta('grid-vendidos', 'vendidos', tarjetaHTML);
  pinta('grid-ofertas', 'ofertas', tarjetaHTML);
  document.getElementById('grid-catalogo').innerHTML = paquetes.filter(p => p.sec === 'catalogo').map(tarjetaHTML).join('');
  document.getElementById('grid-rutas').innerHTML = rutas.map(rutaHTML).join('');
  document.getElementById('grid-resenas').innerHTML = resenas.map(resenaHTML).join('');
  document.getElementById('grid-trayectoria').innerHTML = trayectoria.map(trayectoriaHTML).join('');
}

// ---- FILTRO DE CATÁLOGO (con animación de entrada) ----
function filtrar(btn, cat) {
  document.querySelectorAll('.tab').forEach(b => { b.classList.remove('activo'); b.setAttribute('aria-selected', 'false'); });
  btn.classList.add('activo');
  btn.setAttribute('aria-selected', 'true');

  document.querySelectorAll('#grid-catalogo > div').forEach(col => {
    const card = col.querySelector('.card-viaje');
    const coincide = cat === 'todos' || card.dataset.cat === cat;
    col.style.display = coincide ? 'block' : 'none';
    if (coincide) { card.classList.remove('entrando'); void card.offsetWidth; card.classList.add('entrando'); }
  });
}

// ---- INICIO ----
document.addEventListener('DOMContentLoaded', () => {
  renderTodo();

  // Música de fondo
  const audio = document.getElementById('musica-fondo');
  const btnMusica = document.getElementById('btn-musica');
  btnMusica.addEventListener('click', () => {
    const activa = audio.paused;
    if (activa) audio.play().catch(() => alert('Agrega tu archivo en assets/audio/musica-fondo.mp3 para reproducir música.'));
    else audio.pause();
    btnMusica.classList.toggle('sonando', activa);
    btnMusica.setAttribute('aria-pressed', String(activa));
    btnMusica.setAttribute('aria-label', activa ? 'Pausar música de fondo' : 'Activar música de fondo');
  });

  // Animación al hacer scroll (línea de tiempo)
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));

  // Formulario de contacto
  const form = document.getElementById('form-contacto');
  const confirmacion = document.getElementById('confirmacion-envio');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    confirmacion.textContent = '¡Mensaje enviado! Te contactaremos pronto.';
    confirmacion.style.display = 'block';
    form.reset();
  });
});
