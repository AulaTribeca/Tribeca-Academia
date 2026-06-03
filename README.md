# Tribeca Academia v0.1

Web informativa estática para Tribeca Academia, preparada para publicar en GitHub Pages o cualquier alojamiento estático.

## Qué incluye

- Página principal `index.html`.
- Secciones de servicios, metodología, tarifas sin precios visibles, instalaciones, herramientas de marca y contacto.
- Páginas legales base: aviso legal, privacidad, cookies y accesibilidad.
- Logotipo SVG propio de Tribeca Academia.
- Marcadores visuales para fotografías de instalaciones.
- Formulario de contacto sin base de datos, preparado mediante `mailto:`.
- Diseño responsive y navegación móvil.
- Sin Supabase, sin SQL y sin backend.

## Cambios imprescindibles antes de publicar

1. Sustituir el correo de ejemplo en `assets/js/main.js`:

```js
email: "tribecaacademia@correo.com"
```

2. Sustituir el número de WhatsApp si se quiere activar el enlace:

```js
whatsappNumber: "34XXXXXXXXX"
```

Debe escribirse con prefijo de país, sin espacios, por ejemplo `34600111222`.

3. Completar en la web:

- Dirección de la academia.
- Horario.
- Datos reales del titular en aviso legal y privacidad.
- Enlaces reales de Tribeca Aula, ITINERA y LUMEN-V.

4. Reemplazar las imágenes de `assets/img`:

- `aula-principal.svg`
- `zona-estudio.svg`
- `entrada.svg`
- `materiales.svg`

Puedes sustituirlas por `.jpg`, `.png` o `.webp`, pero entonces debes cambiar las rutas en `index.html`.

## Publicación en GitHub Pages

Sube todos los archivos al repositorio y activa GitHub Pages desde la rama principal. No requiere instalación ni compilación.

## Nota legal

Los textos legales son una base informativa. Conviene revisarlos con los datos reales y con el funcionamiento definitivo de la web antes de publicarla.
