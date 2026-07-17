# R-4 Sprint Review

> Fuente funcional: `docs/EnfoqueScrumV3.md`, seccion "Revision de Sprint
> (R-4)" y formato F1.
> Fuentes base sugeridas: `docs/scrum/r3-ejecucion-sprint.md`,
> `docs/scrum/r2-sprint-planning.md`, `specs/*/tasks.md`, PRs, commits,
> despliegues o evidencias mencionadas por el equipo.
> Si falta informacion verificable, registrar `Pendiente`.
> No marcar elementos como `Terminado` ni `done` sin evidencia de incremento,
> prueba, validacion o demo presentada.

## Datos de revision

| Campo | Valor |
|---|---|
| Sprint | Sprint 1 |
| Fecha | 2026-07-17 |
| Objetivo de la revision | Inspeccionar el incremento de Lista de compras y validar HU-001 y HU-002 contra la demo presentada. |
| Lugar / medio | Pendiente |
| Participantes | Estudiante A, Estudiante B y docente |
| Fuente R-3 / evidencias revisadas | `docs/scrum/r3-ejecucion-sprint.md`; commits `7a466c5`, `5e41a88`; entrada del usuario |

## Elementos terminados

Registrar solo items con evidencia suficiente de incremento terminado y
validado. Si la evidencia no alcanza, mover el item a "Elementos no
terminados".

| ID | Item / historia | Evidencia | Validacion / criterio cumplido | Estado Product Backlog |
|---|---|---|---|---|
| HU-001 | Agregar producto | Commit `7a466c5`; R-3 registra pruebas manuales aprobadas para agregar producto valido y validar campo obligatorio; demo presentada en Sprint Review. | Aceptada por entrada del usuario: agregar productos y validar campo obligatorio. | done |
| HU-002 | Marcar producto comprado | Commit `5e41a88`; R-3 registra pruebas manuales aprobadas para marcar, desmarcar y contador de pendientes; demo presentada en Sprint Review. | Aceptada por entrada del usuario: marcar comprado y ver contador pendiente. | done |

## Elementos no terminados

| ID | Item / historia | Evidencia revisada | Motivo | Accion propuesta |
|---|---|---|---|---|
| PB-FUT-001 | Guardar lista al recargar | Feedback de Sprint Review | Fuera del alcance del Sprint 1; no se implemento persistencia por decision de alcance. | Volver al Product Backlog futuro. |
| DOC-001 | Issues o PR remotos | Plantillas GitHub locales agregadas en `.github/` | La extension Scrum indica creacion manual; no se crearon recursos remotos por API. | Crear issues o PR manualmente si el docente los requiere. |

## Demo presentada

| Funcion / incremento | Presentado por | Evidencia | Resultado |
|---|---|---|---|
| Agregar productos a la lista | Estudiante A / Estudiante B | Entrada del usuario; commit `7a466c5`; `index.html`, `js/app.js`, `css/styles.css` | Demo presentada; HU-001 aceptada. |
| Validar campo obligatorio | Estudiante A / Estudiante B | Entrada del usuario; R-3; commit `7a466c5` | Demo presentada; validacion aceptada. |
| Marcar y desmarcar producto comprado | Estudiante A / Estudiante B | Entrada del usuario; R-3; commit `5e41a88` | Demo presentada; HU-002 aceptada. |
| Ver contador de productos pendientes | Estudiante A / Estudiante B | Entrada del usuario; R-3; commit `5e41a88` | Demo presentada; contador aceptado. |

## Feedback recibido

Si no hay feedback real de invitados, PO, docente, usuarios o equipo, escribir
`Pendiente`.

| Fuente | Feedback | Accion / decision |
|---|---|---|
| Docente / participantes de la revision | Guardar lista al recargar. | Registrar como item futuro del Product Backlog; no entra al Sprint 1. |

## Decisiones tomadas

| ID | Decision | Motivo / evidencia | Responsable |
|---|---|---|---|
| DEC-001 | Aceptar HU-001 como terminada. | Demo presentada y aceptacion informada por usuario; evidencia en commit `7a466c5` y R-3. | Pendiente |
| DEC-002 | Aceptar HU-002 como terminada. | Demo presentada y aceptacion informada por usuario; evidencia en commit `5e41a88` y R-3. | Pendiente |
| DEC-003 | Mantener persistencia al recargar fuera del Sprint 1. | Feedback de Sprint Review; alcance Sprint 1 excluye persistencia. | Pendiente |

## Actualizacion del Product Backlog

Marcar como `done` solo los items terminados con evidencia. Para items no
terminados, indicar si pasan al siguiente Sprint o vuelven al Product Backlog.

| ID | Cambio | Motivo / evidencia | Proximo estado |
|---|---|---|---|
| HU-001 | Marcar como `done`. | HU aceptada en Sprint Review; R-3 y commit `7a466c5`. | done |
| HU-002 | Marcar como `done`. | HU aceptada en Sprint Review; R-3 y commit `5e41a88`. | done |
| PB-FUT-001 | Agregar item "Guardar lista al recargar". | Feedback recibido en Sprint Review. | Product Backlog futuro |

## Adaptaciones para el siguiente Sprint

- Evaluar persistencia local para conservar la lista al recargar.
- Usar las plantillas GitHub locales para crear issues o PR remotos si el docente los requiere.
- Preparar R-5 Retrospective con aprendizajes del Sprint 1.
