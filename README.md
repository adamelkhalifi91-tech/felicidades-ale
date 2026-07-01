# Nuestra Historia

Un viaje por los recuerdos. Aventura narrativa 2D top-down construida sobre Phaser 3, con todo el texto fiel al guion (`GDD.md`).

## Cómo jugar

- Mover: `WASD` o flechas (o arrastrar en pantalla en móvil).
- Correr: `Shift` (o el botón `▶▶` en móvil).
- Interactuar / Avanzar diálogo: `E`, `Espacio` o pulsar la pantalla (o el botón `E` en móvil).
- Cada puzle tiene un botón **Saltar** que aparece tras unos segundos para que nada bloquee el regalo.

El menú parece un álbum de fotos: **Continuar · Nuevo juego · Álbum · Configuración · Salir**.
Cuando termines un capítulo, el recuerdo se guarda automáticamente. Puedes abrir el álbum en cualquier momento.

## Correr en local

No hay nada que compilar. Solo necesitas un servidor estático en la raíz del proyecto:

```bash
python -m http.server 5173
```

Luego abre [http://localhost:5173](http://localhost:5173).

Alternativas válidas:
- `npx serve .`
- `npx http-server .`
- La extensión "Live Server" de VS Code.

## Desplegar en Vercel

Es un proyecto estático sin build. El repo ya trae un `vercel.json` con la configuración lista.

### Opción A · CLI (lo más rápido)

```bash
npm i -g vercel
cd nuestra-historia
vercel
# Log in the first time, then accept defaults:
#   Set up and deploy? Y
#   Which scope? (tu cuenta)
#   Link to existing project? N
#   Project name? nuestra-historia   ← o el que quieras
#   In which directory is your code? ./
#   Want to override the settings? N
```

Cuando termine, `vercel` te enseña la URL pública tipo `nuestra-historia-xxxxx.vercel.app`.
Para promoverlo a producción:

```bash
vercel --prod
```

### Opción B · Arrastrar carpeta

1. Entra en [vercel.com/new](https://vercel.com/new).
2. Elige "Deploy without Git" (o "Upload a folder" según la UI del día).
3. Arrastra toda la carpeta `nuestra-historia`.
4. Vercel detecta que es un sitio estático y publica.

### Opción C · Conectar a GitHub

```bash
cd nuestra-historia
git init
git add .
git commit -m "Nuestra historia"
git remote add origin git@github.com:TU_USUARIO/nuestra-historia.git
git push -u origin main
```

Luego en [vercel.com/new](https://vercel.com/new) → "Import Git Repository" → selecciona el repo → Deploy.
A partir de ahí cada `git push` a `main` re-despliega solo.

### Si Vercel te pregunta por la configuración

- **Framework Preset**: `Other`
- **Build Command**: (déjalo vacío)
- **Output Directory**: (déjalo vacío)
- **Install Command**: (déjalo vacío)
- **Root Directory**: `./`

### Añadir las fotos reales antes de publicar

Suelta tus fotos en `assets/photos/` con los nombres del `assets/photos/README.md` **antes** de desplegar (o después, y vuelves a lanzar `vercel --prod`). Si falta alguna, el juego cae en el dibujo procedural — no rompe.

## Estructura

```
GDD.md                  ← fuente de verdad del guion (NO modificar)
index.html              ← entry point, carga Phaser por CDN
src/
  main.js               ← configuración Phaser y registro de escenas
  data/
    script.js           ← TODO el texto literal del GDD
    chapters.js         ← orden de pasos y puzles por capítulo
  systems/
    Save.js             ← localStorage (capítulo, recuerdos, ajustes)
    Audio.js            ← efectos sintéticos por WebAudio
    Dialogue.js         ← caja de diálogo con typewriter
    Companion.js        ← Marwa sigue a Alejandra
    Input.js            ← teclado + joystick táctil
    UI.js, Art.js, Palette.js, Puzzles.js
  scenes/
    BootScene.js, LoadingScene.js, IntroScene.js, MenuScene.js,
    AlbumScene.js, SettingsScene.js, MapScene.js,
    ChapterScene.js, EndingScene.js
```

## Notas

- Único desvío del GDD: el guion pide 3D en tercera persona; aquí es 2D cenital top-down. Todos los textos, puzles y recuerdos son fieles al documento.
- Las frases que dice Marwa cuando te alejas o cuando te atascas son las literales del GDD.
- El contador es siempre X/10 (el GDD dice "1/20" por error tipográfico; solo hay 10 capítulos).

Disfruta del álbum.
