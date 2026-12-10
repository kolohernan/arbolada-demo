# Arbolada · Demo de casas y financiación

Prueba de concepto de dos secciones de una landing para una empresa de casas de madera.
**Empresa, modelos y precios son ficticios.**

- **Casas** (`#casas`): elegís una de 10 medidas → cambia el plano (SVG generado), anticipo, contado y la cuota según 24/36/48.
- **Financiación** (`#financiacion`): simulador con slider de m² y planes de 24/36/48/60 cuotas.
- Ambas secciones comparten el modelo elegido (estado en `App.jsx`).

## Correr local

```bash
npm install
npm run dev
```

## Dónde tocar

| Qué | Archivo |
|---|---|
| Modelos, precio por m², anticipo, recargos | `src/data/casas.js` |
| Colores y tipografías | variables en `src/index.css` (`:root`) |
| Sección Casas | `src/components/Casas.jsx` |
| Simulador | `src/components/Financiacion.jsx` |
| Plano ilustrativo | `src/components/Plano.jsx` |
| Animación de números | `src/hooks/useAnimatedNumber.js` |

![Casas](docs/casas-desktop.png)
![Financiación](docs/financiacion-desktop.png)
