# Repartos Rápidos SAS — Frontend

Plataforma web para la gestión y rastreo de envíos, migrada a una arquitectura moderna basada en React.

## 🚀 Arquitectura y Tecnologías

El proyecto ha sido desarrollado utilizando las siguientes herramientas:

- **Core**: React 18 + Vite
- **Estilos**: Tailwind CSS
- **Enrutamiento**: React Router v6
- **Mapas interactivos**: Leaflet + React Leaflet
- **Estado Global**: React Context API
- **Almacenamiento**: LocalStorage (Mock Data para simular el backend)

## 📁 Estructura del Proyecto

```text
repartos-rapidoss-main/
├── frontend/               ← Nueva aplicación React (Vite)
│   ├── src/
│   │   ├── components/     ← Componentes UI reutilizables (Sidebar, Topbar, Badges, Mapas)
│   │   ├── context/        ← Estado global de la aplicación (AppContext)
│   │   ├── features/       ← Lógica y vistas divididas por dominio (admin, cliente, rastreo)
│   │   ├── pages/          ← Rutas principales (Login, AdminDashboard, PaginaRastreo)
│   │   └── services/       ← API Mock usando LocalStorage
│   ├── index.html          ← Entry point de Vite
│   ├── package.json        ← Dependencias del proyecto
│   └── tailwind.config.js  ← Configuración del design system
├── index.html              ← (Legacy) App original HTML/JS
└── rastreo.html            ← (Legacy) Rastreo original HTML/JS
```

## ⚙️ Instalación y Uso

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1. Asegúrate de tener Node.js instalado.
2. Abre una terminal y navega a la carpeta del nuevo frontend:
   ```bash
   cd frontend
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre en tu navegador: `http://localhost:5173`

## 🔑 Cuentas de Acceso (Demo)

El sistema cuenta con autenticación simulada y control de accesos basado en roles. Puedes usar estas credenciales para probar los flujos:

- **Perfil Administrador**
  - **Usuario**: `admin`
  - **Contraseña**: `admin`
  - *Acceso a: Panel de control completo, métricas operativas, gestión y actualización de estados de paquetes, registro de nuevos envíos, reportes y monitoreo de la flota de repartidores en tiempo real.*

- **Perfil Cliente**
  - **Usuario**: `cliente`
  - **Contraseña**: `cliente`
  - *Acceso a: Vista restringida ("Mis Pedidos") donde únicamente puede ver su historial de envíos y consultar la ubicación y estado en vivo de cada paquete. No puede crear ni editar pedidos.*

## 🌟 Funcionalidades Principales

- **Página Pública de Rastreo (`/rastreo`)**: Búsqueda mediante número de guía. Soporta tracking en tiempo real. Guías de prueba: `RR-2025-0001`, `RR-2025-0002`, `RR-2025-0003`.
- **Panel Administrativo (`/admin/dashboard`)**: Gestión integral de la paquetería, con reportes estadísticos y mapas en tiempo real que simulan el movimiento de los repartidores.
- **Vista de Cliente (`/admin/mis-pedidos`)**: Espacio dedicado para los usuarios finales.
- **Diseño Responsivo**: Interfaces fluidas y modernas (Glassmorphism, animaciones, loaders) adaptadas a diferentes resoluciones.
