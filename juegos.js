const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const azar = n => Math.floor(Math.random() * n);
const visible = (el, f) => new IntersectionObserver(e => f(e.at(-1).isIntersecting)).observe(el);

visible($('.puertas'), v => $('.barra').classList.toggle('solida', !v));

// Portada: se abre la puerta que tocas. En móvil, el primer toque abre y «Entrar» lleva al juego
const puertas = $$('.puerta');
const abre = p => puertas.forEach(q => q.classList.toggle('abierta', q === p));
puertas.forEach(p => {
  p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') abre(p); });
  $('.canto', p).addEventListener('click', () => { abre(p); $('.boton', p).focus({ preventScroll: true }); });
});

// Demiurgo: al mantener pulsado, los planetas alimentan el sol hasta que la corteza salta
{
  const sec = $('.demiurgo'), sis = $('.sistema'), sol = $('.sol'), pista = $('.pista', sis), cv = $('.rios', sis), c = cv.getContext('2d'), pintaSol = creaSol($('.astros', sis));
  if (!pintaSol) sis.classList.add('sin-gl');
  const colores = { herrumbre: '255,138,61', cuprea: '63,224,200', tizon: '95,135,255', aurea: '255,210,61', prisma: '224,139,255' };
  const planetas = Object.entries(colores).map(([id, color], i) => { const im = new Image(); im.src = `assets/demiurgo/p_${id}.webp`; return { im, color, a: i * 1.257 + .5, r: [.62, .8, .7, .94, .86][i], v: [.13, .085, .11, .06, .072][i], tira: 0, x: 0, y: 0 }; });
  let W, H, k, radio, tam, carga = 0, fuego = 0, boom = -1, pulsa = false, lleno = false, trozos = [], chispas = [], ant = 0, reloj = 40, va = false, calidad = 1, lento = 0;
  const mide = () => {
    k = Math.min(devicePixelRatio, 1.5); W = sis.clientWidth; H = sis.clientHeight; radio = Math.min(H * .19, W * .28); tam = Math.max(26, Math.min(58, W * .038));
    cv.width = W * k; cv.height = H * k; sol.style.width = radio * 2 + 'px';
  };
  const enciende = () => {
    lleno = true; pulsa = false; boom = 0; pista.textContent = 'Sol encendido. En el juego cuesta un poco más.';
    for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, v = radio * (1.6 + Math.random() * 5); trozos.push({ a, d: radio * (.7 + Math.random() * .3), v, g: Math.random() * 6, w: azar(9) - 4, t: radio * (.03 + Math.random() ** 2 * .2), vida: 1.6 + Math.random(), p: Array.from({ length: 7 }, (_, j) => [j * .9 + Math.random() * .6, .4 + Math.random() * .6]) }); }
    for (let i = 0; i < 150; i++) { const a = Math.random() * 6.28, v = radio * (1.5 + Math.random() * 8); chispas.push({ x: Math.cos(a) * radio, y: Math.sin(a) * radio, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: .7 + Math.random() * 1.3 }); }
  };
  // Un río de luz: sale ancho del planeta, se curva y entra en el sol
  const rio = p => {
    const d = Math.hypot(p.x, p.y) || 1, nx = -p.y / d, ny = p.x / d, fx = p.x / d * radio * .86, fy = p.y / d * radio * .86, cx = (p.x + fx) / 2 + nx * d * .3, cy = (p.y + fy) / 2 + ny * d * .3, N = 26, corta = Math.min(1, p.tira * 1.25);
    const en = t => [(1 - t) ** 2 * p.x + 2 * t * (1 - t) * cx + t * t * fx, (1 - t) ** 2 * p.y + 2 * t * (1 - t) * cy + t * t * fy];
    const g = c.createLinearGradient(p.x, p.y, fx, fy), ini = Math.min(.4, tam * p.tam * .8 / d), punta = u => Math.min(1, u * 7) * Math.min(1, (1 - u) * 4) ** .7;
    g.addColorStop(0, `rgba(${p.color},.9)`); g.addColorStop(.6, `rgba(${p.color},.75)`); g.addColorStop(1, 'rgba(255,200,120,.9)');
    for (const [ancho, op] of [[1.5, .05], [1.15, .07], [.85, .10], [.6, .14], [.38, .28], [.22, .5], [.09, .95]]) {
      const lado = [[], []];
      for (let i = 0; i <= N; i++) { const u = i / N, t = ini + (corta - ini) * u, [x, y] = en(t), [x2, y2] = en(t + .01), l = Math.hypot(x2 - x, y2 - y) || 1, w = tam * p.tam * ancho * (.95 - .5 * u + .13 * Math.sin(t * 13 - reloj * 9 + p.r * 20)) * p.tira * punta(u); lado[0].push([x - (y2 - y) / l * w, y + (x2 - x) / l * w]); lado[1].unshift([x + (y2 - y) / l * w, y - (x2 - x) / l * w]); }
      c.beginPath(); [...lado[0], ...lado[1]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.globalAlpha = op * p.tira; c.fillStyle = ancho < .1 ? '#fff6e0' : g; c.fill();
    }
    if (corta === 1) { const q = c.createRadialGradient(fx, fy, 0, fx, fy, tam * 1.3); q.addColorStop(0, `rgba(255,235,200,${.8 * p.tira})`); q.addColorStop(.35, `rgba(${p.color},${.35 * p.tira})`); q.addColorStop(1, `rgba(${p.color},0)`); c.globalAlpha = 1; c.fillStyle = q; c.beginPath(); c.arc(fx, fy, tam * 1.3, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const t = (i / 14 + reloj * .55) % 1; if (t > corta) continue; const [x, y] = en(t), s = Math.sin(i * 7.3) * tam * p.tam * .6 * (1 - t * .6); c.globalAlpha = p.tira * .9; c.beginPath(); c.arc(x + nx * s, y + ny * s, 1.1 + (i % 3) * .6, 0, 7); c.fill(); }
  };
  const planeta = p => {
    const s = tam * p.tam, tiembla = p.tira * 2.2; c.globalAlpha = 1; c.drawImage(p.im, p.x - s + (Math.random() - .5) * tiembla, p.y - s + (Math.random() - .5) * tiembla, s * 2, s * 2);
    const d = Math.hypot(p.x, p.y) || 1, g = c.createLinearGradient(p.x - p.x / d * s, p.y - p.y / d * s, p.x + p.x / d * s, p.y + p.y / d * s);   // la cara que no mira al sol, en sombra
    g.addColorStop(.35, 'rgba(6,5,24,0)'); g.addColorStop(1, 'rgba(6,5,24,.82)'); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, s * .97, 0, 7); c.fill();
  };
  const pinta = t => {
    const dt = Math.min((t - ant) / 1000, .05); ant = t; if (!quieto) reloj += dt;
    lento = lento * .95 + dt * .05; if (lento > .024 && calidad > .4) { calidad *= .75; lento = .012; }   // si el equipo va justo, baja la resolución del sol
    if (!lleno) carga = Math.max(0, Math.min(1, carga + (pulsa ? dt / 2.8 : -dt / 4)));
    if (carga === 1 && !lleno) enciende();
    if (boom >= 0) boom += dt;
    fuego = lleno ? Math.min(1, fuego + dt / 1.5) : Math.max(0, fuego - dt * 2);
    sec.style.setProperty('--v', (lleno ? .6 + fuego * .4 : carga * .6).toFixed(3));
    const tiembla = quieto ? 0 : lleno ? Math.max(0, .5 - boom) * 26 : carga ** 2 * 5; sis.style.transform = tiembla > .1 ? `translate(${(Math.random() - .5) * tiembla}px,${(Math.random() - .5) * tiembla}px)` : '';
    if (pintaSol) pintaSol(W, H, k * calidad, radio * (1 + carga * .06 + fuego * .10), reloj, carga, fuego, boom < 3 ? boom : -1);
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); c.translate(W / 2, H * .42);
    planetas.forEach((p, i) => {
      p.a += dt * p.v * (quieto ? 0 : 1); p.x = Math.cos(p.a) * W * .47 * p.r; p.y = Math.sin(p.a) * H * .33 * p.r; p.tam = .92 + Math.sin(p.a) * .30;
      p.tira += ((pulsa && carga > i * .07 ? 1 : 0) - p.tira) * Math.min(1, dt * (pulsa ? 2.6 : 5));
    });
    // Los de detrás primero, y el sol los tapa
    const orden = [...planetas].sort((p, q) => p.y - q.y); orden.filter(p => p.y < 0).forEach(planeta);
    c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 1; c.beginPath(); c.arc(0, 0, radio * (1 + carga * .06 + fuego * .10), 0, 7); c.fill();
    c.globalCompositeOperation = 'lighter'; planetas.forEach(p => p.tira > .02 && rio(p));
    chispas = chispas.filter(m => (m.vida -= dt) > 0); if (lleno && !quieto && chispas.length < 60) { const a = Math.random() * 6.28, v = radio * (.25 + Math.random() * .7); chispas.push({ x: Math.cos(a) * radio, y: Math.sin(a) * radio, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1 + Math.random() * 1.6 }); }
    c.lineCap = 'round'; for (const m of chispas) { m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= 1 - dt * .9; m.vy *= 1 - dt * .9; c.globalAlpha = Math.min(1, m.vida); c.strokeStyle = '#ffc46b'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(m.x - m.vx * .035, m.y - m.vy * .035); c.stroke(); }
    c.globalCompositeOperation = 'source-over';
    trozos = trozos.filter(o => (o.vida -= dt) > 0);
    for (const o of trozos) { o.d += o.v * dt; o.g += o.w * dt; const x = Math.cos(o.a) * o.d, y = Math.sin(o.a) * o.d; c.save(); c.translate(x, y); c.rotate(o.g); c.globalAlpha = Math.min(1, o.vida * 1.5); c.beginPath(); o.p.forEach(([a, l], i) => c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * l * o.t, Math.sin(a) * l * o.t)); c.closePath(); const q = c.createLinearGradient(-o.t, 0, o.t, 0); q.addColorStop(0, '#ff8a2e'); q.addColorStop(.35, '#4a2a22'); q.addColorStop(1, '#17111a'); c.fillStyle = q; c.fill(); c.restore(); }
    c.globalAlpha = 1; orden.filter(p => p.y >= 0).forEach(planeta);
    if (va) requestAnimationFrame(pinta);
  };
  const empieza = () => { if (lleno) { lleno = false; carga = 0; boom = -1; } pulsa = true; pista.textContent = 'No sueltes…'; };
  const suelta = () => { if (pulsa) { pulsa = false; pista.textContent = 'Casi. Mantén pulsado el sol'; } };
  sol.addEventListener('pointerdown', e => { sol.setPointerCapture(e.pointerId); empieza(); });
  ['pointerup', 'pointercancel', 'blur'].forEach(n => sol.addEventListener(n, suelta));
  sol.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) empieza(); } });
  sol.addEventListener('keyup', suelta); sol.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('resize', mide); mide();
  visible(sis, v => { if (v && !va) { va = true; ant = performance.now(); requestAnimationFrame(pinta); } va = v; });
}

// KoroVerse
{
  const sec = $('.koroverse'); $('input', sec).addEventListener('input', e => sec.style.setProperty('--n', e.target.value));
  const jefes = [
    ['jabali', 'El Rey Colmillo', 'Soberano de la bellota', '¡El trigo es de TODOS! Por eso no lo toca NADIE.'],
    ['lobo', 'Fauces de Luna', 'La que aúlla a deshoras', 'Si me duermo… ¿quién vela? ¿QUIÉN VELA?'],
    ['seta', 'Su Majestad Micelia', 'Reina de todo lo húmedo', '¿Respirar aquí? Eso se paga. Lo pone ahí, en pequeñito.'],
    ['golem', 'El Gran Engranaje', 'Máquina sin botón de apagado', 'DESCANSAR: FUNCIÓN NO ENCONTRADA.'],
    ['dragon', 'Prismara', 'Dragona de cristal', 'Qué bonito eres. Quédate quieto. Para siempre.'],
    ['liche', 'Lich Morbus', 'Presidente de la comunidad', 'Artículo 13: los vivos ocupáis el sitio de los míos. ¡Fuera!'],
    ['ceniza', 'Señor de la Ceniza', 'El que apagó el sol', 'Lo recordé un solo día. Con un día basta para quemarlo todo.'],
    ['hielo', 'El Coloso Mudo', 'Guardián del último silencio', '…'],
    ['director', 'El Director', 'Maestro del Silencio', 'Te he dicho mi nombre cuatro veces. Es la primera que me escuchas.']];
  const grande = $('.jefe .bicho'), fila = $('.fila');
  const pon = i => {
    const [id, nombre, cargo, frase] = jefes[i];
    grande.style.setProperty('--b', `url(assets/koro/j_${id}.png)`); $('.jefe .frase').textContent = frase; $('.jefe h3').textContent = nombre; $('.jefe .cargo').textContent = cargo;
    $$('button', fila).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); grande.classList.remove('pega'); void grande.offsetWidth; grande.classList.add('pega');
  };
  grande.addEventListener('animationend', () => grande.classList.remove('pega'));
  jefes.forEach(([id, nombre], i) => { const b = document.createElement('button'); b.setAttribute('aria-label', nombre); b.innerHTML = `<i class="bicho" style="--b:url(assets/koro/j_${id}.png)"></i>`; b.addEventListener('click', () => pon(i)); fila.append(b); });
  pon(0);
}

// La Casa Gana
{
  const gente = [
    ['abuela', 'La abuela', 'Pone el garaje, la idea y la mala leche.', '¡El enchufe, criatura! ¡EL ENCHUFE!'],
    ['anselmo', 'Don Anselmo', 'No ve tres en un burro. Pero se duerme encima de la máquina.', '¡Que me compro otra dentadura!'],
    ['paco', 'Paco', 'Le pega a la máquina: se atasca el doble.', '¡¡A la porra las bombonas!!'],
    ['paqui', 'Paqui', 'Mira a todas partes. Contenta, trae a dos amigas.', '¡¡Y la del tercero sin enterarse!!'],
    ['yoni', 'El Yoni', 'Cuela monedas falsas. Suenan a chapa.', '¡¡ME COMPRO OTRA RUEDA!!'],
    ['virtudes', 'Sor Virtudes', 'Un tiburón al póker. Si ella mira, nadie se atreve a nada.', '¡¡GLORIA EN EFECTIVO!!'],
    ['manolo', 'Manolo', 'Sabe quién ha cobrado hoy. Pregúntale.', '¡¡INVITO A TODOS!! ¡¡NO, ESPERA!!'],
    ['trini', 'La Trini', 'Se ríe y la mira todo el mundo. Aprovecha.', '¡¡PELUQUERÍA CON DOS SILLONES!!'],
    ['puri', 'Puri', 'Si su hermana pierde, ella se anima.', '¡¡YA NO SOMOS IGUALES!!'],
    ['mari', 'Mari', 'Si su hermana pierde, ella se anima.', '¡¡ME OPERO Y NO NOS PARECEMOS!!'],
    ['cifuentes', 'Cifuentes', 'Nota si falta dinero del bote, aunque no te vea.', '¡¡NO SÉ DÓNDE APUNTARLO!!'],
    ['eusebio', 'Eusebio', 'La cartera más gorda del pueblo. Entristece a quien tiene al lado.', '¡¡PANTEÓN CON PISCINA!!'],
    ['municipal', 'El municipal', 'Si llama a la puerta, esto es un club de lectura.', 'Yo no he estado aquí.'],
    ['prospero', 'Don Próspero', 'Dueño del Gran Casino. Aún no sabe quién eres.', 'Compro la máquina. Y el garaje.']];
  const fondos = ['#e8a33d', '#4f9d8c', '#c94f3d', '#7a6fb0', '#d98aa0', '#5d8fc4'];
  const pierde = ['La casa gana.', 'Casi. La casa gana.', 'Qué mala suerte. Otra vez.', 'La próxima es la buena, seguro.', 'La abuela te da las gracias.'];
  const cara = i => `<li style="aspect-ratio:.92;background:${fondos[i % 6]}"><img src="assets/casa/v_${gente[i][0]}.webp" alt=""></li>`;
  const maq = $('.maquina'), pal = $('.palanca'), marc = $('.marcador'), rod = $$('.rodillos>div'), son = $('.sonido'), N = gente.length;
  const suena = f => { if (son.getAttribute('aria-pressed') === 'true') { const a = new Audio(`assets/audio/${f}.mp3`); a.volume = .6; a.play().catch(() => {}); } };
  son.addEventListener('click', () => { const s = son.getAttribute('aria-pressed') !== 'true'; son.setAttribute('aria-pressed', s); son.textContent = s ? 'Quitar sonido' : 'Activar sonido'; suena('SFX_Moneda_1'); });
  let caja = 0, tiradas = 0, puesto = [4, 0, 5];
  const tiras = rod.map((r, k) => { const u = document.createElement('ul'); u.innerHTML = cara(puesto[k]); r.append(u); return u; });
  pal.addEventListener('click', () => {
    pal.disabled = true; pal.classList.add('baja'); maq.classList.remove('gordo'); suena('SFX_Palanca'); setTimeout(() => pal.classList.remove('baja'), 260); marc.textContent = '…';
    // La quinta tirada siempre es premio, para que se vea; después, una de cada siete
    const gordo = ++tiradas === 5 || (tiradas > 5 && !azar(7)), g = azar(N);
    const sale = gordo ? [g, g, g] : [azar(N), azar(N), azar(N)]; if (!gordo && sale[0] === sale[1] && sale[1] === sale[2]) sale[2] = (sale[2] + 1) % N;
    Promise.all(tiras.map((u, k) => {
      const vueltas = 14 + k * 7; u.innerHTML = cara(sale[k]) + Array.from({ length: vueltas - 1 }, () => cara(azar(N))).join('') + cara(puesto[k]);
      return u.animate([{ transform: `translateY(${-100 * vueltas / (vueltas + 1)}%)` }, { transform: 'translateY(0)' }], { duration: quieto ? 1 : 1100 + k * 480, easing: 'cubic-bezier(.3,.1,.2,1.02)' }).finished.then(() => { u.innerHTML = cara(sale[k]); suena('SFX_Moneda_' + (k === 1 ? 3 : 1)); });
    })).then(() => {
      puesto = sale; pal.disabled = false;
      if (gordo) { marc.textContent = `¡Premio gordo! ${gente[g][1]}: «${gente[g][3]}»`; if (!quieto) maq.classList.add('gordo'); caja -= 25; suena('VOZ_abuela_Risa'); }
      else { marc.textContent = pierde[azar(pierde.length)]; caja += 5; }
      $('.caja b').textContent = `${caja} €`.replace('-', '−');
    });
  });
  $('.cromos').innerHTML = gente.map(([id, nombre, mania], i) => `<button class="cromo" aria-pressed="false" style="--g:${[-2, 1.4, -.8, 2.2, -1.6, .7, -2.4][i % 7]}deg;--h:${fondos[i % 6]}"><span class="cara"><img src="assets/casa/v_${id}.webp" alt="" loading="lazy"><b>${nombre}</b></span><span class="dorso">${mania}</span></button>`).join('');
  $$('.cromo').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.classList.toggle('vuelta'))));
}

// IgorSouls: tres parrys seguidos rompen la postura
{
  const arena = $('.arena'), b = $('.duelo'), aro = $('.aro'), txt = $('span', b), pista = $('.pista', arena), puntos = $$('.racha i');
  let racha = 0, ini = 0, dura = 0, id = 0, espera = 0; const D = 2.6;   // el aro empieza a 2,6 veces el tamaño del círculo
  const marca = () => puntos.forEach((p, i) => p.classList.toggle('on', i < racha));
  const lanza = () => { b.className = 'duelo'; txt.textContent = 'Parry'; pista.textContent = 'Atento…'; clearTimeout(espera); espera = setTimeout(() => { ini = performance.now(); dura = 1250 - racha * 230 + azar(200); id = requestAnimationFrame(gira); }, 500 + azar(900)); };
  const gira = t => { const u = (t - ini) / dura; if (u > 1.12) return fin(false, 'Tarde. Te ha dado.'); aro.style.opacity = 1; aro.style.transform = `scale(${Math.max(.8, D - (D - 1) * u)})`; id = requestAnimationFrame(gira); };
  const fin = (ok, msj) => {
    cancelAnimationFrame(id); clearTimeout(espera); ini = 0; aro.style.opacity = 0; b.classList.add(ok ? 'bien' : 'mal'); racha = ok ? racha + 1 : 0; marca(); pista.textContent = msj;
    if (ok || !quieto) { arena.classList.remove('golpe'); void arena.offsetWidth; if (!quieto) arena.classList.add('golpe'); }
    if (ok && racha < 3) { txt.textContent = racha + ' de 3'; espera = setTimeout(lanza, 800); }
    else { txt.textContent = 'Otra vez'; if (ok) { pista.textContent = 'Postura rota. Se te da bien.'; racha = 0; } jugando = false; }
  };
  let jugando = false;
  b.addEventListener('pointerdown', e => { if (e.button === 0) toca(); });
  b.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); toca(); } });
  const toca = () => {
    if (!jugando) { jugando = true; marca(); return lanza(); }
    if (b.classList.contains('bien')) return;
    if (!ini) return fin(false, 'Demasiado pronto.');
    const u = (performance.now() - ini) / dura; fin(Math.abs(u - 1) < .1, Math.abs(u - 1) < .1 ? '¡Parry!' : 'Demasiado pronto.');
  };
}

// Tráileres: un botón grande, y solo suena uno a la vez
$$('.cine').forEach(f => {
  const v = $('video', f); $('.play', f).addEventListener('click', () => { v.play(); v.focus({ preventScroll: true }); });
  v.addEventListener('play', () => { f.classList.add('va'); $$('video').forEach(o => o !== v && o.pause()); });
  visible(f, s => { if (!s) v.pause(); });
});
$('[href="#avance-casa"]').addEventListener('click', () => $('#avance-casa .play').click());

// Capturas ampliadas
{
  const d = $('.visor'), im = $('img', d), pie = $('p', d); let lista = [], i = 0;
  const pon = k => { i = (k + lista.length) % lista.length; im.src = lista[i].dataset.foto; im.alt = $('img', lista[i]).alt; pie.textContent = lista[i].dataset.pie; };
  $$('[data-foto]').forEach(b => b.addEventListener('click', () => { lista = $$('[data-foto]', b.parentElement); pon(lista.indexOf(b)); d.showModal(); }));
  $('.ant', d).addEventListener('click', () => pon(i - 1)); $('.sig', d).addEventListener('click', () => pon(i + 1)); $('.cerrar', d).addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') pon(i - 1); if (e.key === 'ArrowRight') pon(i + 1); });
}

// Las letras del pie se ensanchan cerca del ratón
{
  const g = $('.gigante'), l = $$('span', g);
  if (!quieto) $('.estudio').addEventListener('pointermove', e => l.forEach(s => { const r = s.getBoundingClientRect(), k = Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / (innerWidth * .32)); s.style.setProperty('--w', 70 + k * 50); }));
}

// Como una presentación: cada golpe de rueda o de tecla pasa una pantalla. En móvil y tableta lo hace el CSS
if (!matchMedia('(hover:none) and (pointer:coarse)').matches) {
  const hojas = $$('.pantalla'), visor = $('.visor'), tope = h => Math.round(h.getBoundingClientRect().top + scrollY), cabe = h => h.offsetHeight <= innerHeight + 60;
  let libre = 0, ultimo = 0, previo = 0, suma = 0, usado = false, actual = 0, medida = 0;
  const donde = y => Math.max(0, hojas.findLastIndex(h => tope(h) <= y));
  const ve = y => { libre = performance.now() + 650; scrollTo({ top: y, behavior: quieto ? 'auto' : 'smooth' }); };
  const pasa = dir => {
    const i = donde(scrollY + 4), h = hojas[i], ini = tope(h), fin = ini + h.offsetHeight - innerHeight;
    if (!cabe(h) && (dir > 0 ? scrollY < fin - 4 : scrollY > ini + 4)) return ve(dir > 0 ? Math.min(fin, scrollY + innerHeight * .8) : Math.max(ini, scrollY - innerHeight * .8));   // más alta que la ventana: se recorre por dentro
    const j = Math.min(hojas.length - 1, Math.max(0, dir < 0 && scrollY > ini + 4 ? i : i + dir)); actual = j; ve(tope(hojas[j]));
  };
  addEventListener('wheel', e => {
    if (e.ctrlKey || visor.open || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
    e.preventDefault();
    const d = Math.abs(e.deltaY) * (e.deltaMode ? 40 : 1), t = performance.now(), pausa = t - ultimo > 160;
    if (pausa) { usado = false; suma = 0; } else if (t > libre && d >= 80 && d >= previo) usado = false;   // la inercia del panel táctil va a menos y no cuenta; una rueda que sigue girando, sí
    ultimo = t; previo = d; if (t < libre || usado) { usado = true; return; }
    if ((suma += d) >= 30) { suma = 0; usado = true; pasa(Math.sign(e.deltaY)); }
  }, { passive: false });
  addEventListener('keydown', e => {
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
    if (!dir || visor.open || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.target.closest('input,video') || (e.key === ' ' && e.target.closest('button,a'))) return;
    e.preventDefault(); if (performance.now() > libre) pasa(dir);
  });
  // Si te quedas a medias (barra lateral, tabulador), se coloca sola; y al cambiar el tamaño de la ventana, sigues donde estabas
  addEventListener('scrollend', () => { const i = donde(scrollY + innerHeight / 2), h = hojas[i]; actual = i; if (cabe(h) && Math.abs(tope(h) - scrollY) > 3) ve(tope(h)); });
  addEventListener('resize', () => { clearTimeout(medida); medida = setTimeout(() => { if (cabe(hojas[actual])) scrollTo({ top: tope(hojas[actual]), behavior: 'auto' }); }, 160); });
}
