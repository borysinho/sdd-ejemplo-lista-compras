# R-2 Sprint Planning y Sprint Backlog F5

> Fuente funcional: `docs/EnfoqueScrumV3.md`, seccion "Sprint Planning
> (R-2)".
> Fuentes Spec Kit sugeridas: `specs/*/spec.md`, `specs/*/plan.md` y
> `specs/*/tasks.md`.
> Si falta informacion verificable, registrar `Pendiente`.

## Datos del Sprint

| Campo | Valor |
|---|---|
| Sprint | Sprint 1 |
| Fecha de planificacion | Pendiente |
| Fecha de inicio | Pendiente |
| Fecha de finalizacion | Pendiente |
| Objetivo del Sprint | Implementar HU-001 agregar producto y HU-002 marcar producto comprado para entregar una lista local funcional con productos pendientes/comprados y conteo actualizado. |
| Capacidad estimada | 5 PHU |
| Responsable del registro | Pendiente |
| Fuente Spec Kit / evidencia | `specs/001-lista-compras/spec.md`, `specs/001-lista-compras/plan.md`, `specs/001-lista-compras/tasks.md`, entrada del usuario |
| Estado del registro | Borrador |

## Historias de Usuario candidatas F4

Usar el formato F4 para cada historia candidata. Mantener las 3C:
Card, Conversation y Confirmation.

### HU-001 - Agregar producto

| Campo | Valor |
|---|---|
| ID | HU-001 |
| Nombre corto | Agregar producto |
| Prioridad | Alta |
| PHU / estimacion | Pendiente |
| Fuente | `specs/001-lista-compras/spec.md` User Story 1; `specs/001-lista-compras/tasks.md` Phase 3 |

**Card**

Como persona que prepara una compra, quiero registrar productos por nombre, para construir rapidamente mi lista antes de ir a comprar.

**Conversation**

- El nombre del producto es obligatorio.
- Un nombre vacio o compuesto solo por espacios debe rechazarse sin alterar la lista.
- Los espacios al inicio o al final se eliminan antes de validar y mostrar el nombre.
- Los productos duplicados estan permitidos como elementos independientes.
- La persistencia del Sprint 1 es solo en memoria.

**Confirmation**

- Dado que la lista esta vacia, cuando el usuario ingresa `Leche` y confirma la adicion, entonces `Leche` aparece como producto pendiente.
- Dado que el campo esta vacio o solo contiene espacios, cuando el usuario intenta agregar un producto, entonces el producto no se agrega y se muestra una indicacion de nombre obligatorio.
- Dado que el usuario agrega varios productos, cuando observa la lista, entonces los productos se muestran en orden de adicion.

**Responsable sugerido / asignado**

Estudiante A

### HU-002 - Marcar producto comprado

| Campo | Valor |
|---|---|
| ID | HU-002 |
| Nombre corto | Marcar producto comprado |
| Prioridad | Media |
| PHU / estimacion | Pendiente |
| Fuente | `specs/001-lista-compras/spec.md` User Story 3; `specs/001-lista-compras/tasks.md` Phase 4 |

**Card**

Como usuario durante la compra, quiero marcar productos como comprados y ver cuantos siguen pendientes, para saber que falta adquirir.

**Conversation**

- Cada producto debe mostrar un estado distinguible entre pendiente y comprado.
- Marcar un producto pendiente lo cambia a comprado.
- Marcar nuevamente un producto comprado lo devuelve a pendiente.
- El conteo de pendientes debe actualizarse despues de cada cambio de estado.
- La funcionalidad depende de que exista al menos un producto agregado para validar el flujo completo.

**Confirmation**

- Dado que hay tres productos pendientes, cuando el usuario marca uno como comprado, entonces ese producto queda identificado como comprado y el conteo baja a dos.
- Dado que un producto esta comprado, cuando el usuario lo marca nuevamente, entonces vuelve a pendiente y el conteo aumenta en uno.
- Dado que todos los productos estan comprados, cuando el usuario revisa el conteo, entonces el sistema muestra cero productos pendientes.

**Responsable sugerido / asignado**

Estudiante B

## Estimaciones

| Historia | Tecnica usada | Estimacion | Observaciones |
|---|---|---|---|
| HU-001 | Pendiente | Pendiente | Responsable asignado: Estudiante A. La capacidad total del Sprint es 5 PHU, pero no existe distribucion por HU. |
| HU-002 | Pendiente | Pendiente | Responsable asignado: Estudiante B. La capacidad total del Sprint es 5 PHU, pero no existe distribucion por HU. |

## Historias seleccionadas para el Sprint

| ID | Card resumida | Motivo de seleccion | Puntos | Riesgo | Estado |
|---|---|---|---|---|---|
| HU-001 | Como persona que prepara una compra, quiero registrar productos por nombre, para construir rapidamente mi lista antes de ir a comprar. | Solicitada por el usuario para Sprint 1; corresponde al MVP de agregar productos. | Pendiente | Pendiente | Seleccionada |
| HU-002 | Como usuario durante la compra, quiero marcar productos como comprados y ver cuantos siguen pendientes, para saber que falta adquirir. | Solicitada por el usuario para Sprint 1; completa el seguimiento de productos pendientes/comprados. | Pendiente | Pendiente | Seleccionada |

## Decisiones de diseno

| Area | Decision | Estado |
|---|---|---|
| Contexto / casos de uso | Usar el contexto definido en R-1: usuario individual interactua con Lista de compras para agregar, listar, marcar comprado y consultar pendientes. | Definido |
| Arquitectura / paquetes | Referenciar `.specify/extensions/scrum/docs/uml/diagrama-paquetes.puml` si se materializa el modelo; el plan separa `index.html`, `css/styles.css`, `js/state.js`, `js/actions.js` y `js/app.js`. | Definido en `plan.md`; archivo UML pendiente |
| Arquitectura / despliegue | Referenciar `.specify/extensions/scrum/docs/uml/diagrama-despliegue.puml` si se materializa el modelo; ejecucion local en navegador, sin backend, base de datos ni despliegue externo. | Definido en `plan.md`; archivo UML pendiente |
| Datos | Usar `Producto` y `ListaDeCompras` con estado en memoria, segun `specs/001-lista-compras/data-model.md`. | Definido |
| Interfaz | Pantalla local con titulo, campo de producto, control de agregar, lista, estado vacio, mensaje de validacion e indicador de pendientes, segun `contracts/ui-contract.md`. | Definido |

## Sprint Backlog F5

| ID | Tarea | Historia | Estimacion | Responsable | Estado | Fuente / evidencia |
|---|---|---|---|---|---|---|
| Sp-1 | Crear directorios `css/`, `js/` y `docs/scrum/`. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T001 |
| Sp-2 | Crear documento base `index.html` con enlaces a estilos y scripts. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T002 |
| Sp-3 | Crear archivo base `css/styles.css`. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T003 |
| Sp-4 | Crear archivos base `js/state.js`, `js/actions.js` y `js/app.js`. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T004 |
| Sp-5 | Crear directorio de evidencia manual `specs/001-lista-compras/manual-tests/`. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T005 |
| Sp-6 | Agregar regiones UI para titulo, formulario, validacion, conteo, estado vacio y lista. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T006 |
| Sp-7 | Implementar coleccion de productos, generacion de id y selector de pendientes en memoria. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T007 |
| Sp-8 | Implementar esqueleto de render para estado vacio, lista, validacion y conteo. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T008 |
| Sp-9 | Agregar estilos base de layout, formulario, lista, error, pendientes y comprados. | Soporte Sprint 1 | Pendiente | Pendiente | Por hacer | `tasks.md` T009 |
| Sp-10 | Documentar prueba manual de agregar producto valido. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T010 |
| Sp-11 | Documentar prueba manual de rechazar nombre vacio o solo espacios. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T011 |
| Sp-12 | Documentar prueba manual de listar multiples productos en orden. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T012 |
| Sp-13 | Implementar normalizacion y validacion de nombre obligatorio. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T013 |
| Sp-14 | Implementar accion de agregar producto pendiente. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T014 |
| Sp-15 | Conectar formulario con la accion de agregar producto. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T015 |
| Sp-16 | Renderizar productos agregados en orden y con estado pendiente. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T016 |
| Sp-17 | Mostrar validacion sin alterar la lista cuando el nombre es invalido. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T017 |
| Sp-18 | Ejecutar y registrar resultados manuales de HU-001. | HU-001 | Pendiente | Estudiante A | Por hacer | `tasks.md` T018 |
| Sp-19 | Documentar prueba manual de marcar un producto pendiente como comprado. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T019 |
| Sp-20 | Documentar prueba manual de devolver un producto comprado a pendiente. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T020 |
| Sp-21 | Documentar prueba manual de conteo cero cuando todos estan comprados. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T021 |
| Sp-22 | Implementar accion para alternar comprado por id de producto. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T022 |
| Sp-23 | Agregar control de marcado para cada producto. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T023 |
| Sp-24 | Conectar eventos de marcado con actualizacion de estado y render. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T024 |
| Sp-25 | Renderizar productos comprados con estado visual distinguible. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T025 |
| Sp-26 | Renderizar conteo de pendientes despues de agregar o marcar. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T026 |
| Sp-27 | Agregar estilos para estado comprado. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T027 |
| Sp-28 | Ejecutar y registrar resultados manuales de HU-002. | HU-002 | Pendiente | Estudiante B | Por hacer | `tasks.md` T028 |
| Sp-29 | Validar SC-001 a SC-005 y registrar resultados. | HU-001 / HU-002 | Pendiente | Pendiente | Por hacer | `tasks.md` T029 |
| Sp-30 | Validar contrato UI y registrar resultados. | HU-001 / HU-002 | Pendiente | Pendiente | Por hacer | `tasks.md` T030 |

Estados sugeridos: Por hacer | En proceso | Terminado

## Pendientes para iniciar

- Confirmar fecha de planificacion, fecha de inicio y fecha de finalizacion del Sprint 1.
- Definir responsable del registro R-2.
- Definir estimacion PHU individual de HU-001 y HU-002, o confirmar que solo se usara capacidad total de 5 PHU.
- Confirmar estrategia concreta de GitHub para ramas, issues, pull requests y commits.
- Confirmar responsables de tareas compartidas de soporte y validacion final.
- Confirmar Definition of Done formal del Sprint.

## Evidencia GitHub relacionada

| Elemento | Referencia | Observacion |
|---|---|---|
| Rama | `001-lista-compras` | Rama logica declarada en `plan.md`; evidencia GitHub real pendiente |
| Issue / tarea | Pendiente | No se crearon issues remotos |
| Pull Request | Pendiente | No se crearon pull requests |
| Commit | Pendiente | No hay commit GitHub asociado al Sprint 1 registrado en los artefactos |
