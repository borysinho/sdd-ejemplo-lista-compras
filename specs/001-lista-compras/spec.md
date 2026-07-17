# Feature Specification: Lista de compras

**Feature Branch**: `001-lista-compras`

**Created**: 2026-07-17

**Status**: Draft

**Input**: User description: "Crear una aplicacion local llamada Lista de compras para agregar productos con nombre obligatorio, listar productos agregados, marcar productos como comprados y mostrar cuantos siguen pendientes. No requiere cuentas de usuario ni publicacion externa. El alcance debe caber en un Sprint academico de 2 semanas."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Agregar productos a la lista (Priority: P1)

Como persona que prepara una compra, quiero registrar productos por nombre para construir rapidamente mi lista antes de ir a comprar.

**Why this priority**: Sin agregar productos no existe una lista util; es el flujo minimo que habilita todo el resto de la funcionalidad.

**Independent Test**: Puede probarse ingresando un nombre valido y verificando que el producto aparezca en la lista visible.

**Acceptance Scenarios**:

1. **Given** que la lista esta vacia, **When** el usuario ingresa "Leche" y confirma la adicion, **Then** "Leche" aparece como producto pendiente en la lista.
2. **Given** que el campo de nombre esta vacio o solo contiene espacios, **When** el usuario intenta agregar un producto, **Then** el producto no se agrega y el usuario recibe una indicacion clara de que el nombre es obligatorio.

---

### User Story 2 - Consultar productos agregados (Priority: P2)

Como usuario, quiero ver todos los productos que agregue para revisar que mi lista este completa.

**Why this priority**: La lista visible permite validar la informacion registrada y usar la aplicacion durante la compra.

**Independent Test**: Puede probarse agregando varios productos y comprobando que todos se muestran con sus nombres y estado actual.

**Acceptance Scenarios**:

1. **Given** que el usuario agrego "Pan", "Arroz" y "Huevos", **When** observa la lista, **Then** ve los tres productos en el orden en que fueron agregados.
2. **Given** que no hay productos agregados, **When** el usuario observa la lista, **Then** ve un estado vacio comprensible en lugar de informacion confusa.

---

### User Story 3 - Marcar productos como comprados y ver pendientes (Priority: P3)

Como usuario durante la compra, quiero marcar productos como comprados y ver cuantos siguen pendientes para saber que falta adquirir.

**Why this priority**: Este flujo convierte la lista en una herramienta de seguimiento durante la compra y reduce olvidos.

**Independent Test**: Puede probarse agregando varios productos, marcando algunos como comprados y verificando que el conteo de pendientes se actualice correctamente.

**Acceptance Scenarios**:

1. **Given** que hay tres productos pendientes, **When** el usuario marca uno como comprado, **Then** ese producto queda identificado como comprado y el conteo de pendientes baja a dos.
2. **Given** que todos los productos estan marcados como comprados, **When** el usuario revisa el conteo, **Then** el sistema muestra cero productos pendientes.

---

### Edge Cases

- El nombre del producto contiene espacios al inicio o al final: se considera el nombre sin esos espacios para validar y mostrar.
- El usuario intenta agregar un producto sin nombre: la lista no cambia y se informa que el nombre es obligatorio.
- La lista esta vacia: se muestra un estado vacio y el conteo de pendientes es cero.
- El usuario marca un producto ya comprado nuevamente: el producto vuelve a pendiente y el conteo se ajusta.
- El usuario agrega productos con nombres iguales: cada adicion se trata como un producto independiente de la lista.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir agregar un producto mediante un nombre obligatorio.
- **FR-002**: El sistema MUST rechazar productos cuyo nombre este vacio o compuesto solo por espacios.
- **FR-003**: El sistema MUST mostrar todos los productos agregados en una lista visible para el usuario.
- **FR-004**: El sistema MUST mostrar cada producto con un estado distinguible entre pendiente y comprado.
- **FR-005**: El usuario MUST poder cambiar el estado de un producto entre pendiente y comprado.
- **FR-006**: El sistema MUST mostrar en todo momento la cantidad de productos pendientes.
- **FR-007**: El sistema MUST actualizar la lista y el conteo de pendientes inmediatamente despues de agregar o cambiar el estado de un producto.
- **FR-008**: El sistema MUST estar acotado a uso local individual, sin cuentas de usuario, sincronizacion entre dispositivos ni publicacion en un entorno externo.
- **FR-009**: La funcionalidad MUST caber en un Sprint academico de 2 semanas, limitandose a agregar, listar, marcar comprado y contar pendientes.

### Key Entities

- **Producto**: Elemento de la lista de compras. Tiene un nombre proporcionado por el usuario y un estado que indica si esta pendiente o comprado.
- **Lista de compras**: Conjunto de productos agregados por el usuario durante una sesion de uso local.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un usuario puede agregar un producto valido y verlo en la lista en menos de 10 segundos.
- **SC-002**: El 100% de los intentos de agregar productos sin nombre son rechazados sin alterar la lista.
- **SC-003**: Despues de marcar o desmarcar un producto, el conteo de pendientes refleja el valor correcto en la misma interaccion.
- **SC-004**: Un usuario puede completar el flujo basico de agregar tres productos, marcar uno como comprado y confirmar dos pendientes en menos de 1 minuto.
- **SC-005**: La funcionalidad completa puede demostrarse sin cuentas, configuracion externa ni despliegue.

## Assumptions

- La aplicacion esta dirigida a un unico usuario que administra una lista simple de compra personal.
- La lista no necesita conservarse despues de cerrar o reiniciar la experiencia local, salvo que una fase posterior decida ampliar el alcance.
- No se requiere eliminar, editar, ordenar ni categorizar productos en esta version.
- Los productos duplicados estan permitidos porque pueden representar unidades o compras separadas.
- El alcance se mantiene deliberadamente pequeno para ser planificable, implementable y verificable dentro de 2 semanas academicas.
