# Patrones Estructurales en NestJS

Este proyecto implementa los patrones **Composite** y **Decorator** usando NestJS y TypeScript.

## Patrones Implementados

### 1. Patrón Composite

- **TiendaTeComponent**: Clase base abstracta
- **CajaTe**: Componente Leaf (caja individual)
- **PaqueteCajas**: Componente Composite (contenedor)

### 2. Patrón Decorator

- **NotificadorDecorator**: Decorador base
- **EmailDecorator**: Notificación por email
- **SmsDecorator**: Notificación por SMS
- **LogDecorator**: Registro de actividad
- **DescuentoDecorator**: Aplicación de descuentos

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Modo desarrollo
npm run start:dev

# Compilar y ejecutar
npm run build
npm start
```

## Uso del Sistema

### Endpoint Principal

Hacer una petición GET a `http://localhost:3000` ejecuta automáticamente todas las demostraciones de los patrones.

```bash
curl http://localhost:3000
```

### Demostraciones Incluidas

1. **Demo Composite**: Crea paquetes anidados de té y calcula unidades totales
2. **Demo Decorator**: Aplica notificaciones por SMS y Email
3. **Demo Avanzado**: Combina múltiples decoradores (SMS, Email, Descuentos, Logging)

### Salida Esperada

Los resultados se muestran en la consola del servidor:

```
=== DEMO EMPAQUETADOR DE TÉ (Patrón Composite) ===
Añado una caja de Caja de Té Blanco
Añado una caja de Caja de Té Blanco
Añado una caja de Caja de Té Verde
Este paquete consta de 144 unidades
...

=== DEMO NOTIFICACIONES (Patrón Decorator) ===
[SMS] Notificando envío de 144 unidades de té.
[EMAIL] Notificando envío de 144 unidades de té.
...

=== DEMO AVANZADO (Múltiples Decoradores) ===
[SMS] Notificando envío de 420 unidades de té.
[EMAIL] Notificando envío de 420 unidades de té.
[DESCUENTO] Aplicando 15% de descuento por volumen (420 unidades)
[LOG] 2025-10-28T18:23:04.942Z - Envío registrado: 357 unidades de té
...
```

## Estructura del Proyecto

```
src/
├── te/                    # Patrón Composite
│   ├── te.component.ts    # Clase base abstracta
│   ├── caja-te.ts        # Componente Leaf
│   ├── paquete-cajas.ts  # Componente Composite
│   ├── te.service.ts     # Servicio principal
│   └── te.module.ts      # Módulo de té
├── notificador/          # Patrón Decorator
│   ├── notificador.decorator.ts
│   ├── email.decorator.ts
│   ├── sms.decorator.ts
│   ├── log.decorator.ts
│   └── descuento.decorator.ts
├── app.module.ts         # Módulo principal
├── app.service.ts        # Servicio principal
└── app.controller.ts     # Controlador principal
```

## Características

- ✅ **Patrón Composite**: Composición recursiva de objetos
- ✅ **Patrón Decorator**: Funcionalidades dinámicas sin modificar código existente
- ✅ **Encadenamiento de decoradores**: Múltiples decoradores aplicados secuencialmente
- ✅ **Cálculo automático**: Suma recursiva de unidades
- ✅ **Descuentos por volumen**: Aplicación automática según cantidad
- ✅ **Logging detallado**: Registro de todas las operaciones
- ✅ **API REST**: Endpoint único para ejecutar todas las demos
