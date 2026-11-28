/**
 * Utilidades Tailwind v3 que antes generaba en el navegador el script cdn.tailwindcss.com (3.4.17).
 * Misma configuración que tenía el CDN: tema por defecto, sin preset ni plugins, modo oscuro por clase.
 * `npm run build` / `npm start` las compilan en src/tailwind.generated.css (no se versiona).
 */
/** @type {import('tailwindcss3').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
};
