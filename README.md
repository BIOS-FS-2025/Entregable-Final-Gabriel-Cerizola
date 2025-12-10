# 🎮 GameVault – Video Games News & Guides

Proyecto **Fullstack MERN** de noticias y guías de videojuegos.  
Incluye autenticación con roles (user / admin), catálogo de juegos y sección de guías protegida.

## 🧱 Tecnologías

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT (autenticación)
- Bcrypt (hash de contraseñas)

### Frontend
- React + Vite
- React Router
- Fetch API
- CSS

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

---
Proyecto desarrollado por **Gabriel Cerizola**
