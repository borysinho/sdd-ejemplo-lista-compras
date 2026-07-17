# R-3 Ejecucion del Sprint

> Fuente funcional: `docs/EnfoqueScrumV3.md`, secciones "Ejecucion del
> Sprint (R-3)" y "Daily Scrum".
> Fuente base: Sprint Backlog de `docs/scrum/r2-sprint-planning.md`.
> Si falta informacion verificable, registrar `Pendiente`.
> No marcar una tarea, historia o incremento como `Terminado` sin evidencia de
> implementacion y pruebas o validacion.

## Estado del Sprint

| Campo | Valor |
|---|---|
| Sprint | Sprint 1 |
| Objetivo | Implementar HU-001 agregar producto y HU-002 marcar producto comprado para entregar una lista local funcional con productos pendientes/comprados y conteo actualizado. |
| Fecha de actualizacion | 2026-07-17 |
| Responsable del registro | Pendiente |
| Fuente Sprint Backlog | `docs/scrum/r2-sprint-planning.md` |
| Estado general | Terminado con evidencia manual |

## Tareas tomadas del Sprint Backlog

Registrar solo tareas presentes en el Sprint Backlog o informadas por el
equipo. Estados sugeridos: Por hacer | En proceso | Terminado.

| ID | Historia / HU | Tarea | Responsable | Estado | Evidencia | Pruebas / validacion |
|---|---|---|---|---|---|---|
| Sp-2 | Soporte Sprint 1 | Crear documento base `index.html` con enlaces a estilos y scripts. | Pendiente | Terminado | `index.html`; commit `7a466c5` | Revision de archivo y `node --check js/state.js js/actions.js js/app.js` |
| Sp-3 | Soporte Sprint 1 | Crear archivo base de estilos. | Pendiente | Terminado | `css/styles.css`; commit `7a466c5` y ajuste de cierre. | Revision de archivo |
| Sp-4 | Soporte Sprint 1 | Crear JavaScript base para estado, acciones y conexion UI. | Pendiente | Terminado | `js/state.js`, `js/actions.js`, `js/app.js`; commits `7a466c5`, `5e41a88` y ajuste de cierre. | `node --check js/state.js js/actions.js js/app.js` |
| Sp-6 | Soporte Sprint 1 | Agregar regiones UI para titulo, formulario, validacion, conteo, estado vacio y lista. | Pendiente | Terminado | `index.html`; commit `7a466c5` | Revision de criterios UI de HU-001 |
| Sp-7 | Soporte Sprint 1 | Implementar coleccion de productos, generacion de id y selector de pendientes en memoria. | Pendiente | Terminado | `js/state.js`; commits `7a466c5`, `5e41a88` y ajuste de cierre | `node --check js/state.js js/actions.js js/app.js` |
| Sp-8 | Soporte Sprint 1 | Implementar render para estado vacio, lista, validacion y conteo. | Pendiente | Terminado | `js/app.js`; commits `7a466c5`, `5e41a88` | `node --check js/state.js js/actions.js js/app.js` |
| Sp-9 | Soporte Sprint 1 | Agregar estilos base de layout, formulario, lista, error, pendientes y comprados. | Pendiente | Terminado | `css/styles.css`; commits `7a466c5`, `5e41a88` | Revision de archivo |
| Sp-10 | HU-001 | Documentar prueba manual de agregar producto valido. | Estudiante A | Terminado | `specs/001-lista-compras/manual-tests/hu-001-add-valid.md` | Aprobado |
| Sp-11 | HU-001 | Documentar prueba manual de rechazar nombre vacio o solo espacios. | Estudiante A | Terminado | `specs/001-lista-compras/manual-tests/hu-001-reject-empty.md` | Aprobado |
| Sp-12 | HU-001 | Documentar prueba manual de listar multiples productos en orden. | Estudiante A | Terminado | `specs/001-lista-compras/manual-tests/hu-001-list-order.md` | Aprobado |
| Sp-13 | HU-001 | Implementar normalizacion y validacion de nombre obligatorio. | Estudiante A | Terminado | `js/actions.js`; commit `7a466c5` y ajuste de cierre | Prueba manual informada previamente: producto vacio muestra validacion |
| Sp-14 | HU-001 | Implementar accion de agregar producto pendiente. | Estudiante A | Terminado | `js/actions.js`; commit `7a466c5` y ajuste de cierre | Prueba manual informada previamente: agregar producto valido aprobado |
| Sp-15 | HU-001 | Conectar formulario con la accion de agregar producto. | Estudiante A | Terminado | `index.html`, `js/app.js`; commit `7a466c5` | Prueba manual informada previamente: agregar producto valido aprobado |
| Sp-16 | HU-001 | Renderizar productos agregados en orden y con estado pendiente. | Estudiante A | Terminado | `js/app.js`; commit `7a466c5` | Prueba manual informada previamente: agregar producto valido aprobado |
| Sp-17 | HU-001 | Mostrar validacion sin alterar la lista cuando el nombre es invalido. | Estudiante A | Terminado | `js/app.js`; commit `7a466c5` | Prueba manual informada previamente: producto vacio muestra validacion |
| Sp-18 | HU-001 | Ejecutar y registrar resultados manuales de HU-001. | Estudiante A | Terminado | `specs/001-lista-compras/manual-tests/hu-001-summary.md` | Aprobado |
| Sp-19 | HU-002 | Documentar prueba manual de marcar un producto pendiente como comprado. | Estudiante B | Terminado | `specs/001-lista-compras/manual-tests/hu-002-mark-purchased.md` | Aprobado |
| Sp-20 | HU-002 | Documentar prueba manual de devolver un producto comprado a pendiente. | Estudiante B | Terminado | `specs/001-lista-compras/manual-tests/hu-002-toggle-pending.md` | Aprobado |
| Sp-21 | HU-002 | Documentar prueba manual de conteo cero cuando todos estan comprados. | Estudiante B | Terminado | `specs/001-lista-compras/manual-tests/hu-002-zero-pending.md` | Aprobado |
| Sp-22 | HU-002 | Implementar accion para alternar comprado por id de producto. | Estudiante B | Terminado | `js/actions.js`, `js/state.js`; commit `5e41a88` y ajuste de cierre | Prueba manual informada: marcar y desmarcar aprobado |
| Sp-23 | HU-002 | Agregar control de marcado para cada producto. | Estudiante B | Terminado | `js/app.js`; commit `5e41a88` | Prueba manual informada: marcar comprado aprobado |
| Sp-24 | HU-002 | Conectar eventos de marcado con actualizacion de estado y render. | Estudiante B | Terminado | `js/app.js`; commit `5e41a88` | Prueba manual informada: marcar/desmarcar y contador aprobado |
| Sp-25 | HU-002 | Renderizar productos comprados con estado visual distinguible. | Estudiante B | Terminado | `js/app.js`, `css/styles.css`; commit `5e41a88` | Prueba manual informada: marcar comprado aprobado |
| Sp-26 | HU-002 | Renderizar conteo de pendientes despues de agregar o marcar. | Estudiante B | Terminado | `js/app.js`; commit `5e41a88` | Prueba manual informada: contador de pendientes aprobado |
| Sp-27 | HU-002 | Agregar estilos para estado comprado. | Estudiante B | Terminado | `css/styles.css`; commit `5e41a88` | Revision de archivo; prueba manual informada: marcar comprado aprobado |
| Sp-28 | HU-002 | Ejecutar y registrar resultados manuales de HU-002. | Estudiante B | Terminado | `specs/001-lista-compras/manual-tests/hu-002-summary.md` | Aprobado |
| Sp-29 a Sp-30 | HU-001 / HU-002 | Validacion final de criterios SC y contrato UI. | Equipo Scrum | Terminado | `acceptance-criteria.md`, `ui-contract.md` | Aprobado |

## Daily Scrum

| Fecha | Integrante | Ayer | Hoy | Impedimentos |
|---|---|---|---|---|
| 2026-07-17 | Pendiente | Se implemento HU-001 en la rama `feat/hu-001-agregar-producto`. | Registrar avance R-3 y mantener HU-002 pendiente para una siguiente iteracion. | Ninguno informado. |
| 2026-07-17 | Pendiente | Se implemento HU-002 en la rama `feat/hu-002-marcar-comprado`. | Registrar avance R-3 con evidencia de HU-002 y preparar informacion para R-4. | Pendiente |

## Impedimentos

| ID | Impedimento | Afecta a | Responsable de seguimiento | Accion siguiente | Estado |
|---|---|---|---|---|---|
| IMP-001 | Ninguno informado. | Pendiente | Pendiente | Continuar con registro de evidencias manuales y preparacion de R-4. | Cerrado |

## Diseno y UML actualizado

Referenciar diagramas solo cuando existan o hayan sido actualizados durante el
Sprint. Los diagramas dinamicos UML 2.5+ con PlantUML para secuencia, estados
o tiempo son opcionales por HU: usarlos solo cuando aporten claridad al
comportamiento, ciclo de vida, sincronizacion o tiempos relevantes de una
historia. No todos los equipos ni todas las HU deben crear los tres diagramas.
Si no corresponde o no hay evidencia, usar `Pendiente`.

| Area | Cambio realizado | Referencia UML / evidencia | Tarea relacionada |
|---|---|---|---|
| Arquitectura / paquetes | Pendiente | `docs/uml/diagrama-paquetes.puml` si corresponde | Pendiente |
| Arquitectura / despliegue | Pendiente | `docs/uml/diagrama-despliegue.puml` si corresponde | Pendiente |
| Datos | Estado en memoria con productos que contienen `id`, `nombre` y `comprado`; HU-002 alterna `comprado` por id y recalcula pendientes. | `js/state.js`; commits `7a466c5`, `5e41a88` y ajuste de cierre | Sp-7, Sp-22, Sp-26 |
| UI | Pantalla local con titulo, campo, boton, validacion, lista, estado vacio, conteo de pendientes y control checkbox por producto. | `index.html`, `css/styles.css`, `js/app.js`; commits `7a466c5`, `5e41a88` y ajuste de cierre | Sp-6, Sp-9, Sp-15, Sp-23, Sp-25 |
| Logica / comportamiento | Agregar producto valido, rechazar nombre vacio, marcar comprado, desmarcar y actualizar contador. | `js/actions.js`, `js/app.js`; commits `7a466c5`, `5e41a88` y ajuste de cierre | Sp-13 a Sp-17, Sp-22 a Sp-26 |
| Ciclo de vida / estados | Producto nuevo inicia pendiente y puede alternar entre pendiente y comprado durante la sesion local. | `js/state.js`; commit `5e41a88` y ajuste de cierre | Sp-22, Sp-24 |
| Tiempos / sincronizacion | Pendiente | `docs/uml/diagrama-tiempo-<hu>.puml` si corresponde | Pendiente |

## Pruebas

| Historia / tarea | Tipo | Criterio o alcance | Resultado | Evidencia |
|---|---|---|---|---|
| HU-001 / Sp-14, Sp-15, Sp-16 | Aceptacion manual | Agregar producto valido y verlo en lista visible como pendiente. | Aprobado | Entrada del usuario previa; commit `7a466c5` |
| HU-001 / Sp-13, Sp-17 | Aceptacion manual / caja negra | Producto vacio o solo espacios muestra validacion y no se agrega. | Aprobado | Entrada del usuario previa; commit `7a466c5` |
| HU-001 / Sp-7, Sp-8 | Sintaxis JavaScript | Verificar que `js/app.js` no tenga errores de sintaxis. | Aprobado | `node --check js/state.js js/actions.js js/app.js` ejecutado sin errores |
| HU-001 / Sp-12 | Aceptacion manual | Listar multiples productos en orden de adicion. | Aprobado | `specs/001-lista-compras/manual-tests/hu-001-list-order.md` |
| HU-002 / Sp-22, Sp-23, Sp-24, Sp-25 | Aceptacion manual / caja negra | Marcar producto pendiente como comprado y mostrarlo visualmente comprado. | Aprobado | Entrada del usuario; commit `5e41a88` |
| HU-002 / Sp-22, Sp-24 | Aceptacion manual / caja negra | Desmarcar producto comprado y devolverlo a pendiente. | Aprobado | Entrada del usuario; commit `5e41a88` |
| HU-002 / Sp-26 | Aceptacion manual | Actualizar contador de productos pendientes al marcar y desmarcar. | Aprobado | Entrada del usuario; commit `5e41a88` |
| HU-002 / Sp-22 a Sp-27 | Sintaxis JavaScript | Verificar que `js/app.js` no tenga errores de sintaxis tras HU-002. | Aprobado | `node --check js/state.js js/actions.js js/app.js` ejecutado sin errores |

## Incremento

| Campo | Valor |
|---|---|
| Historias o tareas integradas | HU-001 agregar producto y HU-002 marcar/desmarcar comprado con contador de pendientes en una aplicacion web local estatica. |
| Rama / commit / PR relacionado | Ramas `feat/hu-001-agregar-producto`, `feat/hu-002-marcar-comprado`, `sprint-1-entrega`; commits `7a466c5 feat(frontend): implementar HU-001 lista de compras` y `5e41a88 feat(frontend): implementar HU-002 marcar comprado`; PR remoto pendiente manual. |
| Entorno o despliegue | Aplicacion web local estatica abriendo `index.html` en navegador. |
| Evidencia del incremento | `index.html`, `css/styles.css`, `js/state.js`, `js/actions.js`, `js/app.js`; commits `7a466c5`, `5e41a88`; pruebas manuales en `specs/001-lista-compras/manual-tests/`; `node --check js/state.js js/actions.js js/app.js`. |
| Estado del incremento | Terminado para Sprint 1. |

## Definition of Done

| Criterio | Cumple | Evidencia |
|---|---|---|
| Tareas del Sprint Backlog completadas | Si | HU-001 y HU-002 implementadas; evidencias manuales y validacion final SC/contrato agregadas. |
| Codigo integrado en rama principal o rama acordada | Si | Rama `feat/hu-002-marcar-comprado`; commits `7a466c5`, `5e41a88`. |
| Pruebas ejecutadas y registradas | Si | Pruebas manuales HU-001 y HU-002 documentadas; `node --check js/state.js js/actions.js js/app.js` ejecutado sin errores. |
| Criterios de aceptacion revisados | Si | HU-001, HU-002, SC-001 a SC-005 y contrato UI registrados en `specs/001-lista-compras/manual-tests/`. |
| Diseno / UML actualizado si corresponde | Pendiente | No existen diagramas UML actualizados como evidencia. |
| Sin impedimentos bloqueantes abiertos | Pendiente | No se informaron impedimentos en HU-001; la entrada actual no declara impedimentos. |

## Pendientes para R-4

- Confirmar responsable del registro, fechas del Sprint y responsable de seguimiento.
- Crear o registrar PR remoto si el equipo lo requiere como evidencia de integracion.
