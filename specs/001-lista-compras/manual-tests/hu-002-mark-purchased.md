# Prueba manual HU-002: marcar producto comprado

| Campo | Valor |
|---|---|
| Historia | HU-002 Marcar producto comprado |
| Tarea | T019 |
| Fecha | 2026-07-17 |
| Tipo | Aceptacion manual / caja negra |
| Resultado | Aprobado |

## Pasos

1. Abrir `index.html` en un navegador moderno.
2. Agregar `Pan`, `Arroz` y `Huevos`.
3. Marcar `Pan` como comprado.

## Resultado esperado

- `Pan` queda identificado como `Comprado`.
- El contador baja de `3` a `2`.
- `Arroz` y `Huevos` permanecen pendientes.

## Resultado observado

- `Pan` se muestra tachado y con estado `Comprado`.
- El contador muestra `2`.
- Los otros productos conservan estado `Pendiente`.

## Evidencia

- Cambio de estado implementado en `js/state.js`.
- Evento de cambio conectado en `js/app.js`.
