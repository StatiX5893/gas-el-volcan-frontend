#  Gas El Volcán - Frontend

##  Descripción del proyecto

Gas El Volcán es una aplicación web orientada a la
gestión, comercialización y distribución de gas
licuado de petróleo (GLP).

El frontend proporciona una interfaz gráfica que
permite a los usuarios interactuar con el sistema
de manera sencilla, intuitiva y organizada.

El proyecto fue desarrollado en el contexto de la
asignatura Desarrollo Fullstack II de Duoc UC.

## Objetivos del proyecto

- Digitalizar los procesos de comercialización de gas.
- Facilitar la navegación de los usuarios.
- Visualizar el catálogo de productos.
- Facilitar la gestión de pedidos.
- Proporcionar interfaces para clientes, administradores
  y repartidores.
- Integrar el frontend con los servicios del backend.
- Implementar una interfaz adaptable a diferentes dispositivos.

##  Tecnologías utilizadas

| Tecnología | Versión | Descripción |
|---|---|---|
| React | 19.2.8 | Biblioteca de interfaces |
| JavaScript | ES6+ | Lenguaje de programación |
| HTML5 | 5 | Estructura web |
| CSS3 | 3 | Diseño y estilos |
| Vite | 8.3.0 | Entorno de desarrollo |
| Bootstrap | 5.3.8 | Diseño responsivo |
| React Bootstrap | 2.10.10 | Componentes visuales |
| React Router DOM | 7.18.4 | Navegación entre páginas |
| Jasmine | 7.0.2 | Pruebas unitarias |
| Karma | 6.4.4 | Ejecución de pruebas |
| ESLint | 10.10.0 | Calidad del código |
| Babel | 8.0.7 | Transformación de código |
| Git y GitHub | - | Control de versiones |

##  Arquitectura del sistema

La solución Fullstack contempla una arquitectura
cliente-servidor, separando la interfaz gráfica,
la lógica de negocio y la persistencia de datos.

```text
Usuario
   |
   v
Frontend - React + Vite
   |
   | API REST / HTTP / JSON
   v
Backend - Spring Boot
   |
   v
Base de datos MySQL
```

##  Módulos del sistema

### Cliente

- Visualización del catálogo de productos.
- Navegación por la aplicación.
- Gestión de solicitudes y pedidos.
- Información de direcciones y zonas de despacho.

### Administrador

- Interfaz de administración.
- Gestión de información comercial.
- Administración de productos y pedidos.

### Repartidor

- Interfaz de gestión de repartos.
- Visualización de información de despacho.
- Seguimiento de las entregas.

## Estructura del proyecto

```text
gas-el-volcan-frontend/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   └── utils/
├── .babelrc
├── .gitignore
├── eslint.config.js
├── index.html
├── karma.conf.cjs
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

### Descripción de las carpetas

| Carpeta | Descripción |
|---|---|
| public | Recursos estáticos e imágenes |
| components | Componentes reutilizables |
| pages | Páginas e interfaces del sistema |
| utils | Validaciones y funciones auxiliares |

## Requisitos de instalación

Para ejecutar el proyecto se recomienda disponer de:

- Node.js 22.13 o superior compatible.
- NPM.
- Git.
- Visual Studio Code.
- Google Chrome o Microsoft Edge.
- Backend de Gas El Volcán para la integración REST.

##  Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/StatiX5893/gas-el-volcan-frontend.git
```

### 2. Ingresar a la carpeta del proyecto

```bash
cd gas-el-volcan-frontend
```

### 3. Instalar las dependencias

```bash
npm ci
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

http://localhost:5173

##  Integración con el Backend

La arquitectura Fullstack contempla la comunicación
con el backend desarrollado en Spring Boot mediante
servicios REST y transferencia de datos en formato JSON.

URL del frontend:

http://localhost:5173

URL del backend:

http://localhost:8080

Repositorio del backend:

https://github.com/StatiX5893/gas-el-volcan-backend

### Métodos HTTP

| Método | Función |
|---|---|
| GET | Consultar información |
| POST | Registrar información |
| PUT | Actualizar información |
| DELETE | Eliminar información |

##  Diseño de interfaz

El frontend utiliza React, Bootstrap y CSS para
proporcionar una experiencia de usuario organizada.

Características del diseño:

- Componentes reutilizables.
- Navegación entre páginas.
- Diseño responsivo.
- Formularios y validaciones.
- Interfaces diferenciadas según el tipo de usuario.
- Organización visual de productos e información.

##  Pruebas unitarias

El proyecto incorpora Jasmine y Karma para la
ejecución de pruebas unitarias.

Las pruebas permiten comprobar el comportamiento
de los componentes y las funciones del sistema.

### Ejecutar las pruebas

```bash
npm test
```

En caso de utilizar Microsoft Edge en Windows:

```powershell
$env:CHROME_BIN = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

npm test
```

##  Calidad del código

El proyecto utiliza ESLint para identificar posibles
errores y problemas de calidad en el código JavaScript.

```bash
npm run lint
```

##  Compilación para producción

Para generar una versión optimizada del frontend:

```bash
npm run build
```

Los archivos compilados se generan normalmente
en la carpeta:

```text
dist/
```

Para visualizar la versión compilada:

```bash
npm run preview
```

##  Comandos disponibles

| Comando | Descripción |
|---|---|
| npm ci | Instalar dependencias |
| npm run dev | Iniciar el servidor de desarrollo |
| npm run build | Compilar para producción |
| npm run preview | Visualizar la compilación |
| npm run lint | Revisar la calidad del código |
| npm test | Ejecutar pruebas unitarias |

##  Repositorios del proyecto

### Frontend

https://github.com/StatiX5893/gas-el-volcan-frontend

### Backend

https://github.com/StatiX5893/gas-el-volcan-backend

##  Información académica

- Institución: Duoc UC.
- Sede: Alameda.
- Carrera: Ingeniería en Informática.
- Asignatura: Desarrollo Fullstack II.
- Evaluación: Evaluación Parcial 3.
- Proyecto: Gas El Volcán.
- Año: 2026.

##  Desarrollador

- GitHub: [StatiX5893](https://github.com/StatiX5893)

##  Estado del proyecto

Proyecto de desarrollo académico.

---

**Gas El Volcán © 2026 | Duoc UC**
