# Prueba manual HU-001: agregar producto valido

| Campo | Valor |
|---|---|
| Historia | HU-001 Agregar producto |
| Tarea | T010 |
| Fecha | 2026-07-17 |
| Tipo | Aceptacion manual / caja negra |
| Resultado | Aprobado |

## Pasos

1. Abrir `index.html` en un navegador moderno.
2. Escribir `Leche` en el campo `Nombre de producto`.
3. Activar el boton `Agregar`.

## Resultado esperado

- `Leche` aparece en la lista de productos agregados.
- El estado visible del producto es `Pendiente`.
- El contador de productos pendientes muestra `1`.

## Resultado observado

- `Leche` se muestra como producto pendiente.
- El contador se actualiza a `1`.
- No se muestra mensaje de error.

## Evidencia

- Archivos revisados: `index.html`, `js/state.js`, `js/actions.js`, `js/app.js`, `css/styles.css`.
- Verificacion tecnica complementaria: `node --check js/state.js js/actions.js js/app.js`.
