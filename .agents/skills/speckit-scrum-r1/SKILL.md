---
name: speckit-scrum-r1
description: Generar R-1 Definicion Inicial / Sprint 0 del proyecto Scrum.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.r1.md
---

# Scrum R-1: Definicion Inicial / Sprint 0

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar `.specify/extensions/scrum/docs/scrum/r1-definicion-inicial.md` usando
`.specify/extensions/scrum/templates/scrum-r1-template.md` para registrar la Definicion Inicial /
Sprint 0 descrita en `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal.
2. Leer los artefactos Spec Kit disponibles: `.specify/memory/constitution.md`,
   `specs/*/spec.md`, `specs/*/plan.md` y `specs/*/tasks.md`.
3. Leer `.specify/extensions/scrum/templates/scrum-r1-template.md` y conservar sus secciones base.
4. Leer las plantillas UML disponibles cuando el proyecto requiera modelos
   iniciales:
   - `.specify/extensions/scrum/templates/uml/contexto-casos-uso-template.puml`
   - `.specify/extensions/scrum/templates/uml/modelo-conceptual-clases-template.puml`
   - `.specify/extensions/scrum/templates/uml/diagrama-paquetes-template.puml`
   - `.specify/extensions/scrum/templates/uml/diagrama-despliegue-template.puml`
5. Extraer solo datos respaldados por los artefactos o por la entrada del
   usuario. No inventar nombres, fechas, acuerdos, herramientas, modelos,
   evidencias ni decisiones.
6. Completar el registro R-1 con el siguiente mapeo del Sprint 0:
   - a) Equipo Scrum multifuncional y autogestionado: Product Owner, Scrum
     Master, Developers y observaciones de composicion.
   - b) Objetivo del producto.
   - c) Requerimientos iniciales.
   - d) Duracion de Sprint, idealmente de 2 a 4 semanas si fue definida.
   - e) Infraestructura tecnologica para gestion del proyecto y desarrollo.
   - f) Practicas de ingenieria para el trabajo tecnico durante los Sprints.
   - g) Modelos iniciales de contexto, datos y arquitectura. Para arquitectura,
     usar PlantUML UML 2.5+ con `package` y `dependency` en diagramas de
     paquetes, y `node`, `artifact` y `database` en diagramas de despliegue
     cuando aplique. No implementar ni mezclar C4.
   - h) Criterios de calidad, incluyendo Definition of Done si existe.
   - i) Product Backlog inicial usando el formato F3: id, nombre corto,
     descripcion como historia de usuario y prioridad.
7. Escribir `Pendiente` en cada celda o bloque donde falte informacion.
8. Relacionar GitHub solo como evidencia de trabajo si hay datos disponibles
   en los artefactos; no crear issues, pull requests, releases ni tableros.
9. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
10. Devolver un resumen breve de campos completados, campos pendientes y
   archivos escritos.

## Salida esperada

- `.specify/extensions/scrum/docs/scrum/r1-definicion-inicial.md`
- Resumen breve de campos completados, pendientes relevantes y archivos
  escritos.