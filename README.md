# 🎮 GameVault – Video Games News & Guides

Proyecto **Fullstack MERN** de noticias y guías de videojuegos.  
Incluye autenticación con roles (user / admin), catálogo de juegos y sección de guías protegida.

## 🧱 Tecnologías

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- Postman
- JWT (autenticación)
- Bcrypt (hash de contraseñas)

URL local: http://localhost:5000

### Frontend
- React + Vite
- React Router
- TailwindCSS
- Fetch API
- CSS

URL local: http://localhost:5173

GameVault/
├─ backend/
│ ├─ controllers/ # Lógica de negocio
│ ├─ models/ # Modelos de datos
│ ├─ routes/ # Endpoints de la API
│ ├─ config/ # Configuración de DB y variables
│ ├─ index.js / app.js # Archivo principal del servidor
│ └─ .env.example # Ejemplo de variables de entorno
├─ frontend/
│ ├─ src/
│ │ ├─ components/ # Componentes reutilizables
│ │ ├─ pages/ # Vistas principales
│ │ └─ App.jsx # Componente raíz
│ └─ vite.config.js # Configuración de Vite
└─ README.md

## 🚀 Funcionalidades

### Usuarios
- Registro y login
- Manejo de sesión
- Roles: **user** y **admin**

### Juegos
- Listado de juegos
- Imagen, descripción y enlace al sitio oficial
- CRUD solo para **admin**

### Guías
- Sección protegida (requiere login)
- Crear / eliminar guías (**solo admin**)
- Los usuarios solo pueden ver las guías
- Enlace externo a la guía

## 🔐 Roles

| Acción | User | Admin |
|------|------|-------|
| Ver juegos | ✅ | ✅ |
| Ver guías | ✅ | ✅ |
| Crear juegos | ❌ | ✅ |
| Crear guías | ❌ | ✅ |
| Borrar guías | ❌ | ✅ |

## ▶️ Cómo ejecutar

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

API Endpoints
Usuarios / Autenticación
Método	Endpoint	Descripción
POST	/api/auth/register	Registrar un nuevo usuario
POST	/api/auth	Login de usuario (genera JWT)
GET	/api/users	Listar todos los usuarios (Administrador)
PUT	/api/users/:id	Actualizar datos de un usuario (Administrador)
DELETE	/api/users/:id	Borrar un usuario (Administrador)

Guías
Método	Endpoint	Descripción
GET	/api/guides	Listar todas las guías
POST	/api/guides	Crear guía (Administrador)
PUT	/api/guides/:id	Editar guía (Administrador)
DELETE	/api/guides/:id	Borrar guía (Administrador)

Juegos
Método	Endpoint	Descripción
GET	/api/games	Listar juegos
POST	/api/games	Crear juego (Administrador)
PUT	/api/games/:id	Editar juego (Administrador)
DELETE	/api/games/:id	Borrar juego (Administrador)


---
Proyecto desarrollado por **Gabriel Cerizola**

email: gabriel28989@gmail.com
wpp: +59895435526

VIDEO EXPLICATIVO: https://youtu.be/gyOaBqtm1lg