---
name: speckit-scrum-trace
description: Generar matriz de trazabilidad Scrum.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.trace.md
---

# Scrum Trace: Matriz de trazabilidad

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/matriz-trazabilidad.md` usando
`.specify/extensions/scrum/templates/scrum-trace-template.md` para relacionar Historias de Usuario,
Product Backlog, GitHub, Sprint Backlog, pruebas, incremento y R-4.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal.
2. Leer los registros Scrum y artefactos disponibles, sin fallar si alguno no
   existe:
   - `.specify/extensions/scrum/docs/scrum/r1-definicion-inicial.md`
   - `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md`
   - `.specify/extensions/scrum/docs/scrum/r3-ejecucion-sprint.md`
   - `.specify/extensions/scrum/docs/scrum/r4-sprint-review.md`
   - `.specify/extensions/scrum/docs/scrum/r5-retrospectiva.md`
   - `specs/*/spec.md`
   - `specs/*/plan.md`
   - `specs/*/tasks.md`
   - issues, ramas, commits, pull requests, pruebas, incrementos o evidencias
     mencionadas por el usuario.
3. Leer `.specify/extensions/scrum/templates/scrum-trace-template.md` y conservar sus secciones base.
4. Construir una matriz con una fila por HU, item de Product Backlog o tarea
   trazable cuando la relacion sea verificable.
5. La matriz debe incluir estas columnas:
   - HU
   - Product Backlog
   - Issue GitHub
   - Sprint Backlog
   - Branch
   - Commits
   - Pull Request
   - Pruebas
   - Incremento
   - R-4
   - Estado final
6. Registrar solo informacion respaldada por artefactos disponibles o por la
   entrada del usuario. Si un dato se completara manualmente o falta evidencia,
   escribir `Pendiente`.
7. No inferir relaciones entre HU, tareas, issues, branches, commits o PRs si
   no hay identificadores, enlaces, menciones o evidencia clara.
8. Para pruebas, indicar tipo, resultado y evidencia cuando exista. Si solo se
   sabe que la prueba queda pendiente, escribir `Pendiente`.
9. Para incremento, registrar el artefacto, despliegue, version, demo o
   evidencia disponible. Si no hay incremento verificable, escribir
   `Pendiente`.
10. Para R-4, referenciar el resultado de Sprint Review cuando exista:
    terminado, no terminado, feedback, decision o actualizacion del Product
    Backlog. Si no hay R-4 o no contiene evidencia suficiente, escribir
    `Pendiente`.
11. Mantener una seccion breve para brechas de trazabilidad y datos que el
    equipo debe completar manualmente.
12. Relacionar GitHub solo como evidencia de trabajo; no crear issues, pull
    requests, releases ni tableros.
13. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
14. Devolver un resumen breve de filas generadas, campos pendientes y archivos
    escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/matriz-trazabilidad.md`
- Resumen breve con filas trazadas, brechas y datos pendientes.