---
name: speckit-scrum-github-setup
description: Guiar la instalacion manual de plantillas GitHub para Scrum FICCT.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: scrum:commands/speckit.scrum.github.setup.md
---

# Scrum GitHub Setup Manual

## Entrada del usuario

$ARGUMENTS

## Objetivo

Crear o actualizar plantillas GitHub locales bajo `.github/` usando las
plantillas de `.specify/extensions/scrum/templates/github/`, sin usar API de GitHub ni crear recursos
remotos automaticamente.

## Instrucciones

1. Leer `.specify/extensions/scrum/docs/EnfoqueScrumV3.md` y tratarlo como fuente funcional principal.
2. Leer las plantillas disponibles:
   - `.specify/extensions/scrum/templates/github/issue-historia-usuario-template.md`
   - `.specify/extensions/scrum/templates/github/issue-tarea-sprint-template.md`
   - `.specify/extensions/scrum/templates/github/pull-request-template.md`
   - `.specify/extensions/scrum/templates/github/labels-recomendados.yml`
3. Crear las carpetas locales si no existen:
   - `.github/`
   - `.github/ISSUE_TEMPLATE/`
4. Copiar o actualizar las plantillas en estas rutas objetivo:
   - `.github/ISSUE_TEMPLATE/historia-usuario.md`
   - `.github/ISSUE_TEMPLATE/tarea-sprint.md`
   - `.github/pull_request_template.md`
   - `.github/labels-recomendados.yml`
5. Si una ruta objetivo ya existe, revisar su contenido antes de reemplazarlo.
   Conservar informacion local del equipo cuando sea verificable y registrar
   `Pendiente` donde falten datos.
6. Mantener las plantillas simples y trazables: historia, tarea, Sprint,
   responsable, evidencia, criterios de aceptacion, pruebas y referencias a
   issues o pull requests.
7. No crear issues, pull requests, milestones, labels, releases ni tableros por
   API. La creacion en GitHub debe ser manual por el equipo.
8. Para labels, copiar `labels-recomendados.yml` como guia de configuracion
   manual. Indicar que el equipo debe crear o ajustar labels desde la interfaz
   de GitHub usando esos nombres, colores y descripciones.
9. No modificar el documento fuente `.specify/extensions/scrum/docs/EnfoqueScrumV3.md`.
10. Devolver un resumen breve de archivos creados o actualizados, archivos
    existentes respetados y pasos manuales pendientes en GitHub.

## Salida esperada

- `.github/ISSUE_TEMPLATE/historia-usuario.md`
- `.github/ISSUE_TEMPLATE/tarea-sprint.md`
- `.github/pull_request_template.md`
- `.github/labels-recomendados.yml`
- Resumen breve con pasos manuales pendientes.