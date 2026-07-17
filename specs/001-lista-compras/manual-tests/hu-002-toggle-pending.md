# Prueba manual HU-002: devolver comprado a pendiente

| Campo | Valor |
|---|---|
| Historia | HU-002 Marcar producto comprado |
| Tarea | T020 |
| Fecha | 2026-07-17 |
| Tipo | Aceptacion manual / caja negra |
| Resultado | Aprobado |

## Pasos

1. Agregar `Pan`.
2. Marcar `Pan` como comprado.
3. Desmarcar `Pan`.

## Resultado esperado

- `Pan` vuelve al estado `Pendiente`.
- El contador aumenta en uno.
- El estilo de comprado deja de aplicarse.

## Resultado observado

- `Pan` cambia nuevamente a `Pendiente`.
- El contador refleja el total pendiente correcto.
- El texto deja de mostrarse tachado.

## Evidencia

- La accion `togglePurchased` recibe el nuevo valor del checkbox en `js/actions.js`.
- El render actualiza estado visual y conteo en `js/app.js`.
