# R-1 Definicion Inicial / Sprint 0

> Fuente funcional: `docs/EnfoqueScrumV3.md`, seccion "Actividades de
> Definicion Inicial (R-1)".
> Si falta informacion verificable, registrar `Pendiente`.

## Datos generales

| Campo | Valor |
|---|---|
| Proyecto | Lista de compras |
| Fecha | 2026-07-17 |
| Sprint inicial | Sprint 0 |
| Responsable del registro | Pendiente |
| Fuente Spec Kit / evidencia | `specs/001-lista-compras/spec.md`, `specs/001-lista-compras/plan.md`, `specs/001-lista-compras/tasks.md`, entrada del usuario |
| Estado del registro | Borrador |

## Equipo Scrum

| Rol | Responsable(s) | Responsabilidad / observacion |
|---|---|---|
| Product Owner | Estudiante A | Responsable del Product Backlog y del valor del producto. Tambien participa como Developer. |
| Scrum Master | Estudiante B | Facilita el proceso y remueve impedimentos. Tambien participa como Developer. |
| Developers | Estudiante A; Estudiante B | Crean el incremento del producto. |

### Composicion del equipo

| Criterio R-1 | Registro |
|---|---|
| Equipo multifuncional | Estudiante A cubre Product Owner y desarrollo; Estudiante B cubre Scrum Master y desarrollo. |
| Equipo autogestionado | Pendiente |
| Observaciones | Equipo academico de 2 integrantes. GitHub se usara como evidencia manual. |

## Objetivo del producto

Crear una aplicacion local llamada Lista de compras que permita a un usuario agregar productos con nombre obligatorio, listar productos agregados, marcar productos como comprados y ver cuantos productos siguen pendientes.

## Requerimientos iniciales

| ID | Requerimiento inicial | Fuente / evidencia | Prioridad |
|---|---|---|---|
| RQ-001 | Permitir agregar un producto mediante un nombre obligatorio y rechazar nombres vacios o solo con espacios. | `specs/001-lista-compras/spec.md` FR-001, FR-002 | Alta |
| RQ-002 | Mostrar todos los productos agregados en una lista visible, conservando el orden de adicion. | `specs/001-lista-compras/spec.md` FR-003 | Media |
| RQ-003 | Permitir cambiar el estado de un producto entre pendiente y comprado. | `specs/001-lista-compras/spec.md` FR-004, FR-005 | Media |
| RQ-004 | Mostrar y actualizar en todo momento la cantidad de productos pendientes. | `specs/001-lista-compras/spec.md` FR-006, FR-007 | Media |
| RQ-005 | Mantener el alcance local e individual, sin login, sincronizacion, backend, base de datos ni despliegue. | `specs/001-lista-compras/spec.md` FR-008, FR-009; `specs/001-lista-compras/plan.md` | Alta |

## Duracion del Sprint

| Campo | Valor |
|---|---|
| Duracion acordada | 2 semanas |
| Justificacion | Duracion indicada por el usuario y dentro del rango recomendado por el enfoque Scrum. |
| Rango recomendado por el enfoque | 2 a 4 semanas |
| Observaciones | El alcance fue acotado para caber en un Sprint academico de 2 semanas. |

## Infraestructura tecnologica

### Gestion del proyecto

| Herramienta / recurso | Uso esperado | Estado |
|---|---|---|
| Spec Kit | Mantener especificacion, plan, tareas y trazabilidad inicial del proyecto. | Definido |
| GitHub | Evidencia manual de trabajo mediante repositorio, commits, ramas, issues o pull requests si el equipo los registra. | Definido por usuario; `https://github.com/borysinho/sdd-ejemplo-lista-compras` |
| `docs/scrum/` | Carpeta planificada para registros Scrum R-1 a R-5 y matriz de trazabilidad. | Planificado en `tasks.md` |

### Desarrollo del software

| Herramienta / recurso | Uso esperado | Estado |
|---|---|---|
| HTML5 | Estructura de la aplicacion local. | Definido en `plan.md` |
| CSS3 | Estilos visuales de la aplicacion local. | Definido en `plan.md` |
| JavaScript moderno | Estado en memoria y acciones de usuario. | Definido en `plan.md` |
| Navegador moderno de escritorio | Ejecucion y validacion local. | Definido en `quickstart.md` |

### Repositorio y evidencia GitHub

| Elemento | Registro |
|---|---|
| Repositorio | `https://github.com/borysinho/sdd-ejemplo-lista-compras` |
| Ramas / estrategia de versionamiento | `main` como entrega revisable; `feat/hu-001-agregar-producto`, `feat/hu-002-marcar-comprado`, `docs/scrum-evidence` y `sprint-1-entrega` como evidencia de avance. |
| Issues / Pull Requests / commits como evidencia | Commits y ramas publicados como evidencia; plantillas locales GitHub disponibles en `.github/` para crear issues o PR manuales si se requieren. |

## Practicas de ingenieria

| Practica | Aplicacion esperada durante el Sprint | Evidencia / herramienta |
|---|---|---|
| Estandares de codificacion | Separar estructura HTML, estilos CSS, estado de lista y acciones de usuario. | `specs/001-lista-compras/plan.md`; `specs/001-lista-compras/tasks.md` |
| Control de versiones | Usar GitHub como evidencia manual del trabajo si el equipo registra commits, issues o pull requests. | GitHub; datos concretos pendientes |
| Pruebas | Ejecutar pruebas manuales de criterios de aceptacion y contrato de UI. | `specs/001-lista-compras/quickstart.md`; `specs/001-lista-compras/tasks.md` T029-T030 |
| Integracion / despliegue | No requiere despliegue; ejecucion local abriendo `index.html`. | `specs/001-lista-compras/plan.md`; `specs/001-lista-compras/quickstart.md` |
| Revision de codigo | Pendiente | Pendiente |

## Modelos iniciales

| Modelo | Estado | Referencia |
|---|---|---|
| Contexto | Esbozado en este R-1 con informacion verificable de `spec.md`. | Seccion "Modelo de contexto" |
| Datos | Esbozado en este R-1 con entidades `ListaDeCompras` y `Producto`. | Seccion "Modelo conceptual de datos" |
| Arquitectura / paquetes | Esbozado en este R-1 con estructura HTML, estilos, estado, acciones y aplicacion. | Seccion "Modelo de paquetes" |
| Arquitectura / despliegue | Esbozado en este R-1 como ejecucion local en navegador sin base de datos ni backend. | Seccion "Modelo de despliegue" |

### Modelo de contexto

```plantuml
@startuml contexto-casos-uso-lista-compras
left to right direction
skinparam packageStyle rectangle

actor "Usuario" as Usuario

rectangle "Lista de compras" as Sistema {
  usecase "Agregar producto" as UC001
  usecase "Listar productos" as UC002
  usecase "Marcar producto comprado" as UC003
  usecase "Consultar pendientes" as UC004
}

Usuario -- UC001
Usuario -- UC002
Usuario -- UC003
Usuario -- UC004

@enduml
```

### Modelo conceptual de datos

```plantuml
@startuml modelo-conceptual-lista-compras
hide circle
skinparam classAttributeIconSize 0

class "ListaDeCompras" as ListaDeCompras {
  productos
  pendientes
}

class "Producto" as Producto {
  id
  nombre
  comprado
}

ListaDeCompras "1" -- "0..*" Producto : contiene

@enduml
```

### Modelo de paquetes

```plantuml
@startuml diagrama-paquetes-lista-compras
skinparam packageStyle rectangle

package "Estructura HTML" as PKG_HTML {
}

package "Estilos CSS" as PKG_CSS {
}

package "Aplicacion JavaScript" as PKG_JS {
}

package "Estado de lista" as PKG_STATE {
}

package "Acciones de usuario" as PKG_ACTIONS {
}

PKG_HTML ..> PKG_CSS : referencia
PKG_HTML ..> PKG_JS : carga
PKG_JS ..> PKG_STATE : consulta y actualiza
PKG_JS ..> PKG_ACTIONS : ejecuta
PKG_ACTIONS ..> PKG_STATE : modifica

@enduml
```

### Modelo de despliegue

```plantuml
@startuml diagrama-despliegue-lista-compras
skinparam componentStyle rectangle

node "Equipo local del usuario" as EquipoLocal {
  node "Navegador moderno" as Navegador {
    artifact "index.html" as Index
    artifact "css/styles.css" as Styles
    artifact "js/state.js" as State
    artifact "js/actions.js" as Actions
    artifact "js/app.js" as App
  }
}

Index --> Styles : referencia
Index --> App : carga
App --> State : usa estado en memoria
App --> Actions : ejecuta acciones
Actions --> State : actualiza lista

@enduml
```

### Notas de modelos iniciales

| Modelo | Notas / alcance inicial |
|---|---|
| Contexto | El actor verificable es el usuario individual de la aplicacion local. No se agregan actores externos. |
| Datos | El modelo conceptual se limita a `ListaDeCompras` y `Producto`, segun `data-model.md`. No representa tablas ni persistencia. |
| Arquitectura / paquetes | El diagrama usa `package` y dependencias UML para separar estructura HTML, estilos, estado, acciones y aplicacion. |
| Arquitectura / despliegue | El despliegue se limita al equipo local y navegador. No hay backend, base de datos ni servicio externo. |

## Criterios de calidad

| Criterio | Descripcion | Forma de verificacion |
|---|---|---|
| Definition of Done | Pendiente | Pendiente |
| Criterios de aceptacion | Agregar producto valido, rechazar nombre vacio, listar productos, alternar comprado/pendiente y actualizar conteo. | Escenarios de aceptacion de `spec.md` y `quickstart.md` |
| Calidad de codigo | Separacion de responsabilidades entre HTML, CSS, estado, acciones y conexion de eventos. | Revision contra `plan.md` y `tasks.md` |
| Pruebas | Pruebas manuales guiadas para HU-001, HU-002, criterios de exito y contrato de UI. | `tasks.md` T010-T030; `quickstart.md` |
| Seguridad / permisos | Sin login, sin permisos, sin backend y sin datos persistentes en Sprint 1. | Revision del alcance en `spec.md` y `plan.md` |
| Documentacion | Mantener Spec Kit y registros Scrum como evidencia academica. | `specs/001-lista-compras/`; `docs/scrum/` planificado |

## Product Backlog inicial

Formato F3: describir cada requerimiento funcional como
`Como <rol>, quiero <accion/funcionalidad>, para <beneficio/objetivo>`.

| ID | Nombre corto del requerimiento | Descripcion del requerimiento funcional | Prioridad |
|---|---|---|---|
| Pb-1 | Agregar producto | Como persona que prepara una compra, quiero registrar productos por nombre, para construir rapidamente mi lista antes de ir a comprar. | Alta |
| Pb-2 | Consultar productos | Como usuario, quiero ver todos los productos que agregue, para revisar que mi lista este completa. | Media |
| Pb-3 | Marcar comprado y ver pendientes | Como usuario durante la compra, quiero marcar productos como comprados y ver cuantos siguen pendientes, para saber que falta adquirir. | Media |

## Pendientes y riesgos iniciales

| ID | Pendiente / riesgo | Impacto | Responsable |
|---|---|---|---|
| PR-001 | Responsable del registro no definido. | Bajo | Pendiente |
| PR-002 | URL o nombre del repositorio GitHub no definido. | Medio | Resuelto: `https://github.com/borysinho/sdd-ejemplo-lista-compras` |
| PR-003 | Estrategia concreta de ramas, issues y pull requests no definida. | Medio | Resuelto parcialmente: ramas y plantillas GitHub definidas; issues/PR remotos quedan manuales. |
| PR-004 | Definition of Done formal del equipo no definida. | Medio | Pendiente |
| PR-005 | Asignacion detallada de tareas por integrante no definida. | Medio | Pendiente |
