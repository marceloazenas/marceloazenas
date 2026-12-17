# Página: Inmuebles en Bolivia, explicado claro

## Cómo personalizarla (solo editas `config.js`)
1. **Tus datos**: nombre, ciudad, WhatsApp (ej. `59171234567`), correo y enlaces de TikTok, Instagram y Facebook.
2. **Foto**: guarda tu foto como `foto.jpg` en esta carpeta y añade `foto: "foto.jpg",` dentro de `CONFIG`.
3. **Videos**: en la lista `VIDEOS`, pega el enlace del video en `url`:
   - TikTok: `https://www.tiktok.com/@usuario/video/7312...`
   - Instagram: `https://www.instagram.com/reel/ABC123/`
   - Facebook: `https://www.facebook.com/pagina/videos/123...`
   - Video propio: copia el `.mp4` en `videos/` y usa `plataforma: "archivo"`, `url: "videos/mi-video.mp4"`
   Mientras `url` esté vacío, la tarjeta muestra "Próximamente".

## Publicarla gratis
- **GitHub Pages**: Settings → Pages → rama `main`, carpeta `/sitio` (o mueve los archivos a la raíz).
- **Netlify Drop** (app.netlify.com/drop): arrastra la carpeta `sitio`.
