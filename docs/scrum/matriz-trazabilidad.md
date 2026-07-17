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
| Responsable del registro | Pendiente |
| Fuentes revisadas | `docs/scrum/r1-definicion-inicial.md`, `docs/scrum/r2-sprint-planning.md`, `docs/scrum/r3-ejecucion-sprint.md`, `docs/scrum/r4-sprint-review.md`, `docs/scrum/r5-retrospectiva.md`, `specs/001-lista-compras/spec.md`, `specs/001-lista-compras/tasks.md`, commits locales |
| Criterio de trazabilidad | Relacionar solo datos con evidencia o mencion explicita |

## Matriz

| HU | Product Backlog | Issue GitHub | Sprint Backlog | Branch | Commits | Pull Request | Pruebas | Incremento | R-4 | Estado final |
|---|---|---|---|---|---|---|---|---|---|---|
| HU-001 Agregar producto | `Pb-1` Agregar producto; R-2 historia seleccionada HU-001 | Pendiente | `Sp-10` a `Sp-18`; implementacion trazada en `Sp-13` a `Sp-17` | `feat/hu-002-marcar-comprado` | `7a466c5 feat(frontend): implementar HU-001 lista de compras` | Pendiente | Aceptacion manual aprobada: agregar producto valido y validar nombre vacio; sintaxis `node --check app.js` aprobada; evidencia detallada en archivos manuales pendiente | `index.html`, `styles.css`, `app.js`; aplicacion local abriendo `index.html`; demo de agregar productos y validar campo obligatorio | R-4: HU-001 aceptada y Product Backlog marcado `done` | done |
| HU-002 Marcar producto comprado | `Pb-3` Marcar comprado y ver pendientes; R-2 historia seleccionada HU-002 | Pendiente | `Sp-19` a `Sp-28`; implementacion trazada en `Sp-22` a `Sp-27` | `feat/hu-002-marcar-comprado` | `5e41a88 feat(frontend): implementar HU-002 marcar comprado` | Pendiente | Aceptacion manual aprobada: marcar comprado, desmarcar y contador de pendientes; sintaxis `node --check app.js` aprobada; evidencia detallada en archivos manuales pendiente | `app.js`, `styles.css`; aplicacion local abriendo `index.html`; demo de marcar/desmarcar comprado y ver contador pendiente | R-4: HU-002 aceptada y Product Backlog marcado `done` | done |

## Brechas de trazabilidad

| ID | Brecha | Impacto | Accion sugerida | Responsable | Estado |
|---|---|---|---|---|---|
| BT-001 | No hay issues GitHub registrados para HU-001 ni HU-002. | La relacion HU-Issue no puede verificarse. | Crear o registrar issues si el equipo requiere trazabilidad GitHub completa. | Pendiente | Pendiente |
| BT-002 | No hay Pull Request registrado. | La revision/integracion por PR queda sin evidencia. | Crear o registrar PR si el equipo lo usa como evidencia de integracion. | Pendiente | Pendiente |
| BT-003 | No existen archivos de evidencia manual detallada bajo `specs/001-lista-compras/manual-tests/`. | Las pruebas estan aprobadas por R-3/R-4, pero falta respaldo documental detallado. | Completar evidencia manual si el docente la requiere. | Pendiente | Pendiente |
| BT-004 | `Pb-2` Consultar productos no fue trazado como HU separada del Sprint Review. | La consulta/listado queda cubierta como parte de HU-001, pero no aceptada como fila independiente en R-4. | Registrar una HU separada o aceptar explicitamente `Pb-2` si el equipo necesita trazabilidad granular. | Pendiente | Pendiente |

## Datos para completar manualmente

- Repositorio o URL GitHub.
- Issues GitHub asociados a HU-001 y HU-002.
- Pull Request asociado al incremento del Sprint 1.
- Responsable del registro de trazabilidad.
- Evidencia manual detallada en `specs/001-lista-compras/manual-tests/`.

## Criterios usados

- Una HU se considera trazada solo si existe relacion verificable con Product
  Backlog, Sprint Backlog o evidencia equivalente.
- GitHub se usa como evidencia cuando hay issue, branch, commit o pull request
  registrado por el equipo.
- El estado final debe apoyarse en pruebas, incremento y R-4. Si falta alguno
  de esos datos, registrar `Pendiente`.
