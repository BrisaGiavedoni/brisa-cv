# BRISA.DEV — CV Dinámico + Updates Diarios en GitHub

CV web interactivo de **Brisa Naiara Giavedoni** construido con **Astro + Tailwind CSS**, inspirado en la estética técnica oscura/clara de `bulletproofmvp.dev` y pensado para desplegarse gratis en **Cloudflare Pages** o **Vercel** con actualizaciones diarias automáticas en GitHub.

## Qué incluye

- **Diseño técnico + humano (Modo Oscuro y Claro):** fondo con grilla de circuito, acentos ámbar/cyan, retrato con anillos orbitales y vista lista para imprimir en PDF (`Guardar PDF`).
- **Terminal `// devlog_diario.exe`:** heatmap de 28 días, lenguajes más usados en GitHub, últimos repos actualizados y bitácora filtrable por tipo (`Proyecto`, `Código`, `Aprendizaje`, `Sync Auto`).
- **Explorador del CV para Recruiters:** buscador instantáneo client-side (sin backend ni API keys) para responder dudas sobre tu perfil.
- **Un solo archivo de perfil:** edita `src/data/profile.ts` para actualizar experiencia, proyectos, stack o links.

---

## Comandos locales

> En Windows PowerShell (si `npm` dice que scripts están deshabilitados), usa `npm.cmd` en lugar de `npm`.

```bash
# Levantar en desarrollo
npm run dev

# Sincronizar stats reales de GitHub ahora
npm run sync:github

# Agregar una entrada diaria interactiva (y opcionalmente hacer commit + push)
npm run update

# Compilar versión final para producción
npm run build
```

---

## 3 formas de meter updates diarios para GitHub

### 1) Desde tu terminal en 10 segundos (CLI)
```bash
npm run update
```
Te pregunta tipo, título, resumen, tags y si quieres hacer `git commit & push` automáticamente. También acepta flags directos:
```bash
npm run update -- --type codigo --title "Nuevo componente en React" --summary "Armé un hook custom para fetch con caché." --tags "React.js,JavaScript" --push
```

### 2) Automático todos los días con GitHub Actions
El workflow `.github/workflows/daily-update.yml` corre **todos los días a las 10:00 AM (Argentina)**:
1. Sincroniza tus repositorios, lenguajes y estadísticas reales desde la API de GitHub (`src/data/github-pulse.json`).
2. Si tienes notas pre-escritas en `src/data/update-queue.json`, publica **1 nota por día** en tu DevLog automáticamente (ideal para programar tus aprendizajes de la semana).
3. Hace `commit` y `push` en tu repo, disparando el redeploy automático en Cloudflare Pages o Vercel.

### 3) Desde el celular o navegador en GitHub
En tu repositorio -> pestaña **Actions** -> **Daily CV & GitHub Pulse Update** -> **Run workflow**: puedes escribir el título, resumen y tags del día directamente ahí y GitHub hace el commit y actualiza tu CV solo.

---

## Cómo publicarlo en 2 minutos

### Paso 1: Subir el proyecto a GitHub
```bash
git init
git add .
git commit -m "feat: initial dynamic CV with daily GitHub pulse"
git branch -M main
git remote add origin https://github.com/BrisaGiavedoni/brisa-cv.git
git push -u origin main
```

> Importante: En GitHub ve a **Settings -> Actions -> General -> Workflow permissions** y asegúrate de marcar **Read and write permissions** para que el Action diario pueda hacer push.

### Paso 2A: Desplegar en Cloudflare Pages
1. Entra a [dash.cloudflare.com](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Selecciona tu repositorio `brisa-cv`.
3. Build command: `npm run build` · Build output directory: `dist`.
4. ¡Listo! Cada commit diario desplegará automáticamente.

### Paso 2B: Desplegar en Vercel
1. Entra a [vercel.com/new](https://vercel.com/new) e importa el repositorio `brisa-cv`.
2. Vercel detecta `vercel.json` y Astro automáticamente (`npm run build` -> `dist`).
3. Haz clic en **Deploy**.
