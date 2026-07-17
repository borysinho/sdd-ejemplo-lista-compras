# Matriz de trazabilidad Scrum

> Fuente funcional: `docs/EnfoqueScrumV3.md`.
> Fuentes sugeridas: R-1, R-2, R-3, R-4, R-5, `specs/*`, issues, ramas,
> commits, pull requests, pruebas e incrementos mencionados por el equipo.
> Si falta informacion verificable o el dato se completara manualmente,
> registrar `Pendiente`.

## Datos de la matriz

| Campo | Valor |
|---|---|
| Proyecto | Lista de compras |
| Sprint | Sprint 1 |
| Fecha de actualizacion | 2026-07-17 |
| Responsable del registro | Equipo Scrum |
| Fuentes revisadas | `docs/scrum/r1-definicion-inicial.md`, `docs/scrum/r2-sprint-planning.md`, `docs/scrum/r3-ejecucion-sprint.md`, `docs/scrum/r4-sprint-review.md`, `docs/scrum/r5-retrospectiva.md`, `docs/scrum/reporte-sprint.md`, `specs/001-lista-compras/spec.md`, `specs/001-lista-compras/tasks.md`, `specs/001-lista-compras/manual-tests/`, commits locales |
| Criterio de trazabilidad | Relacionar solo datos con evidencia o mencion explicita |

## Matriz

| HU | Product Backlog | Issue GitHub | Sprint Backlog | Branch | Commits | Pull Request | Pruebas | Incremento | R-4 | Estado final |
|---|---|---|---|---|---|---|---|---|---|---|
| HU-001 Agregar producto | `Pb-1` Agregar producto; R-2 historia seleccionada HU-001 | Plantilla disponible en `.github/ISSUE_TEMPLATE/historia-usuario.md`; issue remoto no creado automaticamente | `Sp-10` a `Sp-18`; implementacion trazada en `Sp-13` a `Sp-17` | `feat/hu-001-agregar-producto`; integrado en `sprint-1-entrega` y `main` | `7a466c5 feat(frontend): implementar HU-001 lista de compras` | Plantilla disponible en `.github/pull_request_template.md`; PR remoto no creado automaticamente | Aceptacion manual aprobada: `hu-001-add-valid.md`, `hu-001-reject-empty.md`, `hu-001-list-order.md`, `hu-001-summary.md`; sintaxis `node --check js/state.js js/actions.js js/app.js` aprobada | `index.html`, `css/styles.css`, `js/state.js`, `js/actions.js`, `js/app.js`; aplicacion local abriendo `index.html` | R-4: HU-001 aceptada y Product Backlog marcado `done` | done |
| HU-002 Marcar producto comprado | `Pb-3` Marcar comprado y ver pendientes; R-2 historia seleccionada HU-002 | Plantilla disponible en `.github/ISSUE_TEMPLATE/historia-usuario.md`; issue remoto no creado automaticamente | `Sp-19` a `Sp-28`; implementacion trazada en `Sp-22` a `Sp-27` | `feat/hu-002-marcar-comprado`; integrado en `sprint-1-entrega` y `main` | `5e41a88 feat(frontend): implementar HU-002 marcar comprado` | Plantilla disponible en `.github/pull_request_template.md`; PR remoto no creado automaticamente | Aceptacion manual aprobada: `hu-002-mark-purchased.md`, `hu-002-toggle-pending.md`, `hu-002-zero-pending.md`, `hu-002-summary.md`; sintaxis `node --check js/state.js js/actions.js js/app.js` aprobada | `index.html`, `css/styles.css`, `js/state.js`, `js/actions.js`, `js/app.js`; aplicacion local abriendo `index.html` | R-4: HU-002 aceptada y Product Backlog marcado `done` | done |

## Brechas de trazabilidad

| ID | Brecha | Impacto | Accion sugerida | Responsable | Estado |
|---|---|---|---|---|---|
| BT-001 | No hay issues GitHub remotos registrados para HU-001 ni HU-002. | La relacion HU-Issue queda documentada por plantilla local, no por issue remoto. | Crear issues manualmente desde `.github/ISSUE_TEMPLATE/historia-usuario.md` si el docente exige trazabilidad remota. | Equipo Scrum | Pendiente manual |
| BT-002 | No hay Pull Request remoto registrado. | La revision/integracion por PR queda documentada por plantilla local y ramas Git, no por PR remoto. | Crear PR manualmente usando `.github/pull_request_template.md` si el equipo lo usa como evidencia de integracion. | Equipo Scrum | Pendiente manual |
| BT-003 | `Pb-2` Consultar productos no fue trazado como HU separada del Sprint Review. | La consulta/listado queda cubierta como parte de HU-001, pero no aceptada como fila independiente en R-4. | Registrar una HU separada o aceptar explicitamente `Pb-2` si el equipo necesita trazabilidad granular. | Equipo Scrum | Pendiente |

## Datos para completar manualmente

- Issues GitHub asociados a HU-001 y HU-002, si se requieren como recursos remotos.
- Pull Request asociado al incremento del Sprint 1, si se requiere como recurso remoto.
- Nombres reales de responsables si el equipo no desea usar `Estudiante A` y `Estudiante B`.

## Criterios usados

- Una HU se considera trazada solo si existe relacion verificable con Product
  Backlog, Sprint Backlog o evidencia equivalente.
- GitHub se usa como evidencia cuando hay issue, branch, commit o pull request
  registrado por el equipo.
- El estado final debe apoyarse en pruebas, incremento y R-4. Si falta alguno
  de esos datos, registrar `Pendiente`.
