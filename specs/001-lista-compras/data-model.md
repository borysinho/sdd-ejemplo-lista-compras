# Data Model: Lista de compras

## Entity: Producto

Representa un elemento agregado por el usuario a la lista de compras.

### Fields

- `id`: Identificador interno unico para distinguir productos, incluso si tienen el mismo nombre.
- `nombre`: Texto visible ingresado por el usuario.
- `comprado`: Estado booleano que indica si el producto ya fue comprado.

### Validation Rules

- `nombre` es obligatorio.
- `nombre` no puede estar vacio ni compuesto solo por espacios.
- Los espacios al inicio y al final se eliminan antes de validar y mostrar.
- Se permiten nombres duplicados; cada producto agregado conserva su propio `id` y estado.
- Un producto nuevo inicia con `comprado = false`.

### State Transitions

```text
pendiente --marcar comprado--> comprado
comprado --desmarcar comprado--> pendiente
```

## Entity: ListaDeCompras

Representa el conjunto de productos mantenido en memoria durante la sesion actual de la pagina.

### Fields

- `productos`: Coleccion ordenada de `Producto`.
- `pendientes`: Valor derivado de contar productos con `comprado = false`.

### Validation Rules

- La lista puede estar vacia.
- El orden de visualizacion sigue el orden de adicion.
- El conteo de pendientes se recalcula despues de agregar productos o alternar estados.

### Lifecycle

```text
pagina abierta -> lista vacia -> productos agregados -> estados alternados -> recarga/cierre -> lista descartada
```

## Relationships

- Una `ListaDeCompras` contiene cero o mas `Producto`.
- Cada `Producto` pertenece a la lista en memoria actual.
