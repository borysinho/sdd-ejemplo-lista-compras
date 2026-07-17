---
name: speckit-scrum-r3
description: Registrar ejecucion del Sprint R-3, Daily Scrum e incremento.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.r3.md
---

# Scrum R-3: Ejecucion del Sprint

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/r3-ejecucion-sprint.md` usando
`.specify/extensions/scrum/templates/scrum-r3-template.md`.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal.
2. Leer el Sprint Backlog disponible, especialmente
   `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md`, y las tareas Spec Kit si existen:
   - `specs/*/tasks.md`
   - `specs/*/plan.md`
   - reportes, commits, ramas, pull requests o evidencias mencionadas por el
     usuario.
   No fallar si alguno no existe.
3. Leer `.specify/extensions/scrum/templates/scrum-r3-template.md` y conservar su estructura base.
4. Registrar solo informacion respaldada por artefactos o por la entrada del
   usuario. Usar `Pendiente` para sprint, responsables, fechas, acuerdos,
   pruebas, evidencias, impedimentos o decisiones faltantes.
5. Registrar las tareas tomadas desde el Sprint Backlog con responsable,
   estado, evidencia, pruebas asociadas e impedimentos. Mantener los estados
   sugeridos: `Por hacer`, `En proceso`, `Terminado`.
6. No marcar una tarea, historia o incremento como `Terminado` si no existe
   evidencia de implementacion y prueba o validacion. Si falta evidencia, dejar
   el estado en `En proceso` o `Pendiente`, segun corresponda.
7. Incluir Daily Scrum de forma breve con las respuestas: ayer, hoy e
   impedimentos. No crear reportes extensos si no hay informacion.
8. Registrar pruebas por historia o tarea cuando existan: unidad, integracion,
   aceptacion, caja negra, revision de criterios de aceptacion u otra tecnica
   indicada por el proyecto.
9. Registrar impedimentos abiertos, responsable de seguimiento y accion
   siguiente cuando exista informacion verificable.
10. Referenciar diagramas UML actualizados solo cuando existan o hayan sido
    mencionados como evidencia:
    - Arquitectura / paquetes: `.specify/extensions/scrum/docs/uml/diagrama-paquetes.puml`
    - Arquitectura / despliegue: `.specify/extensions/scrum/docs/uml/diagrama-despliegue.puml`
    - Datos: `.specify/extensions/scrum/docs/uml/modelo-conceptual-clases.puml`
    - Secuencia de una HU: `.specify/extensions/scrum/docs/uml/diagrama-secuencia-<hu>.puml`
    - Estados de una HU o entidad: `.specify/extensions/scrum/docs/uml/diagrama-estados-<hu>.puml`
    - Tiempo, esperas o sincronizacion de una HU:
      `.specify/extensions/scrum/docs/uml/diagrama-tiempo-<hu>.puml`
    - UI u otro comportamiento: ruta indicada por el proyecto o `Pendiente`
    Usar UML 2.5+ con PlantUML cuando corresponda; no implementar C4 en este
    MVP. Los diagramas dinamicos son opcionales y se crean solo cuando aportan
    claridad a una HU; no exigir que todos los equipos creen secuencia, estados
    y tiempo para cada historia.
11. Verificar Definition of Done si existe. Si no existe, registrar
    `Pendiente`. Cada criterio cumplido debe tener evidencia.
12. Relacionar GitHub solo como evidencia de trabajo si hay datos disponibles;
    no crear issues, pull requests, releases ni tableros.
13. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
14. Devolver un resumen breve de incremento, pruebas, riesgos y archivos
   escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/r3-ejecucion-sprint.md`
- Resumen de incremento, pruebas y riesgos abiertos.