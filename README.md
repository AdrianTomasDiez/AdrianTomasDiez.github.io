# AT33 — web del estudio

Web estática (HTML, CSS y JavaScript, sin instalar nada) publicada en https://adriantomasdiez.github.io/

- `index.html`: los textos y las secciones de cada juego.
- `estilo.css`: colores, tamaños y animaciones.
- `juegos.js`: los minijuegos (sol, día y noche, tragaperras, parry), tráileres y capturas ampliadas.
- `sol.js`: el dibujo del sol de Demiurgo (WebGL).
- `robots.txt`, `sitemap.xml` y el bloque `ld+json` de `index.html`: lo que leen los buscadores.
- `assets/`: imágenes, vídeos y sonidos, ya reducidos para la web.

Para verla en el ordenador: `python -m http.server 8733` en esta carpeta y abrir http://localhost:8733

**Cuando La Casa Gana se pueda descargar:** en su sección de `index.html`, añade el botón «Descargar gratis» como el de Demiurgo y cambia «En desarrollo» por «Gratis para Windows» en su puerta.

**Pantallas:** cada bloque con la clase `pantalla` ocupa la ventana entera, y cada golpe de rueda o de tecla pasa al siguiente. En móvil lo hace el CSS. Si añades un bloque, tiene que caber en 1366x657.
