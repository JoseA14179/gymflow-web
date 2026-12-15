# 🏋️ GymFlow Web — Panel para entrenadores personales

Panel web para entrenadores personales: dashboard, gestión de clientes,
entrevistas, revisiones y finanzas. Proyecto personal en desarrollo,
pensado para centralizar la gestión de clientes, sesiones y revisiones
en una sola pantalla.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

## Qué hace hoy

- **Dashboard** (`index.html`): tarjetas de clientes, sesiones,
  revisiones y entrevistas, y agenda del día y de mañana.
- **Clientes** (`html/clientes.html`): lista de clientes renderizada
  desde `localStorage`, con buscador por nombre o email y contadores
  de activos e inactivos.
- **Entrevistas, Revisiones, Finanzas y Copias de seguridad**:
  maquetas navegables con datos de ejemplo (ver "En progreso").
- **Diseño**: modo oscuro, Sass modular (patrón 7-1 simplificado)
  e iconos Lucide.

## Stack real

- HTML + Sass modular (`scss/`, compilado a `main.css`)
- TypeScript (`ts/`, compilado a `js/`) con `strict: true`
- Persistencia local en `localStorage` (clave `gymflow_clients`),
  sin backend ni base de datos

## En progreso / no funciona todavía

- Finanzas: solo maqueta con datos de ejemplo; no hay lógica
  de ingresos, gastos ni facturas.
- Entrevistas y revisiones: datos de ejemplo fijos, sin CRUD.
- Configuración y Cerrar sesión: páginas pendientes de contenido.
- Los datos de ejemplo se guardan solo en el navegador
  (`localStorage`); no hay cuentas ni sincronización.

## Cómo correrlo

```bash
git clone https://github.com/JoseA14179/gymflow-web.git
cd gymflow-web
```

No hay `package.json` ni dependencias de Node: es un proyecto
estático. Para verlo, abre `index.html` en el navegador o usa
Live Server en VS Code.

Para recompilar después de tocar el código:

```bash
sass --watch scss/main.scss main.css
tsc -w
```

Necesitas tener instalados `sass` y `typescript` en tu equipo
(`npm install -g sass typescript`).

## Estructura

```text
gymflow-web/
├── index.html                 # Dashboard
├── html/                      # Clientes, Entrevistas, Revisiones, Finanzas...
├── scss/                      # Sass modular (base, layout, components)
├── ts/                        # TypeScript (types, services, clientes)
│   ├── types/client.types.ts
│   ├── services/storage.services.ts
│   └── clientes.ts
├── js/                        # JavaScript compilado por tsc (no editar a mano)
├── main.css                   # CSS compilado desde scss/
└── tsconfig.json
```

## Estado

Proyecto personal en desarrollo activo (jul – nov 2026).
La parte visual está completa; la lógica de clientes funciona
con `localStorage` y el resto de secciones está en maqueta.
