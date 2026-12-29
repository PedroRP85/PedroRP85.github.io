# Recursos Pro 2027 — Landing + Calculadora Gratuita

Sitio estático publicado en **GitHub Pages** (`https://pedrorp85.github.io/`) con:
- **Calculadora gratuita e interactiva de tarifas freelance** (mismas fórmulas que `FreelanceFinanzas Pro 2027`, con simulador de presupuesto en 3 paquetes).
- **Escaparate de los dos kits digitales** en Gumroad (`FreelanceFinanzas Pro 2027` y `FitCoach Kit Canva 2027`) con copia de cupones en 1 clic.

## Cómo actualizar tus enlaces de Gumroad
Edita únicamente [`config.js`](config.js) con las URLs reales de tus productos en Gumroad:

```js
window.SITE_CONFIG = {
  FINANZAS_URL: "https://tuusuario.gumroad.com/l/freelancefinanzas-pro-2027",
  FITCOACH_URL: "https://tuusuario.gumroad.com/l/fitcoach-kit-canva-2027",
  FINANZAS_COUPON: "LANZAMIENTO2027",
  FITCOACH_COUPON: "ENERO2027",
};
```

GitHub Pages republicará los cambios automáticamente en pocos segundos.
