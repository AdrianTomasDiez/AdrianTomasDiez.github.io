const GAMES = [
  {
    id: 'demiurgo',
    index: '01',
    title: 'DEMIURGO',
    statusClass: 'live',
    statusText: 'Disponible · Windows',
    engine: 'Unreal Engine 5.9',
    year: '2026',
    version: 'v1.0.0 · 702 MB',
    heroImg: 'assets/demiurgo_1.jpg',
    tagline: 'Exploración cósmica y escala planetaria. Cinco mundos por reconstruir hasta encender el sol.',
    desc: 'Una experiencia serena pero profunda sin muertes ni castigos: aterriza en cinco planetas únicos, absorbe materiales con tu rayo, despliega zánganos recolectores y desbloquea fusiones hasta reavivar la estrella central.',
    lore: 'En un sistema apagado, una figura hecha de polvo estelar despierta sobre la superficie oxidada de Herrumbre. Los antiguos altares aguardan las aleaciones y fusiones necesarias —hierro fundido, fibras de carbono de Tizón, diamantes tallados de Prisma— para volver a prender el corazón del sol.',
    features: [
      'Cinco planetas con biomas, materiales y altares propios.',
      'Progresión en Escala hasta nivel 15, Rayo, Estallido y enjambre de zánganos.',
      'Vuelo libre entre mundos y audio diferenciado por material.',
      'Sin muertes, sin pérdidas y sin esperas obligatorias.'
    ],
    specs: [
      ['Motor', 'Unreal Engine 5.9'],
      ['Plataforma', 'Windows 10/11 (x64)'],
      ['Idioma', 'Español'],
      ['Tamaño', '702 MB (.zip)']
    ],
    downloadUrl: 'https://github.com/AdrianTomasDiez/Demiurgo/releases/latest',
    itchUrl: 'https://adriantomasdiez.itch.io/demiurgo',
    images: [
      { src: 'assets/demiurgo_1.jpg', cap: 'Demiurgo — El gigante cósmico junto al Sol y los cinco planetas' },
      { src: 'assets/demiurgo_2.jpg', cap: 'Demiurgo — Absorbiendo energía del núcleo planetario con los zánganos' },
      { src: 'assets/demiurgo_3.jpg', cap: 'Demiurgo — El altar de anillo y el zángano en Prisma' }
    ]
  },
  {
    id: 'koroverse',
    index: '02',
    title: 'KOROVERSE',
    statusClass: 'live',
    statusText: 'Disponible · Windows',
    engine: 'Godot 4.8',
    year: '2026',
    version: 'v1.0.0 · 60 MB',
    heroImg: 'assets/koroverse_1.jpg',
    tagline: 'RPG de aventura pixel-art con ciclo de día y noche, nueve jefes e iluminación dinámica.',
    desc: 'Un mundo pixel-art creado desde cero —personajes, criaturas, escenarios, tipografía, música y efectos— con Blender, Python y Godot 4.8. Descarga ligera lista para abrir y jugar.',
    lore: 'Más allá de la plaza del castillo, los senderos del valle cambian cuando cae la noche. Entre hogueras encendidas, setas que brillan en la oscuridad y cofres olvidados, un joven aventurero recorre un mundo lleno de pequeños pueblos, magos y misterios.',
    features: [
      'Ciclo de día/noche con iluminación dinámica y hogueras.',
      '9 jefes con patrones y frases propias.',
      'Todo el arte, la letra, la música y el logo hechos a medida.',
      'Ejecutable ligero para Windows (~60 MB en .zip).'
    ],
    specs: [
      ['Motor', 'Godot 4.8'],
      ['Herramientas', 'Blender 5.2 + Python'],
      ['Idioma', 'Español'],
      ['Tamaño', '60 MB (.zip)']
    ],
    downloadUrl: 'https://github.com/AdrianTomasDiez/KoroVerse/releases/latest',
    itchUrl: 'https://adriantomasdiez.itch.io/koroverse',
    images: [
      { src: 'assets/koroverse_1.jpg', cap: 'KoroVerse — Batalla contra Prismara, la dragona de cristal' },
      { src: 'assets/koroverse_2.jpg', cap: 'KoroVerse — Plaza del castillo al anochecer' },
      { src: 'assets/koroverse_3.jpg', cap: 'KoroVerse — Hoguera y bosque bioluminiscente de noche' }
    ]
  },
  {
    id: 'igorsouls',
    index: '03',
    title: 'IGORSOULS',
    statusClass: 'dev',
    statusText: 'En desarrollo · Rediseño visual',
    engine: 'Unreal Engine 5.9',
    year: 'TBA',
    version: 'Preversión (~65%)',
    heroImg: 'assets/igorsouls_1.jpg',
    tagline: 'Acción Souls-like en mundos de juguetes. En rediseño hacia un tono más adulto.',
    desc: 'Combate exigente (esquiva, parry, postura, memoria de botones y jefes por fases) escrito en C++ y dirigido por datos. Actualmente en reorientación artística hacia materiales creíbles e iluminación cinematográfica.',
    lore: 'Eres Garabato, el último dibujo dejado atrás cuando un niño dejó de jugar. Con el tiempo, su imaginación se ha agriado: los dulces se han vuelto hostiles, los soldaditos patrullan solos y algo oscuro se retuerce al final de la feria.',
    features: [
      'Sistema único de combate en C++ dirigido por datos (115 movimientos).',
      '4 zonas jugables: Desván, Villa Caramelo, Barrio de Juguete y Feria.',
      '5 conjuntos de armadura de 4 piezas, 13 armas y 3 jefes principales.',
      'Dirección futura: It Takes Two + Ratchet & Clank + luz más oscura.'
    ],
    specs: [
      ['Motor', 'Unreal Engine 5.9 (C++)'],
      ['Arte', 'Blender 5.2'],
      ['Estado', 'En rediseño estético'],
      ['Progreso', '~65%']
    ],
    downloadUrl: null,
    itchUrl: null,
    images: [
      { src: 'assets/igorsouls_1.jpg', cap: 'IgorSouls — Puerta del castillo (preversión)' },
      { src: 'assets/igorsouls_2.jpg', cap: 'IgorSouls — Doña Magdalena (preversión)' },
      { src: 'assets/igorsouls_3.jpg', cap: 'IgorSouls — Clases y enemigos (preversión)' }
    ]
  }
];

// --- HERO SLIDESHOW ---
const heroSlides = document.getElementById('hero-slides');
const heroPager = document.getElementById('hero-pager');
let activeHero = 0;
let heroTimer;

heroSlides.innerHTML = GAMES.map((g, i) =>
  `<div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${g.heroImg}')"></div>`
).join('');

heroPager.innerHTML = GAMES.map((g, i) =>
  `<button class="pager-btn ${i === 0 ? 'active' : ''}" data-i="${i}">${g.index}</button>`
).join('');

function setHero(idx) {
  activeHero = idx;
  const g = GAMES[idx];
  heroSlides.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === idx));
  heroPager.querySelectorAll('.pager-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
  document.getElementById('hero-meta').textContent = `${g.index} / ${g.statusText}`;
  document.getElementById('hero-title').textContent = g.title;
  document.getElementById('hero-sub').textContent = g.tagline;
  document.getElementById('hero-primary').href = `#${g.id}`;
  const sec = document.getElementById('hero-secondary');
  if (g.downloadUrl) {
    sec.href = g.downloadUrl;
    sec.textContent = `Descargar ${g.version.split(' ')[0]}`;
    sec.classList.remove('disabled');
  } else {
    sec.href = `#${g.id}`;
    sec.textContent = 'En desarrollo';
    sec.classList.add('disabled');
  }
}

heroPager.querySelectorAll('.pager-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setHero(Number(btn.dataset.i));
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHero((activeHero + 1) % GAMES.length), 6500);
  });
});
heroTimer = setInterval(() => setHero((activeHero + 1) % GAMES.length), 6500);
setHero(0);

// --- TOPBAR SCROLL ---
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => topbar.classList.toggle('scrolled', window.scrollY > 40));

// --- EDITORIAL GAME BANDS ---
const catalogo = document.getElementById('catalogo');
catalogo.innerHTML = GAMES.map((g, i) => `
  <article class="band ${i % 2 === 1 ? 'flip' : ''} reveal" id="${g.id}">
    <div class="band-inner">
      <div class="band-media" data-lb-src="${g.heroImg}" data-lb-cap="${g.title}">
        <img src="${g.heroImg}" alt="${g.title}" loading="lazy" />
      </div>
      <div class="band-copy">
        <div>
          <div class="band-index">
            <span>${g.index} / ${g.year}</span>
            <span class="status-tag ${g.statusClass}">${g.statusText}</span>
          </div>
          <h2>${g.title}</h2>
          <p class="band-desc">${g.desc}</p>
          <div class="band-meta">
            <div><span>Motor</span>${g.engine}</div>
            <div><span>Versión</span>${g.version}</div>
          </div>
        </div>
        <div class="band-actions">
          ${g.downloadUrl
            ? `<a class="btn btn-solid" href="${g.downloadUrl}" target="_blank" rel="noopener">Descargar</a>`
            : `<span class="btn btn-solid disabled">Próximamente</span>`}
          ${g.itchUrl
            ? `<a class="btn btn-line" href="${g.itchUrl}" target="_blank" rel="noopener">itch.io ↗</a>`
            : ''}
          <button class="btn btn-line" data-lore="${g.id}" type="button">Lore y ficha</button>
        </div>
      </div>
    </div>
  </article>
`).join('');

catalogo.querySelectorAll('.band-media').forEach(el => {
  el.addEventListener('click', () => openLightbox(el.dataset.lbSrc, el.dataset.lbCap));
});
catalogo.querySelectorAll('[data-lore]').forEach(btn => {
  btn.addEventListener('click', () => openLoreModal(btn.dataset.lore));
});

// --- CONTACT SHEET GALLERY ---
const galleryGrid = document.getElementById('gallery-grid');
const allImages = GAMES.flatMap(g => g.images.map(im => ({ ...im, gameId: g.id })));

function renderGallery(filter = 'all') {
  const list = filter === 'all' ? allImages : allImages.filter(x => x.gameId === filter);
  galleryGrid.innerHTML = list.map(x => `
    <div class="contact-item" data-src="${x.src}" data-cap="${x.cap}">
      <img src="${x.src}" alt="${x.cap}" loading="lazy" />
      <div class="contact-cap">${x.cap}</div>
    </div>
  `).join('');
  galleryGrid.querySelectorAll('.contact-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(el.dataset.src, el.dataset.cap));
  });
}
renderGallery();

document.querySelectorAll('#gallery-filters .filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#gallery-filters .filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

// --- LORE MODAL ---
const modal = document.getElementById('lore-modal');
function openLoreModal(id) {
  const g = GAMES.find(x => x.id === id);
  if (!g) return;
  document.getElementById('lm-eyebrow').textContent = `${g.index} / ${g.engine} — ${g.statusText}`;
  document.getElementById('lm-title').textContent = g.title;
  document.getElementById('lm-desc').textContent = g.desc;
  document.getElementById('lm-lore').textContent = g.lore;
  document.getElementById('lm-features').innerHTML = g.features.map(f => `<li>${f}</li>`).join('');
  document.getElementById('lm-specs').innerHTML = g.specs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const actions = document.getElementById('lm-actions');
  actions.innerHTML =
    (g.downloadUrl ? `<a class="btn btn-solid" href="${g.downloadUrl}" target="_blank" rel="noopener">Descargar para Windows</a>` : `<span class="btn btn-solid disabled">Próximamente</span>`) +
    (g.itchUrl ? `<a class="btn btn-line" href="${g.itchUrl}" target="_blank" rel="noopener">Ver en itch.io ↗</a>` : '');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLoreModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeLoreModal));

// --- LIGHTBOX ---
const lb = document.getElementById('lightbox');
function openLightbox(src, cap) {
  document.getElementById('lb-img').src = src;
  document.getElementById('lb-cap').textContent = cap || '';
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
}
document.getElementById('lb-close').addEventListener('click', closeLightbox);
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (lb.classList.contains('open')) closeLightbox();
    else if (modal.classList.contains('open')) closeLoreModal();
  }
});

// --- SCROLL REVEAL ---
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
