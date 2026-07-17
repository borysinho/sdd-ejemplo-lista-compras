# Quickstart: Lista de compras

## Prerequisites

- Un navegador moderno de escritorio.
- Acceso local a los archivos del proyecto.
- No se requieren cuentas, servidor, base de datos ni conexion a internet.

## Planned File Layout

```text
index.html
css/styles.css
js/state.js
js/actions.js
js/app.js
```

## Run Locally

1. Abrir `index.html` directamente en el navegador.
2. Confirmar que la pantalla muestra `Lista de compras`, el campo para producto, el control de agregar, la lista y el conteo de pendientes.

## Validation Scenarios

### Scenario 1: Add a valid product

1. Ingresar `Leche` en el campo de producto.
2. Activar el control para agregar.
3. Expected: `Leche` aparece en la lista como pendiente.
4. Expected: El conteo de pendientes muestra `1`.

### Scenario 2: Reject empty product name

1. Dejar el campo vacio o escribir solo espacios.
2. Activar el control para agregar.
3. Expected: No aparece ningun producto nuevo.
4. Expected: Se muestra un mensaje indicando que el nombre es obligatorio.
5. Expected: El conteo de pendientes no cambia.

### Scenario 3: List multiple products in order

1. Agregar `Pan`, `Arroz` y `Huevos`.
2. Expected: Los tres productos aparecen visibles en ese orden.
3. Expected: Todos inician como pendientes.

### Scenario 4: Mark product as purchased

1. Con tres productos pendientes, marcar `Pan` como comprado.
2. Expected: `Pan` queda visualmente identificado como comprado.
3. Expected: El conteo de pendientes baja de `3` a `2`.

### Scenario 5: Toggle purchased product back to pending

1. Marcar nuevamente el producto comprado.
2. Expected: El producto vuelve a estado pendiente.
3. Expected: El conteo de pendientes aumenta en uno.

### Scenario 6: Empty state

1. Abrir o recargar la pagina.
2. Expected: La lista aparece vacia.
3. Expected: El conteo de pendientes muestra `0`.
4. Expected: Se muestra un estado vacio comprensible.

## References

- Data model: [data-model.md](./data-model.md)
- UI behavior contract: [contracts/ui-contract.md](./contracts/ui-contract.md)
- Manual acceptance evidence: [manual-tests](./manual-tests/)
- Scrum evidence: [../../docs/scrum](../../docs/scrum/)
