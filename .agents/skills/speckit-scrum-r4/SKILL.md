---
name: speckit-scrum-r4
description: Generar Sprint Review R-4.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.r4.md
---

# Scrum R-4: Sprint Review

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/r4-sprint-review.md` usando
`.specify/extensions/scrum/templates/scrum-r4-template.md` para registrar la Revision de Sprint R-4
descrita en `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal,
   especialmente la seccion "Revision de Sprint (R-4)" y el formato F1.
2. Leer las fuentes disponibles, sin fallar si alguna no existe:
   - `.specify/extensions/scrum/docs/scrum/r3-ejecucion-sprint.md`
   - `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md`
   - `specs/*/tasks.md`
   - `specs/*/plan.md`
   - evidencias, commits, ramas, pull requests, despliegues o reportes
     mencionados por el usuario.
3. Leer `.specify/extensions/scrum/templates/scrum-r4-template.md` y conservar sus secciones base.
4. Registrar solo informacion respaldada por R-3, tareas, PRs, evidencias
   disponibles o por la entrada del usuario. Usar `Pendiente` para sprint,
   fechas, participantes, demo, feedback, decisiones o actualizaciones faltantes.
5. Separar claramente:
   - elementos terminados,
   - elementos no terminados,
   - demo presentada,
   - feedback recibido,
   - decisiones tomadas,
   - actualizacion del Product Backlog.
6. No marcar una historia, tarea o item del Product Backlog como `Terminado` si
   no existe evidencia de incremento presentado y validacion suficiente
   registrada en R-3, tareas, PRs, pruebas, commits, despliegue u otra evidencia
   verificable. Si falta evidencia, registrar el item como no terminado o
   `Pendiente`, segun corresponda.
7. Para la demo presentada, indicar la funcion o incremento mostrado, quien lo
   presento, evidencia y resultado. Si no hay evidencia real de demo, escribir
   `Pendiente`.
8. Para feedback recibido, registrar fuente, comentario y accion o decision. Si
   no hay feedback real de invitados, PO, docente, usuarios o equipo, escribir
   `Pendiente`; no inventar opiniones.
9. Para decisiones y actualizacion del Product Backlog, marcar con `done` solo
   los elementos concluidos con evidencia, y registrar si los elementos no
   terminados pasan al siguiente Sprint o vuelven al Product Backlog. Si no hay
   acuerdo verificable, escribir `Pendiente`.
10. Relacionar GitHub solo como evidencia de trabajo si hay datos disponibles;
    no crear issues, pull requests, releases ni tableros.
11. Mantener el formato simple, con tablas breves y texto directo para revision
    rapida del docente.
12. Mantener el resultado orientado a inspeccion y adaptacion del producto.
13. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
14. Devolver un resumen breve de resultados, demo, feedback, decisiones,
    pendientes y archivos escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/r4-sprint-review.md`
- Resumen breve con elementos terminados, no terminados y cambios propuestos
  para el Product Backlog.