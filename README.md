# Lista de compras

Aplicacion web local para agregar productos, verlos en una lista, marcarlos como comprados y consultar cuantos siguen pendientes.

## Como ejecutar

1. Abrir `index.html` directamente en un navegador moderno.
2. Agregar productos desde el campo `Nombre de producto`.
3. Marcar o desmarcar productos con el checkbox de cada item.

No requiere servidor, base de datos, cuenta de usuario ni despliegue externo.

## Ruta de revision para el docente

1. Revisar la especificacion en `specs/001-lista-compras/spec.md`.
2. Revisar el plan tecnico en `specs/001-lista-compras/plan.md`.
3. Revisar las tareas en `specs/001-lista-compras/tasks.md`.
4. Revisar los registros Scrum:
   - `docs/scrum/r1-definicion-inicial.md`
   - `docs/scrum/r2-sprint-planning.md`
   - `docs/scrum/r3-ejecucion-sprint.md`
   - `docs/scrum/r4-sprint-review.md`
   - `docs/scrum/r5-retrospectiva.md`
   - `docs/scrum/matriz-trazabilidad.md`
   - `docs/scrum/reporte-sprint.md`
5. Revisar la evidencia manual en `specs/001-lista-compras/manual-tests/`.
6. Revisar las plantillas GitHub agregadas en `.github/` para issues, tareas de sprint, pull requests y labels recomendados.

## Evidencia Git sugerida

| Rama | Proposito |
|---|---|
| `main` | Entrega final revisable. |
| `pr/hu-001-agregar-producto` | Evidencia de implementacion de HU-001. |
| `feat/hu-002-marcar-comprado` | Evidencia de implementacion de HU-002. |
| `docs/scrum-evidence` | Evidencia documental Scrum. |
| `sprint-1-entrega` | Integracion final del Sprint 1. |

## Verificacion

```bash
node --check js/state.js js/actions.js js/app.js
```

La misma verificacion basica se ejecuta en GitHub Actions mediante
`.github/workflows/validate-lista-compras.yml`.

La validacion funcional esta registrada en:

- `specs/001-lista-compras/manual-tests/hu-001-summary.md`
- `specs/001-lista-compras/manual-tests/hu-002-summary.md`
- `specs/001-lista-compras/manual-tests/acceptance-criteria.md`
- `specs/001-lista-compras/manual-tests/ui-contract.md`
