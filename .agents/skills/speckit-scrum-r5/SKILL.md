---
name: speckit-scrum-r5
description: Generar Sprint Retrospective R-5.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.r5.md
---

# Scrum R-5: Sprint Retrospective

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/r5-retrospectiva.md` usando
`.specify/extensions/scrum/templates/scrum-r5-template.md`.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal,
   especialmente la seccion "Retrospectiva de Sprint (R-5)" y el formato F2.
2. Leer los registros del Sprint disponibles, sin fallar si alguno no existe:
   - `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md`
   - `.specify/extensions/scrum/docs/scrum/r3-ejecucion-sprint.md`
   - `.specify/extensions/scrum/docs/scrum/r4-sprint-review.md`
   - notas del equipo, acuerdos, impedimentos, pruebas, feedback, commits,
     ramas, pull requests o evidencias mencionadas por el usuario.
3. Leer `.specify/extensions/scrum/templates/scrum-r5-template.md` y conservar su estructura base.
4. Registrar solo informacion respaldada por R-2, R-3, R-4, artefactos
   disponibles o por la entrada del usuario. No inventar sprint, fechas,
   participantes, acuerdos, responsables, evidencias ni decisiones.
5. Completar la discusion de retrospectiva con:
   - que salio bien,
   - que no salio bien,
   - problemas encontrados,
   - como se resolvieron o por que siguen sin resolverse,
   - que cambiar para mejorar.
6. Escribir `Pendiente` en cada celda o bloque donde falte informacion
   verificable.
7. Para acciones de mejora, incluir responsable, fecha objetivo y criterio de
   cierre solo si esa informacion existe en los artefactos o en la entrada del
   usuario. Si falta alguno de esos datos, escribir `Pendiente`.
8. Convertir mejoras aceptadas en acciones concretas de proceso para el
   siguiente Sprint, revisando personas, interacciones, procesos, herramientas
   y Definition of Done cuando haya evidencia.
9. Mantener separadas las mejoras de proceso de los cambios del Product
   Backlog. Si R-4 propone cambios al Product Backlog, registrarlos en una
   seccion separada como referencia, no como accion de mejora del proceso.
10. Relacionar GitHub solo como evidencia de trabajo si hay datos disponibles;
    no crear issues, pull requests, releases ni tableros.
11. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
12. Devolver un resumen breve de acuerdos, acciones de mejora, pendientes y
    archivos escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/r5-retrospectiva.md`
- Resumen breve con acciones de mejora para el proximo Sprint.