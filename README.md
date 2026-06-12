# Hotel Yacanto — Sitio v2.0

Sitio de presentación para Hotel Yacanto (Valle de Calamuchita, Córdoba): mapa de ubicación, galería, habitaciones, experiencias y un sistema de solicitud de reservas con panel de administración.

## Desarrollo

```bash
npm install
npm run dev
```

## Reservas: notificación por email

El formulario de reservas guarda cada solicitud en el navegador (`localStorage`, visible desde `/admin`) y, si está configurado, también envía un email al hotel mediante [Formspree](https://formspree.io).

Para activar el email:

1. Creá una cuenta gratuita en https://formspree.io y un formulario nuevo.
2. Copiá el ID del formulario (la parte final de la URL del endpoint `https://formspree.io/f/TU_ID`).
3. Copiá `.env.example` a `.env` y completá `VITE_FORMSPREE_FORM_ID` con ese ID.
4. Reiniciá `npm run dev` (o volvé a hacer `npm run build`) para que tome la variable.

Si `VITE_FORMSPREE_FORM_ID` no está configurada, el sitio funciona igual pero no se envía ningún email (solo queda la reserva en `localStorage`).

## Panel de administración

Accesible en `/admin` con la contraseña `yacanto1917` (uso de demo — antes de producción hay que reemplazar esta autenticación por una real).

## Build de producción

```bash
npm run build
npm run preview
```
