# Despliegue y reversión de senagram.com

El sitio es estático: `index.html` más la carpeta `assets/`. No hay base de datos ni PHP.
`public_html` en GoDaddy es compartido con otros sitios y sistemas, así que **solo se copian los archivos de la lista de abajo. Nunca se borra nada ni se toca `.htaccess`, `wp-*` ni las carpetas de otros dominios.**

## Archivos del sitio nuevo
- `index.html`
- `assets/` (css, js, fonts, img)
- `favicon.png`, `apple-touch-icon.png`
- `robots.txt` y `sitemap.xml` (antes de subirlos, revisa que no exista ya un `robots.txt` en `public_html`)

La carpeta `img/` y `Senagram.png` del sitio anterior **se dejan donde están**: el sitio nuevo no los usa, pero sirven si hay que volver atrás.

## 1. Antes de empezar
1. Descarga un `.zip` completo de `public_html` desde el Administrador de archivos (o un respaldo completo desde «Copias de seguridad»). Es el plan de reversión.
2. Confirma que el `index.html` publicado pesa 41.86 KB (el que se tomó como base).

## 2. Probar en pruebas.senagram.com
1. En cPanel crea el subdominio `pruebas.senagram.com` (carpeta sugerida: `public_html/pruebas.senagram.com`).
2. Sube ahí los archivos de la lista, **sin** `robots.txt` ni `sitemap.xml`. En esa carpeta crea un `robots.txt` propio con:
   ```
   User-agent: *
   Disallow: /
   ```
3. Revisa en celular y escritorio: menú, fotos ampliadas, botón de WhatsApp, enlace al catálogo (`https://ventas.moob.com.mx/catalogo`) y que no salga ningún error al cargar.

## 3. Publicar en senagram.com
1. Sube los archivos de la lista a `public_html` (en la raíz de senagram.com, junto a `index.html`).
2. Reemplaza únicamente `index.html`.
3. Abre senagram.com con la caché limpia (Ctrl+F5) y repite la revisión.

## Reversión
Solo `index.html` cambia de lugar un archivo existente. Para volver atrás: restaura `index.html` desde el respaldo del paso 1. Las carpetas `assets/` y los demás archivos nuevos pueden quedarse sin afectar al sitio anterior.

## Opcional: caché de imágenes y fuentes
Un `.htaccess` dentro de `assets/` (solo afecta esa carpeta) puede dar caché larga a imágenes y fuentes. Se propone, no se instala por defecto:
```
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```
