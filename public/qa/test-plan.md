# PLAN DE PRUEBAS (TEST PLAN)

**Proyecto:** Plataforma web de comercio electrónico  
**Código:** QA-TP-001  
**Versión:** 1.0  
**Estado:** Aprobado para fines demostrativos  
**Elaborado por:** QA Tester  
**Fecha:** Diciembre de 2026  
**Tipo de proyecto:** Proyecto ficticio para portafolio profesional

---

## 1. Introducción

El presente documento establece la estrategia, alcance, recursos, actividades y criterios necesarios para realizar las pruebas de calidad de una plataforma web de comercio electrónico.

El objetivo es verificar que las funcionalidades principales del sistema operen correctamente, cumplan con los requisitos definidos y proporcionen una experiencia adecuada al usuario.

Este plan servirá como guía para organizar, ejecutar y documentar las actividades de testing durante el ciclo de pruebas.

## 2. Objetivos de las pruebas

- Validar el correcto funcionamiento de las funcionalidades principales.
- Identificar y documentar defectos antes de la liberación del producto.
- Verificar que los flujos de usuario cumplan con los resultados esperados.
- Comprobar la integridad de los datos durante las operaciones.
- Evaluar la estabilidad y usabilidad de la plataforma.
- Reducir los riesgos asociados a errores funcionales.

## 3. Alcance de las pruebas

### 3.1 Funcionalidades incluidas

| Módulo | Validaciones |
| --- | --- |
| Registro | Creación de cuentas y validación de campos |
| Inicio de sesión | Autenticación y credenciales |
| Recuperación de contraseña | Solicitud y validación del proceso |
| Catálogo | Visualización y búsqueda de productos |
| Carrito | Agregar, eliminar y actualizar productos |
| Checkout | Registro de información de envío |
| Pagos | Validación del flujo de pago simulado |
| Historial de pedidos | Consulta de compras realizadas |

### 3.2 Fuera del alcance

- Integración con entidades bancarias reales.
- Pruebas de penetración y auditorías de seguridad especializadas.
- Validación de infraestructura de producción.
- Integraciones externas no disponibles en el entorno de pruebas.

## 4. Estrategia de pruebas

Se aplicará una estrategia de pruebas basada en riesgos y priorización de funcionalidades críticas.

Las pruebas se ejecutarán principalmente de forma manual, documentando los resultados obtenidos y comparándolos con los resultados esperados.

### Tipos de pruebas

- **Pruebas funcionales:** verificar que cada funcionalidad cumpla con los requisitos establecidos.
- **Pruebas de integración:** comprobar la comunicación entre módulos, como carrito, checkout y pedidos.
- **Pruebas de regresión:** validar que los cambios realizados no afecten funcionalidades existentes.
- **Pruebas de interfaz (UI):** verificar elementos visuales, navegación, formularios y mensajes.
- **Pruebas de validación de datos:** comprobar campos obligatorios, formatos, restricciones y mensajes de error.
- **Pruebas de compatibilidad:** verificar el comportamiento en diferentes navegadores y resoluciones.

## 5. Ambiente de pruebas

| Elemento | Configuración |
| --- | --- |
| Aplicación | Plataforma web de comercio electrónico |
| Ambiente | QA / Testing |
| Navegadores | Google Chrome y Mozilla Firefox |
| Sistema operativo | Windows 11 |
| Dispositivos | Escritorio y móvil |
| Tipo de datos | Datos ficticios |
| Herramienta de gestión | Jira (referencia demostrativa) |
| Documentación | Excel / Google Sheets |

Las herramientas y configuraciones indicadas son referencias propuestas para el proyecto demostrativo.

## 6. Datos de prueba

Se utilizarán datos ficticios para validar los diferentes escenarios:

- Usuarios registrados y no registrados.
- Correos electrónicos válidos e inválidos.
- Contraseñas que cumplan y no cumplan las reglas.
- Productos disponibles y sin inventario.
- Cantidades válidas y valores fuera de rango.
- Direcciones de envío completas e incompletas.
- Datos de pago simulados.

No se utilizarán datos personales ni información bancaria real.

## 7. Criterios de entrada

- Requisitos funcionales disponibles.
- Ambiente de pruebas habilitado.
- Funcionalidades desplegadas en el entorno QA.
- Casos de prueba diseñados y revisados.
- Datos de prueba preparados.
- Accesos necesarios disponibles.

## 8. Criterios de salida

- Todos los casos de prueba planificados hayan sido ejecutados o tengan una justificación documentada.
- Los escenarios críticos hayan sido validados satisfactoriamente.
- No existan defectos críticos o bloqueantes pendientes de resolución.
- Los defectos encontrados estén documentados y clasificados.
- Las pruebas de regresión hayan sido ejecutadas.
- Se haya elaborado el informe final de resultados.

## 9. Gestión de defectos

Los defectos identificados se registrarán con:

- Identificador del defecto.
- Título y descripción.
- Módulo afectado.
- Pasos para reproducir.
- Resultado esperado.
- Resultado actual.
- Evidencia (captura o video).
- Severidad.
- Estado.

### Clasificación de severidad

| Severidad | Descripción |
| --- | --- |
| Crítica | Impide una operación esencial o compromete gravemente el sistema |
| Alta | Afecta una funcionalidad importante sin alternativa viable |
| Media | Afecta parcialmente una funcionalidad |
| Baja | Error menor de interfaz o comportamiento con impacto limitado |

## 10. Cronograma de pruebas

| Actividad | Duración estimada |
| --- | --- |
| Análisis de requisitos | 1 día |
| Diseño de casos de prueba | 2 días |
| Preparación del ambiente | 1 día |
| Ejecución de pruebas | 3 días |
| Registro y seguimiento de defectos | 2 días |
| Pruebas de regresión | 1 día |
| Informe final | 1 día |

**Duración estimada:** 11 días hábiles.

## 11. Riesgos y mitigación

| Riesgo | Estrategia de mitigación |
| --- | --- |
| Ambiente no disponible | Coordinar disponibilidad y accesos |
| Requisitos incompletos | Solicitar aclaraciones antes de ejecutar |
| Defectos críticos | Priorizar su análisis y seguimiento |
| Datos de prueba insuficientes | Preparar diferentes escenarios |
| Cambios de última hora | Ejecutar pruebas de regresión |

## 12. Entregables de QA

1. Plan de pruebas (Test Plan).
2. Matriz de casos de prueba (Test Cases).
3. Reportes de defectos (Bug Reports).
4. Evidencias de ejecución.
5. Informe de resultados de pruebas (Test Summary Report).

## 13. Criterios de aprobación

La recomendación de aprobación para la liberación del producto estará condicionada al cumplimiento de los criterios de salida, la resolución de defectos críticos y la validación de los flujos funcionales prioritarios.

La decisión final de liberación corresponderá a los responsables del proyecto.

## 14. Conclusión

El presente plan proporciona una estructura organizada para ejecutar las pruebas de calidad de la plataforma web de comercio electrónico.

Su aplicación permitirá identificar defectos oportunamente, validar los principales procesos del sistema y generar evidencia documentada sobre la calidad del producto.
