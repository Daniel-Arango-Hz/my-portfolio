# Reportes de defectos — muestra ficticia

> **Datos demostrativos:** estos defectos fueron inventados para mostrar el formato de reporte. No son incidentes reales ni vulnerabilidades verificadas.

## BUG-001 — Reintento de pago genera un pedido duplicado

- **Proyecto:** Eficacia (escenario web ficticio)
- **Severidad:** Crítica · **Prioridad:** P1
- **Estado de muestra:** Abierto
- **Precondiciones:** Sesión de prueba activa y carrito con un producto sintético.
- **Pasos para reproducir:**
  1. Iniciar el pago del carrito.
  2. Simular una respuesta demorada del servicio.
  3. Seleccionar reintentar antes de que termine la primera solicitud.
- **Resultado esperado:** Una sola orden y un solo cobro asociados al intento.
- **Resultado actual de muestra:** Se crean dos órdenes para el mismo carrito.
- **Impacto:** Posible doble cobro, inventario inconsistente y necesidad de soporte/reembolso.
- **Evidencia sugerida:** IDs sintéticos de solicitudes y órdenes, con datos personales ocultos.

## BUG-002 — Actualización de inventario acepta cantidades negativas

- **Proyecto:** API (escenario REST ficticio)
- **Severidad:** Alta · **Prioridad:** P1
- **Estado de muestra:** En análisis
- **Precondiciones:** Endpoint de inventario disponible con producto sintético.
- **Pasos para reproducir:**
  1. Enviar una actualización de inventario con `quantity: -1`.
  2. Consultar el registro del producto.
- **Resultado esperado:** La solicitud se rechaza con un error de validación y el registro no cambia.
- **Resultado actual de muestra:** La API responde como exitosa y conserva el valor negativo.
- **Impacto:** Reportes y decisiones de reposición podrían usar valores de inventario incorrectos.
- **Evidencia sugerida:** Solicitud/respuesta de ejemplo sin tokens ni datos reales.

## BUG-003 — Seguimiento se bloquea al denegar permiso de ubicación

- **Proyecto:** Track y PROQC (escenario móvil ficticio)
- **Severidad:** Alta · **Prioridad:** P2
- **Estado de muestra:** Abierto
- **Precondiciones:** Aplicación de ejemplo instalada en un dispositivo de prueba.
- **Pasos para reproducir:**
  1. Denegar el permiso de ubicación al abrir el seguimiento.
  2. Intentar continuar o volver a la pantalla anterior.
- **Resultado esperado:** Se explica el permiso requerido y se ofrece una acción para continuar o reintentar.
- **Resultado actual de muestra:** La vista deja de responder y no permite completar el registro.
- **Impacto:** El usuario no puede registrar una ruta durante esa sesión.
- **Evidencia sugerida:** Versión de app, modelo de dispositivo y grabación de datos sintéticos.
