# Validacion de contrato UI

| Campo | Valor |
|---|---|
| Tarea | T030 |
| Fecha | 2026-07-17 |
| Contrato | `specs/001-lista-compras/contracts/ui-contract.md` |
| Resultado final | Aprobado |

## Elementos visibles requeridos

| Elemento | Evidencia | Resultado |
|---|---|---|
| Titulo `Lista de compras` | `index.html` `#app-title` | Aprobado |
| Campo de nombre de producto | `index.html` `#product-name` | Aprobado |
| Control para agregar | `index.html` boton submit | Aprobado |
| Lista de productos | `index.html` `#product-list` | Aprobado |
| Indicador de pendientes | `index.html` `#pending-count` | Aprobado |
| Estado vacio | `index.html` `#empty-state` | Aprobado |
| Mensaje de validacion | `index.html` `#product-error` | Aprobado |

## Acciones de usuario

| Accion | Evidencia | Resultado |
|---|---|---|
| Agregar producto valido | `js/actions.js`, `js/app.js`, `hu-001-add-valid.md` | Aprobado |
| Rechazar producto sin nombre | `js/actions.js`, `js/app.js`, `hu-001-reject-empty.md` | Aprobado |
| Alternar comprado / pendiente | `js/actions.js`, `js/app.js`, `hu-002-toggle-pending.md` | Aprobado |
| Actualizar contador inmediatamente | `js/state.js`, `js/app.js`, `acceptance-criteria.md` | Aprobado |
