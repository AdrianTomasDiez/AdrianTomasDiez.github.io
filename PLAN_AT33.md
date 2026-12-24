# Plan Maestro — AT33 Portfolio, GitHub y Distribución

Última actualización: 2026-12-25  
Marca / Estudio: **AT33**  
Cuenta GitHub: `AdrianTomasDiez`  
Carpeta del portfolio: `C:\Proyectos IA\portfolio-juegos`

> **Para el siguiente agente:** lee este archivo entero antes de continuar. Marca cada punto con `[x]` al terminarlo y añade notas debajo si algo cambia o queda a medias.

---

## Checklist de tareas

### 1. Planificación y marca
- [x] Crear este archivo de seguimiento (`PLAN_AT33.md`).
- [x] Rebrandear `index.html` a **AT33** (falta opcionalmente dar un acabado visual aún más de estudio/empresa en `styles.css` + logo SVG propio).

### 2. Limpieza de repositorios antiguos en GitHub
- [x] `Project-Atlas` → ya estaba `PRIVATE`.
- [x] `IW4-Pocket` → cambiado a `PRIVATE` (2026-12-25).
- [x] `opencut-classic` → cambiado a `PRIVATE` (2026-12-25).
- [x] `Impostor-Escape` → ya estaba `PRIVATE` (posible referencia a «In»).
- [ ] **Pendiente de confirmar con el usuario** antes de tocar: siguen `PUBLIC` `gipsy365-motor`, `SinMarca` y `BLOPS-pocket` (no se tocaron para no ocultar nada no pedido).

> **Estado exacto donde se detuvo esta sesión:**  
> Rebranding base a **AT33** hecho en `index.html` y repos antiguos pedidos ya puestos en `PRIVATE`.  
> **Siguiente paso para el próximo agente:** generar los **renders épicos sin HUD** de **Demiurgo** (gigante junto al sol, absorbiendo materiales, zángano) y **KoroVerse** (boss / castillo), sustituir las capturas en `assets/`, elevar el diseño de estudio **AT33**, crear los repos `Demiurgo`, `KoroVerse` y `AdrianTomasDiez.github.io`, subir los `.zip` a **GitHub Releases** y enlazarlos en `app.js`.

### 3. Renders nuevos **sin HUD** (estilo marketing / Steam / itch.io)
- [ ] **Demiurgo** (`C:\Proyectos IA\Unreal Game\Demiurgo`):
  - Escena épica con el jugador a **escala gigante junto al sol**.
  - Escena **absorbiendo materiales** con el rayo.
  - Escena con un **zángano** pequeño en primer plano / contexto planetario.
  - **Sin HUD**, resolución alta (1080p/4K), iluminación cinematográfica.
- [ ] **KoroVerse** (`C:\Proyectos IA\KoroVerse`):
  - Escena épica frente a un **boss** o en la **plaza/puerta del castillo**.
  - **Sin HUD**, iluminación dramática (día/noche).
- [~] **IgorSouls** (`C:\Proyectos IA\IgorSouls`):
  - Ya existen 3 renders en 4K **sin HUD** (`steam_01_castillo_4k.png`, `steam_02_jefa_magdalena_4k.png`, `steam_03_escuadron_4k.png`).
  - Regenerar cuando avance el rediseño visual (*It Takes Two* + *Ratchet & Clank* + luz/tono de *Psychonauts 2*).

### 4. Subir web, repositorios y Releases a GitHub
- [ ] Elevar el diseño de `C:\Proyectos IA\portfolio-juegos` para que luzca como un **estudio profesional (AT33)**: branding sólido, tipografía limpia, animaciones finas, sección de juegos, galería sin HUD, lore y descargas funcionales.
- [ ] Crear repositorio `AdrianTomasDiez/AdrianTomasDiez.github.io` y subir el portfolio con GitHub Pages activo.
- [ ] Crear/preparar repositorios (públicos o solo para Releases + README + capturas) para:
  - `Demiurgo` → empaquetar `.zip` desde `C:\Proyectos IA\Unreal Game\Demiurgo\Paquete\Windows` (NO subir `.exe` suelto en Git; usar **GitHub Releases**, límite 2 GB/archivo).
  - `KoroVerse` → empaquetar `.zip` desde `C:\Proyectos IA\KoroVerse\exportado\KoroVerse.exe` (~125 MB) y subirlo a **GitHub Releases**.
- [ ] Actualizar los enlaces reales de `downloadUrl` en `app.js` y comprobar que todos descargan de verdad.

---

## Tutorial rápido: GitHub Pages + itch.io (gratis) vs Steam

### Sobre Steam
- **Steam NO es gratis:** publicar un juego en Steam requiere **Steam Direct**, que cuesta **100 USD** por juego (se recupera cuando el juego genera al menos 1.000 USD de ingresos ajustados). No existe vía gratuita para subir juegos propios a la tienda de Steam.

### Alternativa 100 % gratuita: GitHub Pages + itch.io
1. **Página del estudio (GitHub Pages — gratis):**
   - Crea el repo `AdrianTomasDiez.github.io` (público).
   - Sube el contenido de `C:\Proyectos IA\portfolio-juegos`.
   - Ve a **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)`**.
   - Quedará publicada en `https://adriantomasdiez.github.io/`.

2. **Descargas grandes sin límite de 100 MB (GitHub Releases — gratis, hasta 2 GB por archivo):**
   - Comprime cada juego en `.zip` (`Demiurgo-Windows.zip`, `KoroVerse-Windows.zip`).
   - Crea una Release con `gh release create v1.0.0 Demiurgo-Windows.zip --repo AdrianTomasDiez/Demiurgo --title "Demiurgo v1.0.0"`.
   - En `app.js`, pon el enlace `https://github.com/AdrianTomasDiez/Demiurgo/releases/latest`.

3. **Ficha profesional de cada juego (itch.io — gratis):**
   - Crea cuenta gratuita en `https://itch.io` con el nombre de marca **AT33**.
   - Pulsa **Upload new project**.
   - Sube el `.zip` (itch.io permite **hasta 1 GB por archivo gratis**; para más peso se usa su herramienta CLI `butler`), pon portada, capturas sin HUD, descripción y lore.
   - Enlaza cada botón de la web de **AT33** a su página en `https://at33.itch.io/<juego>` (o usa ambos: descarga directa desde GitHub Releases + botón «Ver en itch.io»).

4. **Sobre el aviso de Windows SmartScreen:**
   - Todo `.exe` indie sin certificado de firma de código (*Code Signing*) puede mostrar *«Windows protegió tu PC»*.
   - **Gratis:** añadir nota clara en la ficha (*«Más información» → «Ejecutar de todas formas»*), publicar también en itch.io y mantener el mismo hash para ganar reputación.
   - **De pago (quita el aviso al instante):** firmar con *Azure Trusted Signing* o certificado OV/EV con `signtool`.
