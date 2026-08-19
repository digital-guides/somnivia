# Somnivia™ · Entrega para Netlify

Esta carpeta contiene el proyecto fuente limpio y la configuración necesaria para que Netlify construya la PWA.

## Opción recomendada

1. Sube **el contenido de esta carpeta** a un repositorio de GitHub.
2. En Netlify selecciona **Add new project → Import an existing project**.
3. Conecta el repositorio.
4. Netlify leerá automáticamente `netlify.toml`:
   - Build command: `pnpm run build:netlify`
   - Publish directory: `dist`
   - Node.js: `22`
5. Pulsa **Deploy**.

No hace falta configurar variables de entorno. Los audios se sirven desde Cloudflare R2.

## Importante

No arrastres únicamente la carpeta `dist` en Netlify Drop. Somnivia utiliza la salida de servidor generada durante el build de Netlify, por lo que debe desplegarse como proyecto conectado o mediante Netlify CLI con la opción `--build`.

Después del despliegue, abre la URL HTTPS de Netlify en un teléfono. En Android/Chrome aparecerá el botón **Instalar Somnivia** cuando el navegador confirme que la PWA es instalable. En iPhone/Safari, el mismo botón mostrará la indicación para añadirla a la pantalla de inicio.
