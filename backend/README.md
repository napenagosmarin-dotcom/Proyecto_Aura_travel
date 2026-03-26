# 🌿 Aura Travel - Panel de Administración

Sistema de gestión para el proyecto Aura Travel. Módulos a cargo: **Clientes**, **Cabañas** y **Dashboard**.

---

## 🚀 Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd LOS_MASONES

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Importar la base de datos
# Importar el archivo aura_travel.sql en phpMyAdmin

# 5. Iniciar el servidor
npm run dev
```

---

## 📁 Estructura del Proyecto

```
LOS_MASONES/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── index.html
├── src/
│   ├── config/
│   │   └── db.js              # Conexión a la base de datos
│   ├── controllers/
│   │   ├── clientes.controller.js
│   │   └── cabanas.controller.js
│   ├── errors/
│   │   └── error.middleware.js  # Manejo centralizado de errores
│   ├── middlewares/
│   │   └── validation.middleware.js  # Validaciones de formularios
│   ├── models/
│   │   └── models.js            # Modelos Cliente y Cabaña
│   ├── routes/
│   │   ├── clientes.routes.js
│   │   └── cabanas.routes.js
│   ├── services/
│   │   ├── clientes.service.js
│   │   └── cabanas.service.js
│   ├── app.js
│   └── server.js
├── .env                        # Variables de entorno (no subir a Git)
├── .gitignore
└── package.json
```

---

## 🔌 Endpoints de la API

### Clientes
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/clientes` | Listar todos los clientes |
| GET | `/api/clientes/:IDCliente` | Obtener cliente por ID |
| PUT | `/api/clientes/:IDCliente` | Actualizar cliente |
| DELETE | `/api/clientes/:IDCliente` | Eliminar cliente |

### Cabañas
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/cabanas` | Listar todas las cabañas |
| GET | `/api/cabanas/:IDCabana` | Obtener cabaña por ID |
| GET | `/api/cabanas/:IDCabana/habitaciones` | Ver habitaciones de una cabaña |
| POST | `/api/cabanas` | Crear cabaña |
| PUT | `/api/cabanas/:IDCabana` | Actualizar cabaña |
| PUT | `/api/cabanas/:IDCabana/estado` | Cambiar estado |
| DELETE | `/api/cabanas/:IDCabana` | Eliminar cabaña |

---

## 🛠️ Tecnologías

- **Backend:** Node.js + Express 5
- **Base de datos:** MySQL (MariaDB) + mysql2
- **Frontend:** HTML, CSS, JavaScript vanilla
- **Dev tools:** Nodemon

---

## 👥 Equipo

Proyecto desarrollado en equipo. Módulos asignados a este repositorio:
- Gestión de Clientes
- Gestión de Cabañas
- Dashboard