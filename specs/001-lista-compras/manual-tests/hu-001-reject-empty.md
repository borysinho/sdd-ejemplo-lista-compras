# Prueba manual HU-001: rechazar nombre vacio

| Campo | Valor |
|---|---|
| Historia | HU-001 Agregar producto |
| Tarea | T011 |
| Fecha | 2026-07-17 |
| Tipo | Aceptacion manual / caja negra |
| Resultado | Aprobado |

## Pasos

1. Abrir `index.html` en un navegador moderno.
2. Dejar el campo `Nombre de producto` vacio o escribir solo espacios.
3. Activar el boton `Agregar`.

## Resultado esperado

- No se agrega ningun producto nuevo.
- Se informa que el nombre del producto es obligatorio.
- El contador de pendientes no cambia.

## Resultado observado

- La lista no cambia.
- Se muestra `El nombre del producto es obligatorio.`.
- El contador conserva su valor previo.

## Evidencia

- Validacion implementada en `js/actions.js`.
- Mensaje y estado `aria-invalid` conectados en `js/app.js`.
