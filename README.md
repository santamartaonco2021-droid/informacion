# 📊 Diagnóstico KAMAVALÍ - Sistema de Gestión del Conocimiento

Una herramienta web interactiva para diagnosticar el estado de la gestión del conocimiento organizacional.

## 🚀 Instalación y Configuración

### Paso 1: Requisitos Previos

Necesitas tener instalado:
- **Node.js** (versión 14 o superior) - [Descargar](https://nodejs.org/)
- **MySQL** (versión 5.7 o superior) - [Descargar](https://www.mysql.com/downloads/)

### Paso 2: Configurar la Base de Datos

1. **Abre MySQL** en tu computadora (MySQL Workbench o línea de comandos)

2. **Crea la base de datos:**
   ```sql
   CREATE DATABASE IF NOT EXISTS kamaval_db;
   ```

3. **Selecciona la base de datos:**
   ```sql
   USE kamaval_db;
   ```

4. **Ejecuta el script para crear la tabla:**
   - Abre el archivo `crear_tabla_diagnosticos.sql`
   - Copia todo el contenido
   - Pégalo en MySQL Workbench o línea de comandos y ejecuta

   **O ejecuta directamente:**
   ```bash
   mysql -u root -p kamaval_db < crear_tabla_diagnosticos.sql
   ```

### Paso 3: Configurar Variables de Entorno

1. **Abre el archivo `.env`** en la carpeta raíz del proyecto

2. **Actualiza con tus credenciales de MySQL:**
   ```
   MYSQLHOST=localhost
   MYSQLUSER=root
   MYSQLPASSWORD=tu_contraseña
   MYSQLDATABASE=kamaval_db
   MYSQLPORT=3306
   ```

   **Nota:** Cambia `tu_contraseña` por la contraseña real de tu usuario MySQL

### Paso 4: Instalar Dependencias

1. **Abre la terminal/PowerShell** en la carpeta del proyecto

2. **Ejecuta:**
   ```bash
   npm install
   ```

   Esto instalará:
   - **express** - Framework web
   - **mysql2** - Conector MySQL
   - **cors** - Permitir peticiones cross-origin
   - **dotenv** - Cargar variables de entorno

### Paso 5: Iniciar el Servidor

1. **En la terminal, ejecuta:**
   ```bash
   npm start
   ```

2. **Verás en la terminal:**
   ```
   ✅ Conectado a MySQL
   🚀 Servidor en puerto 3000
   ```

3. **Abre tu navegador** y ve a:
   ```
   http://localhost:3000
   ```

## 📋 Estructura del Proyecto

```
kamaval-diagnostico/
├── public/
│   └── index.html              # Página web del diagnóstico
├── server.js                    # Servidor Node.js/Express
├── package.json                 # Dependencias del proyecto
├── .env                         # Variables de entorno (NO subir a git)
├── crear_tabla_diagnosticos.sql # Script SQL para crear tabla
└── README.md                    # Este archivo
```

## 🎯 Cómo Usar el Sistema

### Para Usuarios

1. **Completa tus datos:** Nombre, cédula y correo
2. **Responde las 5 preguntas** sobre gestión del conocimiento
3. **Haz clic en "Calcular Diagnóstico"**
4. **Recibe tu resultado:** Nivel 1, 2 o 3 con recomendaciones
5. **Vuelve al inicio** para hacer otro diagnóstico

### Niveles de Resultado

| Puntos | Nivel | Clasificación |
|--------|-------|----------------|
| 0-5    | 🔴 1  | Conocimiento Riesgoso |
| 6-10   | 🟡 2  | Conocimiento en Transición |
| 11-15  | 🟢 3  | Organización que Aprende |

## 🔍 API Endpoints

### Guardar Diagnóstico
```
POST /api/diagnostico
Content-Type: application/json

{
  "nombre": "Juan García",
  "cedula": "12345678",
  "correo": "juan@email.com",
  "q1": 3,
  "q2": 2,
  "q3": 3,
  "q4": 2,
  "q5": 3,
  "total": 13,
  "nivel": "Nivel 3"
}
```

### Obtener Diagnósticos de un Usuario
```
GET /api/diagnosticos/12345678
```

## 🛠️ Solución de Problemas

### Error: "Cannot find module 'express'"
**Solución:** Ejecuta `npm install` en la carpeta del proyecto

### Error: "ER_ACCESS_DENIED_ERROR"
**Solución:** Verifica tus credenciales MySQL en el archivo `.env`

### Error: "ER_NO_DB_ERROR"
**Solución:** La base de datos no existe. Ejecuta el script SQL paso a paso

### Puerto 3000 ya está en uso
**Solución:** Cierra la otra aplicación que usa ese puerto o cambia el puerto en `server.js`

## 📧 Contacto

Para más información sobre KAMAVALÍ:
- Email: hola@kamavali.com
- Website: www.kamavali.com

## 📝 Notas de Desarrollo

- El archivo `.env` contiene datos sensibles - **NO lo subas a GitHub**
- El servidor sirve automáticamente `public/index.html` en la ruta raíz
- Los datos se guardan en MySQL automáticamente al calcular el diagnóstico
- La aplicación es completamente responsiva (funciona en móvil, tablet y desktop)

## 🎨 Personalización

### Cambiar Color Principal
En `public/index.html`, busca la línea:
```css
--primary-color: #3D0BDE;
```

### Cambiar Preguntas
Edita las preguntas directamente en `public/index.html` dentro de cada `<div class="form-section">`

### Modificar Contacto
En `public/index.html`, busca la sección `contact-section` para cambiar email y website

---

**Última actualización:** 2026-05-22  
**Versión:** 1.0.0
