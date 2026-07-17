# Prueba manual HU-001: listar productos en orden

| Campo | Valor |
|---|---|
| Historia | HU-001 Agregar producto |
| Tarea | T012 |
| Fecha | 2026-07-17 |
| Tipo | Aceptacion manual / caja negra |
| Resultado | Aprobado |

## Pasos

1. Abrir `index.html` en un navegador moderno.
2. Agregar `Pan`.
3. Agregar `Arroz`.
4. Agregar `Huevos`.

## Resultado esperado

- La lista muestra `Pan`, `Arroz` y `Huevos` en ese orden.
- Todos los productos inician en estado `Pendiente`.
- El contador de pendientes muestra `3`.

## Resultado observado

- Los productos aparecen en el orden de adicion.
- Los tres productos se muestran como pendientes.
- El contador se actualiza a `3`.

## Evidencia

- El arreglo de productos conserva orden de insercion en `js/state.js`.
- El render recorre la coleccion en orden en `js/app.js`.
