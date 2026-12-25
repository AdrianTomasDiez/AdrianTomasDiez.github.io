const GAMES = [
  {
    id: 'demiurgo',
    title: 'Demiurgo',
    accent: 'linear-gradient(90deg, #38bdf8, #818cf8)',
    status: 'ready',
    statusText: 'Jugable · Windows',
    engine: 'Unreal Engine 5.9',
    tagline: 'Aventura cósmica de exploración, recolección y escala planetaria.',
    cover: 'assets/demiurgo_1.jpg',
    images: [
      { src: 'assets/demiurgo_1.jpg', cap: 'Demiurgo — Absorbiendo energía del núcleo planetario (sin HUD)' },
      { src: 'assets/demiurgo_2.jpg', cap: 'Demiurgo — Altar activo y zángano en órbita (sin HUD)' },
      { src: 'assets/demiurgo_3.jpg', cap: 'Demiurgo — Cristales y cúpula hexagonal de Prisma (sin HUD)' },
      { src: 'assets/demiurgo_4.jpg', cap: 'Demiurgo — El Sol y los cinco planetas del sistema' }
    ],
    desc: 'Una experiencia relajada pero profunda sin castigos ni muertes: explora cinco planetas únicos, absorbe materiales con tu rayo, despliega zánganos recolectores y desbloquea fusiones hasta encender el sol.',
    features: [
      'Cinco planetas con biomas, materiales y altares propios (Herrumbre, Prisma, Tizón...).',
      'Progresión en Escala (hasta Escala 15) con Rayo, Estallido y enjambre de zánganos.',
      'Vuelo libre entre mundos y sonidos diferenciados por cada material.',
      'Sin muertes, sin pérdidas y sin esperas obligatorias.'
    ],
    lore: 'En un sistema apagado, una figura hecha de polvo estelar despierta sobre la superficie oxidada de Herrumbre. Los antiguos altares aguardan las aleaciones y fusiones necesarias —hierro fundido, fibras de carbono de Tizón, diamantes tallados de Prisma— para volver a prender el corazón del sol.',
    specs: [
      { k: 'Motor', v: 'Unreal Engine 5.9' },
      { k: 'Plataforma', v: 'Windows 10/11 (x64)' },
      { k: 'Idioma', v: 'Español' },
      { k: 'Versión', v: 'v1.0.0 (~702 MB .zip)' }
    ],
    downloadUrl: 'https://github.com/AdrianTomasDiez/Demiurgo/releases/latest',
    itchUrl: 'https://adriantomasdiez.itch.io/demiurgo',
    dlNote: 'Descarga gratis desde GitHub Releases (v1.0.0 · 702 MB) o itch.io. En Windows: «Más información» → «Ejecutar de todas formas».'
  },
  {
    id: 'koroverse',
    title: 'KoroVerse',
    accent: 'linear-gradient(90deg, #34d399, #f59e0b)',
    status: 'ready',
    statusText: 'Jugable · Windows',
    engine: 'Godot 4.8',
    tagline: 'RPG de aventura pixel-art con ciclo de día/noche, jefes e iluminación dinámica.',
    cover: 'assets/koroverse_2.png',
    images: [
      { src: 'assets/koroverse_1.png', cap: 'KoroVerse — Plaza central del castillo' },
      { src: 'assets/koroverse_2.png', cap: 'KoroVerse — Exploración y combate' },
      { src: 'assets/koroverse_3.png', cap: 'KoroVerse — Iluminación nocturna y hogueras' }
    ],
    desc: 'Un mundo pixel-art creado completamente desde cero (personajes, criaturas, escenarios, tipografía, música y efectos) con Blender, Python y Godot 4.8.',
    features: [
      'Ciclo de día y noche con iluminación dinámica, hogueras y setas bioluminiscentes.',
      '9 jefes con mecánicas y frases propias (Prismara, Señor de la Ceniza, El Director...).',
      'Sprites, escenarios, iconos y logo propios sin recursos de terceros.',
      'Ejecutable ligero (~125 MB sin comprimir / ~60 MB en .zip).'
    ],
    lore: 'Más allá de la plaza del castillo, los senderos del valle cambian cuando cae la noche. Entre hogueras encendidas, setas que brillan en la oscuridad y cofres olvidados, un joven aventurero recorre un mundo lleno de pequeños pueblos, magos y misterios.',
    specs: [
      { k: 'Motor', v: 'Godot 4.8' },
      { k: 'Herramientas', v: 'Blender 5.2 + Python' },
      { k: 'Idioma', v: 'Español' },
      { k: 'Versión', v: 'v1.0.0 (~60 MB .zip)' }
    ],
    downloadUrl: 'https://github.com/AdrianTomasDiez/KoroVerse/releases/latest',
    itchUrl: 'https://adriantomasdiez.itch.io/koroverse',
    dlNote: 'Descarga gratis desde GitHub Releases (v1.0.0 · 60 MB) o itch.io. En Windows: «Más información» → «Ejecutar de todas formas».'
  },
  {
    id: 'igorsouls',
    title: 'IgorSouls (título provisional)',
    accent: 'linear-gradient(90deg, #a78bfa, #f472b6)',
    status: 'dev',
    statusText: 'En desarrollo · Rediseño visual',
    engine: 'Unreal Engine 5.9',
    tagline: 'Acción Souls-like dentro de mundos de juguetes con un giro más adulto.',
    cover: 'assets/igorsouls_1.jpg',
    images: [
      { src: 'assets/igorsouls_1.jpg', cap: 'IgorSouls — Puerta del castillo de Villa Caramelo (render 4K sin HUD)' },
      { src: 'assets/igorsouls_2.jpg', cap: 'IgorSouls — Enfrentamiento contra Doña Magdalena (render 4K sin HUD)' },
      { src: 'assets/igorsouls_3.jpg', cap: 'IgorSouls — Escuadrón de armaduras y enemigos (render 4K sin HUD)' }
    ],
    desc: 'Combate exigente tipo Dark Souls (esquiva, parry, postura, memoria de botones y jefes por fases) ambientado en un universo de juguetes. En rediseño visual hacia un tono más adulto (inspirado en It Takes Two y Ratchet & Clank).',
    features: [
      'Un solo sistema de combate en C++ dirigido por datos (115 movimientos).',
      '4 zonas jugables: El Desván, Villa Caramelo, Barrio de Juguete y Feria de Medianoche.',
      '5 conjuntos de armadura de 4 piezas, 13 armas y 3 jefes principales.',
      'Próximo paso: materiales creíbles, iluminación más oscura y menús sobrios.'
    ],
    lore: 'Eres Garabato, el último dibujo dejado atrás cuando un niño dejó de jugar. Con el paso del tiempo, su imaginación se ha agriado: los dulces se han vuelto hostiles, los soldaditos patrullan solos y algo oscuro se retuerce al final de la feria.',
    specs: [
      { k: 'Motor', v: 'Unreal Engine 5.9 (C++)' },
      { k: 'Arte', v: 'Blender 5.2' },
      { k: 'Estado', v: 'Preversión (~65%)' },
      { k: 'Nota', v: 'En rediseño estético' }
    ],
    downloadUrl: '#',
    dlNote: 'Próximamente: se publicará al completar el rediseño visual y el pulido de combate.'
  }
];

// Render tarjetas de juegos
const gamesGrid = document.getElementById('games-grid');
gamesGrid.innerHTML = GAMES.map(g => `
  <article class="game-card reveal" data-game="${g.id}" style="--card-accent: ${g.accent}">
    <div class="card-cover">
      <div class="card-badges">
        <span class="status-pill ${g.status}">${g.statusText}</span>
        <span class="engine-pill">${g.engine}</span>
      </div>
      <img src="${g.cover}" alt="${g.title}" loading="lazy" />
    </div>
    <div class="card-body">
      <h3>${g.title}</h3>
      <p>${g.tagline}</p>
      <div class="card-foot">
        <span>Ver galería, lore y descarga</span>
        <span>→</span>
      </div>
    </div>
  </article>
`).join('');

// Render galería filtrable
const galleryGrid = document.getElementById('gallery-grid');
const allImages = GAMES.flatMap(g => g.images.map(img => ({ ...img, gameId: g.id, gameTitle: g.title })));

function renderGallery(filter = 'all') {
  const list = filter === 'all' ? allImages : allImages.filter(i => i.gameId === filter);
  galleryGrid.innerHTML = list.map(i => `
    <div class="gallery-item" data-src="${i.src}" data-cap="${i.cap}">
      <img src="${i.src}" alt="${i.cap}" loading="lazy" />
      <div class="gallery-cap">${i.cap}</div>
    </div>
  `).join('');
  galleryGrid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(el.dataset.src, el.dataset.cap));
  });
}
renderGallery();

document.querySelectorAll('#gallery-filters .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#gallery-filters .chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

// Modal detalle
const modal = document.getElementById('game-modal');
const modalImg = document.getElementById('modal-img');
const modalThumbs = document.getElementById('modal-thumbs');
let currentGame = null;
let currentIdx = 0;

function updateModalImage() {
  if (!currentGame) return;
  const img = currentGame.images[currentIdx];
  modalImg.src = img.src;
  modalImg.alt = img.cap;
  modalThumbs.querySelectorAll('img').forEach((t, i) => t.classList.toggle('active', i === currentIdx));
}

function openGameModal(id) {
  currentGame = GAMES.find(g => g.id === id);
  if (!currentGame) return;
  currentIdx = 0;

  const statusEl = document.getElementById('modal-status');
  statusEl.textContent = currentGame.statusText;
  statusEl.className = `status-pill ${currentGame.status}`;
  document.getElementById('modal-engine').textContent = currentGame.engine;
  document.getElementById('modal-title').textContent = currentGame.title;
  document.getElementById('modal-tagline').textContent = currentGame.tagline;
  document.getElementById('modal-desc').textContent = currentGame.desc;
  document.getElementById('modal-lore').textContent = currentGame.lore;
  document.getElementById('modal-features').innerHTML = currentGame.features.map(f => `<li>${f}</li>`).join('');
  document.getElementById('modal-specs').innerHTML = currentGame.specs.map(s => `
    <div class="spec-box"><small>${s.k}</small><span>${s.v}</span></div>
  `).join('');

  modalThumbs.innerHTML = currentGame.images.map((img, i) =>
    `<img src="${img.src}" alt="${img.cap}" data-i="${i}" />`
  ).join('');
  modalThumbs.querySelectorAll('img').forEach(t => {
    t.addEventListener('click', () => { currentIdx = Number(t.dataset.i); updateModalImage(); });
  });
  updateModalImage();

  const dl = document.getElementById('modal-download');
  dl.href = currentGame.downloadUrl;
  dl.classList.toggle('disabled', currentGame.downloadUrl === '#');
  dl.textContent = currentGame.downloadUrl === '#' ? 'Próximamente' : 'Descargar para Windows';
  const itch = document.getElementById('modal-itch');
  if (itch) {
    if (currentGame.itchUrl) { itch.href = currentGame.itchUrl; itch.style.display = 'inline-flex'; }
    else { itch.style.display = 'none'; }
  }
  document.getElementById('modal-dl-note').textContent = currentGame.dlNote;

  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === 'resumen'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-resumen'));

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeGameModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.game-card').forEach(card => {
  card.addEventListener('click', () => openGameModal(card.dataset.game));
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

document.querySelectorAll('.stack-card').forEach(card => {
  card.addEventListener('click', () => openGameModal(card.dataset.open));
});

modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeGameModal));
document.getElementById('modal-prev').addEventListener('click', () => {
  if (!currentGame) return;
  currentIdx = (currentIdx - 1 + currentGame.images.length) % currentGame.images.length;
  updateModalImage();
});
document.getElementById('modal-next').addEventListener('click', () => {
  if (!currentGame) return;
  currentIdx = (currentIdx + 1) % currentGame.images.length;
  updateModalImage();
});
modalImg.addEventListener('click', () => {
  if (!currentGame) return;
  const img = currentGame.images[currentIdx];
  openLightbox(img.src, img.cap);
});

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
function openLightbox(src, cap) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = cap || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    else if (modal.classList.contains('open')) closeGameModal();
  }
});

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Fondo de partículas animadas
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h, particles = [];
const mouse = { x: -1000, y: -1000 };

function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
resize();

for (let i = 0; i < 70; i++) {
  particles.push({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
    r: Math.random() * 1.7 + 0.5, a: Math.random() * 0.42 + 0.12
  });
}

function tick() {
  ctx.clearRect(0, 0, w, h);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
    if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
    const dx = p.x - mouse.x, dy = p.y - mouse.y;
    const d = Math.hypot(dx, dy);
    if (d < 130) { p.x += (dx / d) * 0.55; p.y += (dy / d) * 0.55; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(186, 230, 253, ${p.a})`;
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
tick();
