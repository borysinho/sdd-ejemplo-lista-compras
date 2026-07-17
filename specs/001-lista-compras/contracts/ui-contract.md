# UI Contract: Lista de compras

## Purpose

Define el comportamiento observable de la interfaz local para que implementacion y validacion compartan los mismos compromisos.

## Screen: Lista de compras

### Required Visible Elements

- Titulo visible: `Lista de compras`.
- Campo de texto para ingresar el nombre del producto.
- Control para agregar el producto ingresado.
- Lista visible de productos agregados.
- Indicador visible del total de productos pendientes.
- Estado vacio cuando no existen productos.
- Mensaje de validacion cuando se intenta agregar un producto sin nombre.

### User Actions

#### Add Product

**Input**: Nombre de producto escrito por el usuario.

**Preconditions**:

- El campo de nombre existe y acepta texto.

**Behavior**:

- Si el nombre contiene texto despues de quitar espacios extremos, se agrega un nuevo producto pendiente.
- Si el nombre queda vacio, no se agrega ningun producto.
- El campo puede limpiarse despues de una adicion valida.
- La lista visible y el conteo de pendientes se actualizan en la misma interaccion.

**Observable Outcomes**:

- Producto valido aparece en la lista como pendiente.
- Producto invalido muestra un mensaje de nombre obligatorio.
- El conteo de pendientes aumenta en uno solo cuando la adicion es valida.

#### Toggle Purchased State

**Input**: Accion del usuario sobre un producto existente.

**Preconditions**:

- Existe al menos un producto en la lista.

**Behavior**:

- Si el producto esta pendiente, pasa a comprado.
- Si el producto esta comprado, vuelve a pendiente.
- La lista visible y el conteo de pendientes se actualizan en la misma interaccion.

**Observable Outcomes**:

- El producto muestra claramente su estado actual.
- El conteo de pendientes disminuye al marcar comprado y aumenta al desmarcar.

### Empty State

**When** la lista no contiene productos, **Then** la pantalla muestra un estado vacio comprensible y el conteo de pendientes es `0`.

### Error State

**When** el usuario intenta agregar un producto sin nombre valido, **Then** la pantalla informa que el nombre es obligatorio y conserva la lista sin cambios.
