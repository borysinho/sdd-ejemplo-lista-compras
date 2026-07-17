# Research: Lista de compras

## Decision: Aplicacion estatica local con archivos separados

**Rationale**: El alcance solicitado no requiere servidor, autenticacion, base de datos ni despliegue. Separar `index.html`, `css/styles.css` y archivos JavaScript permite mantener responsabilidades claras sin introducir herramientas o dependencias.

**Alternatives considered**:

- Aplicacion de una sola pagina con todo embebido en `index.html`: descartada porque mezcla estructura, estilos y comportamiento.
- Framework frontend: descartado porque agrega configuracion innecesaria para un Sprint academico pequeno.
- Backend local: descartado porque no existe necesidad de comunicacion remota ni persistencia.

## Decision: Persistencia solo en memoria para Sprint 1

**Rationale**: La especificacion permite una lista simple de uso local y la solicitud explicita mantener persistencia solo en memoria. Esto reduce riesgo, evita almacenamiento accidental fuera de alcance y facilita validar los flujos esenciales.

**Alternatives considered**:

- `localStorage`: descartado para Sprint 1 porque conservar datos entre recargas ampliaria el comportamiento esperado.
- Archivo o base de datos local: descartado porque agrega permisos, formatos y manejo de errores fuera del alcance.
- Servicio remoto: descartado por restriccion de no backend ni despliegue.

## Decision: Estado centralizado en `js/state.js`

**Rationale**: La lista necesita agregar productos, alternar estados y calcular pendientes. Un modulo dedicado al estado evita duplicar conteos o mezclar manipulacion visual con reglas de la lista.

**Alternatives considered**:

- Guardar estado directamente en elementos del DOM: descartado porque dificulta calcular pendientes y probar reglas.
- Variables globales dispersas: descartado porque aumenta errores en un ejercicio pequeno.

## Decision: Acciones de usuario separadas en `js/actions.js`

**Rationale**: Las acciones `agregar producto` y `alternar comprado` son reglas de usuario que deben validar entrada, normalizar nombres y pedir actualizacion del estado sin depender de estilos o marcado.

**Alternatives considered**:

- Implementar las acciones dentro de manejadores de eventos: descartado porque acopla validaciones con detalles del DOM.
- Crear una arquitectura de servicios compleja: descartado porque excede el alcance academico.

## Decision: Validacion manual guiada para Sprint 1

**Rationale**: El proyecto parte sin infraestructura de pruebas. Para una aplicacion local pequena, una guia de validacion con escenarios observables cubre el riesgo principal y evita introducir dependencias solo para testing.

**Alternatives considered**:

- Pruebas automatizadas con runner JavaScript: pospuestas porque agregan setup no solicitado.
- Validacion informal sin guia: descartada porque los criterios de aceptacion deben verificarse de forma repetible.
