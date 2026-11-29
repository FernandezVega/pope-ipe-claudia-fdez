# POPE · Claudia Fernández Vega

Web de una sola página para el portfolio profesional (IPE II · DAW), lista para publicar en **GitHub Pages**.

## Estructura

```text
pope fol/
├── index.html                 # Toda la página (secciones + contenido)
├── css/style.css              # Diseño y responsive
├── js/script.js               # Menú móvil, navegación activa, copiar email
├── assets/
│   ├── rueda-empleabilidad.png   # Tu nueva rueda, renderizada desde el PDF
│   ├── CV_Claudia_Fdez_Vega.pdf  # CV descargable desde la web
│   ├── Carta_presentacion_Claudia_Fdez_Vega.pdf  # Carta descargable
│   ├── transjlopez-web.jpg       # Captura del proyecto de WordPress
│   └── foto-claudia.jpg          # Tu foto (bloque ficha rápida + foto)
└── README.md                  # Estas instrucciones
```

## Verla en local

Abre `index.html` con doble clic en tu navegador. Si usas VS Code, instala la extensión **Live Server** y pulsa **Go Live**; verás la web en `http://127.0.0.1:5500`. No necesitas instalar nada más ni levantar ningún servidor.

## Publicar en GitHub Pages

1. Repositorio ya creado: `pope-ipe-claudia-fdez` (público y vacío).
   - Hazlo **público**.
   - No añadas README ni `.gitignore` en la creación; queremos subir la carpeta tal cual.

2. Sube **todo el contenido de esta carpeta** (no la carpeta entera dentro del repo):

   ```powershell
   cd "C:\Users\nicol\Desktop\pope fol"
   git init
   git config user.name "Claudia Fernández Vega"
   git config user.email "354412067+FernandezVega@users.noreply.github.com"
   git add .
   git commit -m "POPE inicial"
   git branch -M main
   git remote add origin git@github-personal:FernandezVega/pope-ipe-claudia-fdez.git
   git push -u origin main
   ```

   > Si el commit ya se creó con otro correo, `git config` no lo cambia. Corrígelo antes de pushear:
   > ```powershell
   > git commit --amend --no-edit --reset-author
   > git push -u origin main
   > ```

   Usa el alias SSH `github-personal` (está en `~/.ssh/config` y apunta a tu clave personal).  
   Si el remote ya existiera, cambia `git remote add` por:

   ```powershell
   git remote set-url origin git@github-personal:FernandezVega/pope-ipe-claudia-fdez.git
   ```

3. En GitHub, entra en **Settings → Pages**.

4. En **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
   - Guarda.

5. Espera 1–2 minutos. GitHub te mostrará la URL, que será:

   ```text
   https://fernandezvega.github.io/pope-ipe-claudia-fdez/
   ```

   (Si el repo se llama de otra forma, cambia el último tramo.)

6. Añade esa URL en tu **LinkedIn**, en el **CV** y donde quieras que la vean.

### Actualizar la web más adelante

```powershell
git add .
git commit -m "Actualizo proyectos y contacto"
git push
```

Los cambios se publican solos en un par de minutos.

## Qué falta por completar

Busca en `index.html` los comentarios `<!-- EDITAR: ... -->`:

- **Proyectos:** ya hay dos trabajos del ciclo (`presencIA` y `Transportes J. López`), como pide la ficha. La empresa ha autorizado mostrar la web y la captura. Cuando `presencIA` tenga código, sustituye su `.project-status` por los enlaces reales.
- **Correo profesional:** ya está actualizado a `claudia.fdez.vega@gmail.com` en la web y en `js/script.js` (botón “Copiar email”).
- **Reflexión final:** la ficha incluye tres preguntas de reflexión. No están en la web; puedes entregarlas aparte en la plataforma o añadir una sección corta si la profesora la pide en el portfolio.
- **Rueda de empleabilidad:** nueva gráfica y puntuaciones en texto plano, sin barras y sin nota adicional.
- **Teléfono:** decidido no publicarlo. Se queda comentado en el HTML de contacto; no aparece en la web.
- **Foto:** ficha rápida y foto van juntas en horizontal en un bloque situado justo encima de *Sobre mí*, con la foto a la derecha. Si quieres cambiar tamaño o recorte, edita `.hero-photo` y `.hero-visual` en `css/style.css`.
- **Texto personal:** el párrafo marcado en *Sobre mí* es una sugerencia; cámbialo por lo que quieras contar.
- **Entrega final:** cuando esté publicado, entrega el enlace de GitHub Pages en la plataforma del módulo.

## Notas

- Los enlaces a GitHub, LinkedIn, CV y carta de presentación usan rutas relativas/absolutas correctas, así que funcionan tanto en local como en GitHub Pages.
- No hace falta JavaScript para ver el contenido; la web sigue siendo legible si el JS falla.
- Si cambias el nombre del repo, no tienes que tocar los archivos: las rutas internas son relativas.
