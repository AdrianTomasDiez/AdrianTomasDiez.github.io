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

// Demiurgo
{
  const sec = $('.demiurgo'), sis = $('.sistema'), sol = $('.sol'), pista = $('.pista', sis), cv = $('canvas', sis), c = cv.getContext('2d');
  const colores = { herrumbre: '#ff8a3d', cuprea: '#3fe0c8', tizon: '#4f7bff', aurea: '#ffd23d', prisma: '#e08bff' };
  const planetas = Object.entries(colores).map(([id, color], i) => {
    const im = new Image(); im.src = `assets/demiurgo/p_${id}.webp`; im.alt = ''; $('.planetas').append(im);
    return { im, color, a: i * 1.257 + .5, r: [.6, .78, .7, .92, .84][i], v: [.16, .1, .13, .07, .085][i], x: 0, y: 0 };
  });
  let W, H, carga = 0, pulsa = false, lleno = false, motas = [], estrellas = [], ant = 0, va = false;
  const mide = () => {
    const k = Math.min(devicePixelRatio, 2); W = sis.clientWidth; H = sis.clientHeight; cv.width = W * k; cv.height = H * k; c.setTransform(k, 0, 0, k, 0, 0);
    estrellas = Array.from({ length: 170 }, () => [Math.random() * W, Math.random() * H, Math.random() * 1.5 + .3]);
  };
  const pinta = t => {
    const dt = Math.min((t - ant) / 1000, .05); ant = t;
    if (!lleno) carga = Math.max(0, Math.min(1, carga + (pulsa ? dt / 2.6 : -dt / 5)));
    if (carga === 1 && !lleno) {
      lleno = true; pulsa = false; pista.textContent = 'Sol encendido. En el juego cuesta un poco más.';
      for (let i = 0; i < 160; i++) { const a = Math.random() * 6.28, v = 200 + Math.random() * 700; motas.push({ x: W / 2, y: H * .42, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1.4, color: '#ffd98a', libre: true }); }
    }
    sec.style.setProperty('--v', carga.toFixed(3));
    c.clearRect(0, 0, W, H); c.fillStyle = '#fff'; for (const [x, y, r] of estrellas) c.globalAlpha = .25 + r * .3, c.fillRect(x, y, r, r);
    for (const p of planetas) {
      p.a += dt * p.v * (1 + carga * 5) * (quieto ? 0 : 1);
      p.x = Math.cos(p.a) * W * .5 * p.r; p.y = Math.sin(p.a) * H * .4 * p.r;
      p.im.style.transform = `translate(${p.x}px,${p.y}px) scale(${.82 + Math.sin(p.a) * .22})`;
      if (pulsa) for (let i = 0; i < 2; i++) motas.push({ x: W / 2 + p.x + azar(40) - 20, y: H * .42 + p.y + azar(40) - 20, vx: azar(240) - 120, vy: azar(240) - 120, vida: 1.6, color: p.color });
    }
    motas = motas.filter(m => (m.vida -= dt) > 0 && (m.libre || Math.hypot(m.x - W / 2, m.y - H * .42) > 46));
    for (const m of motas) {
      if (!m.libre) { const dx = W / 2 - m.x, dy = H * .42 - m.y, d = Math.hypot(dx, dy) || 1; m.vx += dx / d * 1500 * dt; m.vy += dy / d * 1500 * dt; }
      c.globalAlpha = Math.min(1, m.vida); c.strokeStyle = m.color; c.lineWidth = 2.4; c.beginPath(); c.moveTo(m.x, m.y); m.x += m.vx * dt; m.y += m.vy * dt; c.lineTo(m.x - m.vx * .02, m.y - m.vy * .02); c.stroke();
    }
    c.globalAlpha = 1; if (va) requestAnimationFrame(pinta);
  };
  const empieza = () => { if (lleno) { lleno = false; carga = 0; } pulsa = true; pista.textContent = 'No sueltes…'; };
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
  const v = $('video', f); $('.play', f).addEventListener('click', () => { v.play(); v.focus(); });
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
