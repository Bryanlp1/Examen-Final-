# ExamenFinal (Vehículos - sufijo 48)
Proyecto Node.js + Express + MySQL + EJS listo para ejecutar.

## Requisitos
- Node.js (v16+ recomendado)
- MySQL (ej. XAMPP, MySQL local)

## Configuración de la base de datos
- El proyecto asume:
    host: localhost
    user: root
    password: (vacío)
    database: db_vehiculos48

- Antes de ejecutar, crea la base de datos:
    CREATE DATABASE IF NOT EXISTS db_vehiculos48;

- La tabla `vehiculo48` se crea automáticamente al iniciar la app si no existe.

## Instalación y ejecución
1. Instalar dependencias:
    npm install
2. Ejecutar la app:
    npm start
3. Abrir en el navegador:
    http://localhost:3000

## Estructura
- index.js
- model/mysql.js
- model/vehiculo48.js
- controllers/vehiculo48.controller.js
- routes/vehiculo48.router.js
- views/*.ejs

## Notas
- Usuario MySQL por defecto: root (sin contraseña) según lo solicitado.
- Si tu MySQL usa otra configuración, edita `model/mysql.js`.
