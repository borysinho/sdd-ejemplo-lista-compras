# Reporte breve de Sprint

> Fuente funcional: `docs/EnfoqueScrumV3.md`.
> Fuentes base revisadas: `docs/scrum/`, `specs/001-lista-compras/`,
> commits locales, ramas Git y evidencia manual.

## Resumen

| Campo | Valor |
|---|---|
| Equipo | Estudiante A; Estudiante B |
| Sprint | Sprint 1 |
| Periodo | 2026-07-17 |
| Objetivo del Sprint | Implementar HU-001 agregar producto y HU-002 marcar producto comprado para entregar una lista local funcional. |
| Fecha del reporte | 2026-07-17 |
| Fuente principal | R-1, R-2, R-3, R-4, R-5, matriz de trazabilidad y pruebas manuales |

## Historias comprometidas

| ID | Historia / item | Evidencia de compromiso | Estado |
|---|---|---|---|
| HU-001 | Agregar producto | R-2 Sprint Planning; `specs/001-lista-compras/tasks.md` T010-T018 | Terminado |
| HU-002 | Marcar producto comprado | R-2 Sprint Planning; `specs/001-lista-compras/tasks.md` T019-T028 | Terminado |

## Historias terminadas

| ID | Historia / item | Evidencia | Resultado |
|---|---|---|---|
| HU-001 | Agregar producto | `index.html`, `css/styles.css`, `js/state.js`, `js/actions.js`, `js/app.js`, `specs/001-lista-compras/manual-tests/hu-001-summary.md` | Aprobado |
| HU-002 | Marcar producto comprado | `css/styles.css`, `js/state.js`, `js/actions.js`, `js/app.js`, `specs/001-lista-compras/manual-tests/hu-002-summary.md` | Aprobado |

## PRs / evidencias

| Referencia | Tipo | Relacion con historia / tarea | Estado |
|---|---|---|---|
| `feat/hu-001-agregar-producto` | Rama Git | HU-001 | Publicable como evidencia |
| `feat/hu-002-marcar-comprado` | Rama Git | HU-002 | Publicable como evidencia |
| `sprint-1-entrega` | Rama Git | Incremento Sprint 1 | Publicable como evidencia |
| `.github/ISSUE_TEMPLATE/*` y `.github/pull_request_template.md` | Plantillas GitHub | Trazabilidad manual de issues y PR | Agregado |

## Pruebas

| Historia / tarea | Tipo de prueba | Resultado | Evidencia |
|---|---|---|---|
| HU-001 | Aceptacion manual | Aprobado | `specs/001-lista-compras/manual-tests/hu-001-summary.md` |
| HU-002 | Aceptacion manual | Aprobado | `specs/001-lista-compras/manual-tests/hu-002-summary.md` |
| T029 | Criterios SC-001 a SC-005 | Aprobado | `specs/001-lista-compras/manual-tests/acceptance-criteria.md` |
| T030 | Contrato UI | Aprobado | `specs/001-lista-compras/manual-tests/ui-contract.md` |
| Codigo JS | Sintaxis JavaScript | Aprobado | `node --check js/state.js js/actions.js js/app.js` |

## Problemas

| Problema | Impacto | Accion tomada | Estado |
|---|---|---|---|
| El repositorio remoto fue recreado sin ramas publicadas. | El docente no podia revisar la evidencia en GitHub. | Preparar `main` con el incremento final y publicar ramas de evidencia. | Resuelto al publicar |
| La evidencia manual detallada no estaba materializada. | La trazabilidad de pruebas quedaba incompleta. | Crear archivos en `specs/001-lista-compras/manual-tests/`. | Resuelto |

## Pendientes

| Pendiente | Responsable | Motivo | Proxima accion |
|---|---|---|---|
| Crear issues o PR reales si el docente los exige como recurso remoto. | Equipo | La extension indica plantillas locales y creacion manual, no API automatica. | Usar `.github/ISSUE_TEMPLATE/` y `.github/pull_request_template.md`. |
| Confirmar nombres reales de responsables y fechas academicas exactas. | Equipo | En los registros originales quedaron datos genericos. | Sustituir `Estudiante A/B` si corresponde. |

## Acciones del siguiente Sprint

| Accion | Responsable | Origen | Prioridad |
|---|---|---|---|
| Evaluar persistencia local al recargar. | Product Owner | Feedback R-4 | Media |
| Actualizar R-3 inmediatamente despues de cada HU. | Scrum Master | R-5 retrospectiva | Alta |
