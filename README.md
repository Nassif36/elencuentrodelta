# El Encuentro Delta

Sitio estático: abrir `index.html` para una vista previa o publicar los archivos en la raíz de Cloudflare Pages, sin comando de compilación. Se conservan las fotos originales en `img/`; las versiones optimizadas utilizadas por la web están en `assets/`.

## Antes de publicar

1. El número de WhatsApp está configurado en `config.js`. Para cambiarlo, usar el número internacional completo, solo dígitos, sin `+`, espacios ni símbolos. Sin número, los botones llevan a contacto y se ofrece Instagram; no se envía un mensaje a un número desconocido.
2. Completar `SITE_URL` con la URL pública definitiva, incluida la barra final. El sitio agrega canonical y Open Graph con JavaScript. Para que las plataformas que no ejecutan JavaScript puedan leerlos, agregar también al `<head>` de `index.html` un `<link rel="canonical" href="https://DOMINIO/">`, un `<meta property="og:url" content="https://DOMINIO/">` y un `<meta property="og:image" content="https://DOMINIO/assets/cabana-delta-tigre.webp">`, reemplazando el dominio por el real. En ese caso, dejar `SITE_URL` vacío para evitar duplicados.
3. En `sitemap.xml`, reemplazar el comentario por `<url><loc>https://DOMINIO/</loc></url>` con la URL real. En `robots.txt`, reemplazar el comentario por `Sitemap: https://DOMINIO/sitemap.xml`. Sin dominio conocido, el sitemap se deja vacío y no se anuncia.
4. Verificar los enlaces y la vista en distintos dispositivos una vez publicado.
