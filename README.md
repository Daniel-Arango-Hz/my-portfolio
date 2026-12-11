# Portafolio de Daniel Arango

Este es el repositorio de mi portafolio personal, desarrollado con [Astro](https://astro.build/), [Tailwind CSS](https://tailwindcss.com/) y tecnologías modernas de frontend y backend.

## 🚀 Descripción

Portafolio profesional de Daniel Arango, Tecnólogo en Análisis y Desarrollo de Software. Incluye información sobre mí, habilidades técnicas y blandas, proyectos destacados y un formulario de contacto funcional.

## 🛠️ Tecnologías principales

- [Astro](https://astro.build/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [React](https://react.dev/) (integración)
- [Docker](https://www.docker.com/)
- [FastAPI](https://fastapi.tiangolo.com/) (en proyectos)
- [MongoDB](https://www.mongodb.com/) (en proyectos)
- [Formspree](https://formspree.io/) (para el formulario de contacto)

## 📁 Estructura del proyecto

```
astro.config.mjs
docker-compose.yml
Dockerfile
package.json
README.md
tailwind.config.mjs
tsconfig.json
vite.config.js
.astro/
public/
src/
  assets/
  components/
  layouts/
  pages/
```

- **src/components/**: Componentes reutilizables (Header, Hero, About, Skills, Projects, Contact, Footer).
- **src/layouts/**: Layouts base para las páginas.
- **src/pages/**: Páginas principales del sitio.

## 🖥️ Scripts disponibles

En el directorio raíz puedes ejecutar:

- `npm run dev` — Inicia el servidor de desarrollo en modo local.
- `npm run build` — Genera el sitio para producción.
- `npm run preview` — Previsualiza el sitio de producción localmente.
- `npm test` — Valida los datos y entregables de QA con el test runner integrado de Node.js.

## 🧪 Muestra de entregables QA

La sección **Resultados QA** incluye métricas por proyecto y descargas de un plan de pruebas, casos CSV, reportes de defectos y una colección Postman. Las cifras, ejecuciones y situaciones son **datos ficticios de demostración**, no resultados reales.

El workflow de GitHub Actions ejecuta `npm test` y `npm run build` en cada pull request y en los cambios a `main`.

## 🐳 Uso con Docker

Puedes levantar el entorno de desarrollo con Docker y Docker Compose:

```sh
docker-compose up --build
```

Esto expone el sitio en el puerto `4321`.

## 🌐 Demo en producción

- [Sitio en Render]()

## 📦 Dependencias principales

Consulta [`package.json`](package.json) para ver todas las dependencias.

## 📝 Proyectos destacados

- **Consulta Clima**: Plataforma meteorológica en tiempo real ([Demo]() | [Código](https://github.com/DRK-V/proyecto_clima.git))
- **Task Manager**: App de gestión de tareas (próximamente)
- **Portfolio Website**: Este mismo sitio, optimizado para SEO y rendimiento

## 📬 Contacto

Puedes contactarme a través del formulario del sitio o por email: **danielarangohernandez02@gmail.com**

---

### Licencia

Este proyecto es de uso personal y educativo.

---
