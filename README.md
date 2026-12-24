# Portfolio de Juegos Indie — Adrián Tomás Diez

Web estática lista para **GitHub Pages** sin compilación ni dependencias.

## Juegos incluidos
- **Demiurgo** (Unreal Engine 5.9)
- **KoroVerse** (Godot 4.8)
- **IgorSouls** (Unreal Engine 5.9, en desarrollo)

## Cómo publicarlo en GitHub Pages
1. Crea el repositorio **`AdrianTomasDiez.github.io`** en tu cuenta de GitHub.
2. Sube esta carpeta a la rama `main`:
   ```powershell
   git init
   git add .
   git commit -m "Portfolio inicial de juegos indie"
   git branch -M main
   git remote add origin https://github.com/AdrianTomasDiez/AdrianTomasDiez.github.io.git
   git push -u origin main
   ```
3. En **Settings → Pages**, selecciona *Deploy from a branch* → `main` / `/ (root)`.
4. Tu web quedará en `https://adriantomasdiez.github.io/`.

## Cómo activar los botones de descarga
Sube el `.zip` de cada juego a **GitHub Releases** de su propio repositorio (GitHub Pages tiene límite de 100 MB por archivo, mientras que **Releases permite hasta 2 GB por archivo**):
- `https://github.com/AdrianTomasDiez/Demiurgo/releases/latest`
- `https://github.com/AdrianTomasDiez/KoroVerse/releases/latest`

Puedes ajustar los enlaces directamente en `app.js` (`downloadUrl`).
