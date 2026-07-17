# Prueba manual HU-002: contador cero pendientes

| Campo | Valor |
|---|---|
| Historia | HU-002 Marcar producto comprado |
| Tarea | T021 |
| Fecha | 2026-07-17 |
| Tipo | Aceptacion manual / caja negra |
| Resultado | Aprobado |

## Pasos

1. Agregar `Pan` y `Arroz`.
2. Marcar ambos productos como comprados.

## Resultado esperado

- Ambos productos quedan en estado `Comprado`.
- El contador de pendientes muestra `0`.

## Resultado observado

- Los dos productos se muestran comprados.
- El contador muestra `0`.

## Evidencia

- Selector `getPendingTotal` en `js/state.js`.
- Actualizacion del contador en `js/app.js`.
