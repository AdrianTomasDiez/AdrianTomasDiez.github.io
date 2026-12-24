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
- [x] Rebrandear la web a **AT33** con logo SVG propio (`assets/at33-logo.svg`), diseño de estudio profesional, hero con tarjetas flotantes y barra de KPIs.

### 2. Limpieza de repositorios antiguos en GitHub
- [x] `Project-Atlas` → ya estaba `PRIVATE`.
- [x] `IW4-Pocket` → cambiado a `PRIVATE` (2026-12-25).
- [x] `opencut-classic` → cambiado a `PRIVATE` (2026-12-25).
- [x] `Impostor-Escape` → ya estaba `PRIVATE` (posible referencia a «In»).
- [ ] **Pendiente de confirmar con el usuario** antes de tocar: siguen `PUBLIC` `gipsy365-motor`, `SinMarca` y `BLOPS-pocket` (no se tocaron para no ocultar nada no pedido).

> **Estado actual (2026-12-25):**  
> Web de **AT33** rediseñada con logo SVG, capturas **sin HUD** de **Demiurgo** (4), **KoroVerse** (3) e **IgorSouls** (3), repositorios y Releases `v1.0.0` publicados y enlazados.

### 3. Renders nuevos **sin HUD** (estilo marketing / Steam / itch.io)
- [x] **Demiurgo:** 4 capturas **sin HUD** (`assets/demiurgo_1..4.jpg`: absorbiendo energía del núcleo, altar activo y zángano, cúpula de Prisma, el Sol y los 5 planetas).
- [x] **KoroVerse:** 3 capturas **sin HUD** (`assets/koroverse_1..3.png`: plaza del castillo, exploración diurna y escena nocturna sin barra inferior, escaladas con `NEAREST` a 1280×720).
- [~] **IgorSouls:** 3 renders 4K **sin HUD** (`igorsouls_1..3.jpg`). Regenerar tras aplicar el rediseño visual (*It Takes Two* + *Ratchet & Clank* + luz/tono de *Psychonauts 2*).
- [ ] (Opcional) Captura en vivo de un **boss de KoroVerse** (`foto.gd` se canceló porque dejaba ventana azul colgada).

### 4. Subir web, repositorios y Releases a GitHub
- [x] Crear repositorio `AdrianTomasDiez/AdrianTomasDiez.github.io` y subir el portfolio con GitHub Pages activo (HTTPS: `https://adriantomasdiez.github.io/`).
- [x] Crear repositorio `AdrianTomasDiez/KoroVerse`, README, capturas y Release **`v1.0.0`** (`KoroVerse-Windows.zip`, 59,6 MB).
- [x] Crear repositorio `AdrianTomasDiez/Demiurgo`, README, capturas y Release **`v1.0.0`** (`Demiurgo-Windows.zip`, 701,9 MB).
- [x] Enlaces de descarga reales activos en `app.js`.
- [ ] (Opcional) Elevar aún más el acabado visual/logo SVG de **AT33** y crear fichas espejo en **itch.io**.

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
