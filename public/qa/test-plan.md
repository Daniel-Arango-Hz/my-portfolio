# Plan de pruebas — muestra ficticia

> **Datos demostrativos:** este plan, sus escenarios y sus resultados son ficticios. No describen ejecuciones ni defectos reales de los proyectos del portafolio.

## Objetivo

Mostrar cómo se define y comunica una validación de calidad para flujos web, API y aplicaciones móviles.

## Alcance de ejemplo

- Inicio de sesión, validación de formularios, pedidos y manejo de errores.
- Respuestas REST: códigos HTTP, campos requeridos, tipos de datos y casos negativos.
- Flujos móviles: permisos, navegación y registro de una ruta.
- Regresión de los caminos principales antes de una entrega.

## Estrategia

1. Revisar requisitos y criterios de aceptación.
2. Preparar datos válidos, inválidos y límites.
3. Ejecutar pruebas funcionales manuales y exploratorias.
4. Verificar endpoints con la colección Postman incluida.
5. Registrar cada defecto con pasos reproducibles, resultado esperado/actual, severidad e impacto.
6. Repetir pruebas fallidas tras la corrección y ejecutar regresión relacionada.

## Entorno y datos

- Navegador moderno y emulador o dispositivo Android de prueba.
- Colección de API ejecutable contra JSONPlaceholder (`jsonplaceholder.typicode.com`), servicio público de demostración.
- Usar únicamente datos sintéticos; no enviar información personal ni credenciales reales.

## Criterios de entrada

- Requisitos y criterios de aceptación disponibles.
- Entorno de prueba accesible y versión identificada.
- Datos sintéticos preparados.

## Criterios de salida

- Casos priorizados ejecutados y resultados registrados.
- Ningún defecto crítico o alto abierto sin decisión documentada.
- Defectos con pasos reproducibles y evidencia apropiada.
- Regresión de los flujos afectados completada.

## Riesgos y mitigación

| Riesgo | Mitigación |
| --- | --- |
| Datos de prueba compartidos o inconsistentes | Usar registros sintéticos y restablecerlos entre ejecuciones |
| Cambios de entorno durante la ejecución | Registrar versión, navegador y fecha del resultado |
| Servicio API público no disponible | Marcar la ejecución como bloqueada y no como aprobada |

## Entregables relacionados

- [`test-cases.csv`](./test-cases.csv): casos y resultados de ejemplo.
- [`bug-reports.md`](./bug-reports.md): tres reportes ficticios.
- [`postman-collection.json`](./postman-collection.json): colección importable de API.
