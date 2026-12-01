# 🌸 Papel & Sueños

### Librería y papelería creativa

**Tu rincón de inspiración y creatividad.**

Papel & Sueños es una aplicación web de comercio electrónico desarrollada con React y Firebase, orientada a la comercialización de artículos de librería y papelería creativa.

El proyecto integra una experiencia de navegación intuitiva, un catálogo dinámico de productos, un carrito de compras, autenticación de usuarios y un panel de administración con acceso restringido.

Fue desarrollado como proyecto académico integrador, aplicando los conocimientos adquiridos durante la formación en React JS.

---

## 🎯 Objetivos del proyecto

- Desarrollar una aplicación web funcional mediante componentes reutilizables.
- Implementar navegación dinámica entre diferentes secciones.
- Gestionar estados globales mediante Context API.
- Integrar una base de datos en la nube.
- Implementar autenticación y control de acceso según el tipo de usuario.
- Diseñar una interfaz responsive, intuitiva y accesible.
- Aplicar buenas prácticas de desarrollo, organización y mantenimiento del código.

---

## ✨ Funcionalidades principales

### 🏠 Página de inicio

- Presentación de la tienda.
- Acceso directo al catálogo.
- Visualización de productos con ofertas especiales.
- Navegación hacia las diferentes secciones.

### 📚 Catálogo de productos

- Lectura dinámica de productos desde Cloud Firestore.
- Visualización de imágenes, nombres, precios y disponibilidad.
- Búsqueda de productos en tiempo real.
- Filtrado por categorías.
- Búsqueda independiente de mayúsculas, minúsculas y acentos.
- Paginación de resultados.
- Limpieza de filtros.
- Indicadores de carga y mensajes de error.
- Acceso al detalle individual de cada producto.

### 🛒 Carrito de compras

- Incorporación de productos al carrito.
- Selección de cantidades según el stock disponible.
- Eliminación de productos.
- Vaciado del carrito.
- Cálculo del importe total.
- Contador dinámico de unidades en la barra de navegación.
- Gestión del estado global mediante Cart Context.
- Confirmaciones para acciones relevantes.

### 👤 Autenticación y perfil de usuario

- Registro mediante correo electrónico y contraseña.
- Inicio y cierre de sesión.
- Autenticación mediante Firebase Authentication.
- Visualización del perfil personal.
- Gestión del estado de autenticación mediante Auth Context.
- Protección de rutas privadas.
- Mensajes de error ante credenciales incorrectas.
- Diferenciación entre usuarios comunes y administradores.

### ⚙️ Administración de productos

Panel de acceso exclusivo para el administrador.

Permite realizar operaciones CRUD sobre los productos almacenados en Firestore:

- **Create:** creación de nuevos productos.
- **Read:** consulta de productos existentes.
- **Update:** modificación de productos.
- **Delete:** eliminación de productos.

También incluye:

- Formularios controlados y validados.
- Gestión de precios, categorías y stock.
- Búsqueda y filtrado de productos.
- Gestión de ofertas especiales.
- Indicadores generales del catálogo.
- Confirmación antes de eliminar productos.
- Mensajes de éxito y error.

### 🎟️ Gestión de cupones

Módulo exclusivo para el administrador que permite:

- Crear cupones de descuento.
- Asignar códigos personalizados.
- Establecer porcentajes de descuento.
- Visualizar los cupones disponibles.
- Eliminar cupones mediante confirmación.
- Validar porcentajes superiores a cero y menores o iguales a 100.
- Evitar la creación de códigos duplicados, independientemente del uso de mayúsculas o minúsculas.
- Almacenar los cupones en Cloud Firestore.

### 🌸 Nosotros — Nuestro equipo

Sección institucional destinada a presentar la identidad de Papel & Sueños y los perfiles que conforman el equipo de la tienda.

Los datos se obtienen dinámicamente desde la colección `equipo` de Cloud Firestore.

Cada integrante cuenta con:

- Nombre y apellido.
- Rol.
- Descripción.
- Orden de presentación.

Los perfiles ficticios forman parte de la ambientación comercial del proyecto académico.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| React JS | Desarrollo de la interfaz |
| Vite | Entorno de desarrollo y compilación |
| JavaScript | Lógica de la aplicación |
| React Router DOM | Navegación y protección de rutas |
| Context API | Gestión de estados globales |
| Firebase Authentication | Autenticación de usuarios |
| Cloud Firestore | Base de datos en la nube |
| Bootstrap | Sistema de grillas responsive |
| React Bootstrap | Componentes y distribución de contenidos |
| Styled Components | Estilos mediante componentes |
| React Icons | Iconografía |
| React Helmet Async | Gestión dinámica de títulos y metadatos |
| CSS3 | Diseño visual personalizado |
| ESLint | Análisis y calidad del código |
| Git | Control de versiones |
| GitHub | Repositorio del proyecto |
| Netlify | Plataforma de despliegue |

---

## 📂 Estructura del proyecto

    tienda-react/
    ├── public/
    │   ├── productos/
    │   ├── favicon.svg
    │   └── _redirects
    ├── src/
    │   ├── components/
    │   │   ├── CartWidget.jsx
    │   │   ├── Footer.jsx
    │   │   ├── FormularioProducto.jsx
    │   │   ├── Header.jsx
    │   │   ├── Item.jsx
    │   │   ├── ItemCount.jsx
    │   │   ├── Layout.jsx
    │   │   ├── NavBar.jsx
    │   │   ├── RutaAdmin.jsx
    │   │   ├── RutaProtegida.jsx
    │   │   └── SEO.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   ├── AuthContexto.js
    │   │   ├── CarritoContexto.js
    │   │   ├── CartContext.jsx
    │   │   └── useAuth.js
    │   ├── firebase/
    │   │   ├── admin.js
    │   │   ├── config.js
    │   │   └── productos.js
    │   ├── pages/
    │   │   ├── AdminProductos.jsx
    │   │   ├── Carrito.jsx
    │   │   ├── DetalleProducto.jsx
    │   │   ├── GestionCupones.jsx
    │   │   ├── Home.jsx
    │   │   ├── ItemListContainer.jsx
    │   │   ├── Login.jsx
    │   │   ├── Nosotros.jsx
    │   │   ├── Perfil.jsx
    │   │   └── Registro.jsx
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── vite.config.js

La estructura modular permite separar responsabilidades, reutilizar componentes y facilitar el mantenimiento y la ampliación del proyecto.

---

## 🔥 Base de datos

La aplicación utiliza Cloud Firestore como sistema de almacenamiento de información.

### Colecciones

| Colección | Contenido |
|---|---|
| `productos` | Catálogo, precios, categorías, stock y ofertas |
| `cupones` | Códigos y porcentajes de descuento |
| `equipo` | Información institucional de los integrantes |

La autenticación de usuarios se administra mediante Firebase Authentication.

---

## 🔐 Seguridad y permisos

La aplicación implementa diferentes niveles de acceso.

| Funcionalidad | Visitante | Usuario registrado | Administrador |
|---|---|---|---|
| Consultar productos | Sí | Sí | Sí |
| Consultar ofertas | Sí | Sí | Sí |
| Consultar sección Nosotros | Sí | Sí | Sí |
| Utilizar el carrito | Sí | Sí | Sí |
| Acceder al perfil | No | Sí | Sí |
| Administrar productos | No | No | Sí |
| Administrar cupones | No | No | Sí |

La seguridad se implementa mediante dos mecanismos complementarios:

- Protección de rutas en React.
- Reglas de seguridad en Cloud Firestore.

Las reglas de Firestore permiten la lectura pública de productos y del equipo institucional, mientras que las operaciones de escritura se encuentran restringidas al administrador autorizado.

La colección de cupones posee acceso restringido al administrador.

Las contraseñas son gestionadas por Firebase Authentication y no se almacenan en el código fuente.

La configuración pública del cliente Firebase no reemplaza las reglas de seguridad de la base de datos.

---

## 🎨 Diseño y experiencia de usuario

La identidad visual de Papel & Sueños se basa en una estética cálida, delicada y creativa.

### Características

- Paleta de colores pastel.
- Tonalidades verde salvia, rosa y crema.
- Tarjetas de productos con bordes suaves.
- Iconografía personalizada.
- Favicon con la flor característica de la tienda.
- Diseño adaptable a diferentes tamaños de pantalla.
- Navegación consistente entre secciones.
- Mensajes de confirmación y retroalimentación visual.
- Estados de carga, error y ausencia de resultados.

### Accesibilidad

Se incorporaron prácticas orientadas a mejorar la accesibilidad:

- Etiquetas descriptivas en formularios.
- Textos alternativos en imágenes de productos.
- Uso de elementos semánticos.
- Identificación de campos y botones.
- Comunicación de errores y estados de la aplicación.
- Indicadores visuales de foco.
- Organización jerárquica de contenidos.

### SEO

Se utiliza React Helmet Async para gestionar dinámicamente los títulos y las descripciones de las páginas, mejorando la identificación de las diferentes secciones del sitio.

---

## 🚀 Instalación y ejecución local

### Requisitos previos

- Node.js compatible con la versión de Vite utilizada.
- npm.
- Git.
- Conexión a Internet para acceder a Firebase.

### 1. Clonar el repositorio

    git clone https://github.com/Gri08011970/papel-y-suenos.git

### 2. Ingresar a la carpeta del proyecto

    cd papel-y-suenos

### 3. Seleccionar la rama de entrega final

    git checkout entrega-final

### 4. Instalar las dependencias

    npm install

### 5. Ejecutar el entorno de desarrollo

    npm run dev

Abrir en el navegador:

http://localhost:5173

### Configuración de Firebase

La configuración de conexión se encuentra en:

    src/firebase/config.js

Para utilizar una instancia propia de Firebase es necesario:

1. Crear un proyecto en Firebase Console.
2. Registrar una aplicación web.
3. Habilitar Authentication con correo electrónico y contraseña.
4. Crear una base de datos Cloud Firestore.
5. Configurar las colecciones correspondientes.
6. Reemplazar la configuración del cliente Firebase.
7. Configurar las reglas de seguridad.
8. Actualizar la identificación del administrador autorizado.

---

## 📦 Compilación para producción

Para generar la versión optimizada de producción:

    npm run build

Los archivos generados se almacenan en la carpeta `dist`.

Para comprobar localmente la versión compilada:

    npm run preview

Abrir en el navegador:

http://localhost:4173

### Análisis del código

    npm run lint

---

## 🧪 Pruebas realizadas

Se realizaron pruebas funcionales manuales durante el desarrollo y sobre la versión compilada de la aplicación.

| Prueba | Resultado |
|---|---|
| Navegación entre secciones | Correcto |
| Carga de productos desde Firestore | Correcto |
| Búsqueda y filtrado | Correcto |
| Paginación | Correcto |
| Incorporación de productos al carrito | Correcto |
| Eliminación de productos del carrito | Correcto |
| Registro e inicio de sesión | Correcto |
| Validación de credenciales incorrectas | Correcto |
| Protección de rutas administrativas | Correcto |
| Creación de productos | Correcto |
| Modificación de productos | Correcto |
| Eliminación de productos | Correcto |
| Creación de cupones | Correcto |
| Validación de porcentajes inválidos | Correcto |
| Prevención de cupones duplicados | Correcto |
| Cancelación de eliminación de cupones | Correcto |
| Confirmación de eliminación de cupones | Correcto |
| Lectura del equipo desde Firestore | Correcto |
| Diseño responsive | Correcto |
| Análisis mediante ESLint | Sin errores |
| Compilación de producción | Exitosa |

### Compatibilidad entre navegadores

Se verificó el funcionamiento de la aplicación en:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.

### Observaciones técnicas

La compilación de producción finaliza correctamente. Vite informa una advertencia relacionada con el tamaño de uno de los archivos JavaScript generados.

Esta advertencia no impide el funcionamiento de la aplicación y representa una oportunidad de optimización futura mediante la división del código en módulos de carga diferida.

---

## 🌐 Repositorio y publicación

**Repositorio GitHub:**

https://github.com/Gri08011970/papel-y-suenos

**Rama de entrega final:**

`entrega-final`

**Plataforma de publicación:**

Netlify.

La configuración de redirecciones permite utilizar React Router en el entorno de producción.

---

## 🔮 Posibles mejoras futuras

- Integración de cupones al proceso de compra.
- Incorporación de medios de pago.
- Historial de pedidos por usuario.
- Gestión de envíos.
- Administración de imágenes desde la nube.
- Optimización del tamaño de los archivos JavaScript.
- Incorporación de pruebas automatizadas.

---

## 👩‍💻 Autoría

**Griselda Molina**

Diseño, desarrollo e implementación del proyecto académico Papel & Sueños.

---

## 💗 Reflexión final

Papel & Sueños representa la integración de conocimientos técnicos, creatividad y diseño en una aplicación web funcional.

A lo largo del desarrollo se implementaron herramientas que permitieron transformar una propuesta inicial de comercio electrónico en una aplicación dinámica, conectada a una base de datos en la nube y con funcionalidades diferenciadas según el tipo de usuario.

Cada etapa del proyecto constituyó una oportunidad para aprender, resolver problemas y mejorar la experiencia de quienes utilizan la aplicación.

---

**🌸 Papel & Sueños — Imaginamos, creamos y soñamos.**

© 2026 Papel & Sueños. Proyecto con fines educativos.