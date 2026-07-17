---
name: speckit-scrum-r2
description: Generar Sprint Planning R-2 y Sprint Backlog.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.r2.md
---

# Scrum R-2: Sprint Planning

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md` usando
`.specify/extensions/scrum/templates/scrum-r2-template.md` para registrar el Sprint Planning R-2 y el
Sprint Backlog F5 descritos en `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal.
2. Leer los artefactos Spec Kit disponibles, sin fallar si alguno no existe:
   - `.specify/memory/constitution.md`
   - `specs/*/spec.md`
   - `specs/*/plan.md`
   - `specs/*/tasks.md`
3. Leer `.specify/extensions/scrum/templates/scrum-r2-template.md` y conservar sus secciones base.
4. Leer `.specify/extensions/scrum/templates/user-story-f4-template.md` si existe para mantener el
   formato F4 de Historias de Usuario.
5. Extraer solo datos respaldados por los artefactos o por la entrada del
   usuario. No inventar sprint, fechas, capacidad, responsables,
   estimaciones, puntos, acuerdos, evidencias ni decisiones.
6. Completar el registro R-2 con el siguiente mapeo del Sprint Planning:
   - a) Historias de Usuario candidatas usando 3C:
     - Card: `Como <rol>, quiero <accion>, para <beneficio>`.
     - Conversation: reglas, aclaraciones, restricciones o dudas.
     - Confirmation: criterios de aceptacion verificables.
   - b) Objetivo del Sprint.
   - c) Estimacion en Puntos de Historia de Usuario cuando exista.
   - d) Historias de Usuario seleccionadas para el Sprint.
   - e) Diseno preliminar de arquitectura, datos o interfaz solo si existe.
     Para arquitectura, referenciar `.specify/extensions/scrum/docs/uml/diagrama-paquetes.puml` o
     `.specify/extensions/scrum/docs/uml/diagrama-despliegue.puml` cuando el Sprint planifique paquetes,
     dependencias, nodos, artefactos o bases de datos. Usar UML 2.5+ con
     PlantUML; no implementar C4.
   - f) Sprint Backlog F5 con tareas, estimacion, responsables y estado.
7. Relacionar tareas de `specs/*/tasks.md` con las Historias de Usuario cuando
   haya evidencia clara. Si no hay relacion verificable, registrar
   `Pendiente`.
8. Registrar responsables solo si aparecen en los artefactos o en la entrada
   del usuario. Si faltan, usar `Pendiente`.
9. Escribir `Pendiente` en cada celda o bloque donde falte informacion.
10. Relacionar GitHub solo como evidencia de trabajo si hay datos disponibles
    en los artefactos; no crear issues, pull requests, releases ni tableros.
11. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
12. Devolver un resumen breve de campos completados, pendientes y archivos
    escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/r2-sprint-planning.md`
- Resumen breve con supuestos y pendientes que bloquean el inicio del Sprint.