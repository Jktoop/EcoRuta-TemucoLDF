# EcoRuta Temuco / Los Del Frente
 
## Integrantes y roles (Sprint 3)
 
| Nombre | Rol ágil |
|---|---|
| Kevin Inalaf | Developer |
| Sakin Contreras | Product Owner |
| Joaquin Carrillo | QA/Tester |
| Sebastian San Martin | Scrum Master |
 
## Descripción breve
 
> Desarrollo de una plataforma web para EcoRuta Temuco, emprendimiento dedicado al turismo sustentable en La Araucanía. El objetivo es centralizar la oferta de rutas y emprendimientos locales en una interfaz accesible, tanto de dispositivos móviles y computadores, facilitando a los usuarios el acceso a la información turística de manera rápida y confiable.
 
## Tecnologías utilizadas
 
- HTML5 / CSS3
- JavaScript
- React 19 + Vite
- React Router 7 (HashRouter)
- API consumida: Open-Meteo (clima)
- json-server (API propia, semana 12)
## Cómo ejecutar el proyecto
 
```bash
# Entrar a la carpeta de la aplicación
cd app
 
# Instalar dependencias
npm install
 
# Ejecutar en modo desarrollo
npm run api
npm run dev
```
 
## Estado del proyecto
 
- Sprint actual: Sprint 3
- Última actualización: (03/12/2026)
## Tablero Kanban
 
Enlace al tablero: https://trello.com/invite/b/6a7dd5eb5157718e082ae58c/ATTIec679906585416939236bb106afd3aa663364091/ecoruta-temuco-ldf

## Estructura de carpetas

```
EcoRuta-TemucoLDF/
  css/          hojas de estilo del sitio estático
  js/           scripts del sitio estático
  img/          imágenes (img/rutas/)
  pages/        catalogo.html, detalle.html, contacto.html
  app/          código fuente de la aplicación React + Vite
  aplicacion/   versión compilada y publicada de la aplicación
  index.html
  README.md
```

**Convención de nombres:** minúsculas, guiones y sin tildes. Excepciones: los componentes de React en `app/src/` usan PascalCase y los archivos de `aplicacion/assets/` los genera Vite.
 
## Enlace de despliegue
 
https://jktoop.github.io/EcoRuta-TemucoLDF/

https://jktoop.github.io/EcoRuta-TemucoLDF/aplicacion/ (versión publicada)
 
## API propia
 
Contrato acordado en la reunión frontend-backend del jueves 12 de noviembre de 2026.
Firmado por Sakin Contreras (PO), Kevin Inalaf (frontend) y Sebastian San Martin (backend).
La foto de la hoja firmada está en la tarjeta «Contrato API» de Trello.
 
Si el contrato cambia, se cambia primero aquí y después en el código.
 
### Recursos
 
| Recurso | La interfaz lo… | Vistas que lo usan | Para qué le sirve al usuario |
|---|---|---|---|
| `rutas` | solo lee | Inicio, Catalogo, DetalleRuta | Elegir una ruta |
| `emprendimientos` | lee y crea | Inicio (lee), PublicarEmprendimiento (crea) | Encontrar negocios locales y, si es PYME, promocionar el suyo |
| `resenas` | lee, crea y borra | DetalleRuta | Leer experiencias de otros |
 
Decisiones del equipo:
 
- Emprendimientos: se leen en Inicio y se publican desde la página `/negocios/nuevo` (PublicarEmprendimiento). No tienen página de detalle ni llevan `rutaId`. Igual que las reseñas, no hay cuentas: cualquier persona puede publicar.
- Precios y transporte son valores referenciales (CLP por persona). Hay que confirmarlos antes de salir.
- Reseñas: cualquier visitante puede borrar una reseña desde DetalleRuta. Es aceptable en este curso porque no hay backend ni sesiones.
### Modelo de datos
 
Un bloque por recurso. El `id` siempre es `number` y lo genera el servidor.
 
**`rutas`**
 
```ts
interface Ruta {
  id: number;
  nombre: string;
  categoria: "trekking" | "aventura" | "cultural" | "gastronomia" | "naturaleza" | "parque";
  imagen: string;          // ruta del archivo, por ejemplo "img/rutas/parqueconguillio.jpg"
  alt: string;             // obligatorio
  descripcion: string;     // máx 200 caracteres
  distanciaKm?: number;    // opcional, mayor que 0
  dificultad?: "baja" | "media" | "alta";  // opcional
  accesible?: boolean;     // opcional
  duracionHoras?: number;  // opcional, duración estimada en horas (1.5 = 1 h 30 min)
  precioClp?: number;      // opcional, 0 significa gratis
  transporte?: Transporte[]; // opcional, cómo llegar
}

interface Transporte {
  medio: "bus" | "colectivo" | "auto" | "bicicleta" | "a pie";
  detalle: string;         // una o dos frases
}
```
 
```json
{ "id": 1, "nombre": "Parque Nacional Conguillío", "categoria": "trekking", "imagen": "img/rutas/parqueconguillio.jpg", "alt": "Paisaje del Parque Nacional Conguillío", "descripcion": "Recorre bosques de araucarias milenarias, lagunas y senderos con vistas al volcán Llaima.", "distanciaKm": 12, "dificultad": "media", "accesible": false, "duracionHoras": 5, "precioClp": 5000, "transporte": [{ "medio": "bus", "detalle": "Bus desde el terminal de Temuco hasta Curacautín o Melipeuco." }, { "medio": "auto", "detalle": "Aprox. 2 horas desde Temuco." }] }
```
 
**`emprendimientos`**
 
```ts
interface Emprendimiento {
  id: number;
  nombre: string;
  tipo: "artesania" | "gastronomia" | "experiencias";
  descripcion: string;     // máx 200 caracteres
  icono?: string;          // opcional, decorativo (aria-hidden="true")
  ubicacion?: string;      // opcional, comuna o dirección
  contacto?: string;       // opcional, teléfono, Instagram o web
}
```
 
```json
{ "id": 1, "nombre": "Artesanía de La Araucanía", "tipo": "artesania", "descripcion": "Descubre piezas y tejidos elaborados por emprendedores de la región.", "icono": "🧺", "ubicacion": "Temuco", "contacto": "@artesania.araucania" }
```
 
**`resenas`**
 
```ts
interface Resena {
  id: number;
  rutaId: number;          // relación con rutas
  autor: string;
  calificacion: number;    // entero de 1 a 5
  comentario: string;      // máx 150 palabras
  fecha?: string;          // opcional, la pone el JavaScript con new Date().toISOString()
}
```
 
```json
{ "id": 1, "rutaId": 1, "autor": "Yonaiker Maikol Jevenez", "calificacion": 5, "comentario": "Ruta muy limpia y bien señalizada.", "fecha": "2026-11-12T12:45:00Z" }
```
 
### Contrato
 
| Método | Endpoint | Envía el frontend | Responde la API | Código | Vista o componente |
|---|---|---|---|---|---|
| `GET` | `/rutas` | nada | arreglo de rutas | 200 | Inicio, Catalogo |
| `GET` | `/rutas/:id` | nada | una ruta | 200 · 404 | DetalleRuta |
| `GET` | `/resenas?rutaId=:id` | nada | reseñas de esa ruta | 200 | DetalleRuta |
| `POST` | `/resenas` | `{ rutaId, autor, calificacion, comentario, fecha }` | la reseña creada, con su `id` | 201 | DetalleRuta |
| `DELETE` | `/resenas/:id` | nada | `{}` (objeto vacío); la reseña queda eliminada | 200 | DetalleRuta |
| `GET` | `/emprendimientos` | nada | arreglo de emprendimientos | 200 | Inicio |
| `POST` | `/emprendimientos` | `{ nombre, tipo, descripcion, icono, ubicacion?, contacto? }` | el emprendimiento creado, con su `id` | 201 | PublicarEmprendimiento |
 
La búsqueda y los filtros del Catálogo se hacen en el frontend con `useState`, sobre la lista completa.
 
### Cómo levantar la API en local
 
La API propia se construye con [json-server](https://github.com/typicode/json-server) **0.17.4** (versión fija: la 1.0 guarda los `id` como texto y rompe las búsquedas por id). Los datos están en `app/db.json`.

Se necesitan **dos terminales abiertas**, las dos dentro de `app`:

| Terminal | Comando | Queda escuchando en |
|---|---|---|
| 1 · API | `npm run api` | http://localhost:3001 |
| 2 · Aplicación | `npm run dev` | http://localhost:5173 |

Pasos:

1. `git checkout main` y `git pull` para tener la última versión.
2. `cd app` y `npm install` (siempre después de un `git pull`; sin esto, `npm run api` responde «json-server: command not found»).
3. Terminal 1: `npm run api`. Debe listar los recursos `rutas`, `emprendimientos` y `resenas`.
4. Terminal 2: `npm run dev`.
5. Comprobar en el navegador: http://localhost:3001/rutas (arreglo de rutas) y http://localhost:5173 (la aplicación).

Cómo probarlo:

1. En el navegador, http://localhost:3001/rutas/2 (200) y http://localhost:3001/rutas/9 (404, objeto vacío).
2. En la aplicación, entrar al detalle de una ruta, publicar una reseña, recargar la página (la reseña sigue ahí) y borrarla. Mirar `db.json` después de cada paso.
3. Detener la API con Ctrl + C y recargar: cada página muestra su mensaje de error en vez de quedar en blanco.
4. `#/rutas/99`: «Ruta no encontrada». La consola muestra un 404 de red; es esperado.

Al terminar de probar, desde la raíz del repositorio: `git restore app/db.json`. json-server reescribe `db.json` con lo que se crea o borra al probar, y esos cambios no se suben.
 
### API pública externa
 
| Dato | Valor |
|---|---|
| Nombre | Open-Meteo, calidad del aire |
| URL base | https://api.open-meteo.com/v1, https://air-quality-api.open-meteo.com/v1 |
| Endpoint que usaremos | `/forecast?latitude=-38.74&longitude=-72.59&current=temperature_2m,wind_speed_10m,weather_code&timezone=America%2FSantiago`, `/air-quality?latitude=-38.74&longitude=-72.59&current=pm2_5,pm10,uv_index` |
| Requiere autenticación | No (es un requisito del curso) |
| Vista en que aparece | Inicio (detalle del clima, calidad del aire en la ruta) |
| Para qué le sirve al usuario | Saber si es buen momento para salir a una ruta |