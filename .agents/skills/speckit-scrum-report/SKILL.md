---
name: speckit-scrum-report
description: Generar reporte breve de Sprint para docente o ayudante.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.report.md
---

# Scrum Report: Reporte breve de Sprint

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/reporte-sprint.md` usando
`.specify/extensions/scrum/templates/scrum-report-template.md` para resumir el estado de un Sprint en una
pagina util para revision academica de docente o ayudante.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal.
2. Leer las fuentes disponibles, sin fallar si alguna no existe:
   - `.specify/extensions/scrum/docs/scrum/r1-definicion-inicial.md`
   - `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md`
   - `.specify/extensions/scrum/docs/scrum/r3-ejecucion-sprint.md`
   - `.specify/extensions/scrum/docs/scrum/r4-sprint-review.md`
   - `.specify/extensions/scrum/docs/scrum/r5-retrospectiva.md`
   - `.specify/extensions/scrum/docs/scrum/matriz-trazabilidad.md`
   - `specs/*/tasks.md`
   - `specs/*/plan.md`
   - PRs, issues, commits, pruebas, demos o evidencias mencionadas por el
     usuario.
3. Leer `.specify/extensions/scrum/templates/scrum-report-template.md` y conservar sus secciones base.
4. Completar el reporte con informacion verificable desde `.specify/extensions/scrum/docs/scrum/`, la
   matriz de trazabilidad, artefactos Spec Kit y datos manuales entregados por
   el usuario.
5. Incluir obligatoriamente estas secciones:
   - equipo,
   - sprint,
   - objetivo,
   - historias comprometidas,
   - historias terminadas,
   - PRs / evidencias,
   - pruebas,
   - problemas,
   - pendientes,
   - acciones del siguiente sprint.
6. Registrar solo datos respaldados por artefactos o por la entrada del
   usuario. Si falta informacion, escribir `Pendiente`.
7. Mantener el reporte breve y legible: maximo una pagina razonable, tablas
   cortas y texto directo.
8. No crear analisis extenso, burndown, velocity, tablero tipo Jira ni metricas
   avanzadas no descritas por la fuente local.
9. Relacionar GitHub solo como evidencia de trabajo; no crear issues, pull
   requests, releases ni tableros.
10. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
11. Devolver un resumen breve de datos usados, campos pendientes y archivos
    escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/reporte-sprint.md`
- Resumen breve para el equipo con evidencias usadas y pendientes principales.