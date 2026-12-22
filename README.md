# client-app (Perfil Cliente)

Aplicación web front-end en **Angular 15** para consultar restaurantes y sus cartas digitales, registrarse como usuario temporal, marcar platos favoritos, definir preferencias (cualidades) y conversar con un asistente de IA.

## Tabla de Contenidos

1. [Tecnologías utilizadas](#tecnologías-utilizadas)
2. [Credenciales utilizadas](#credenciales-utilizadas)
3. [Características](#características)
4. [Requisitos](#requisitos)
5. [Instalación](#instalación)
6. [Scripts para crear la base de datos](#scripts-para-crear-la-base-de-datos)
7. [Configuración](#configuración)
8. [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
9. [Ejemplos de uso](#ejemplos-de-uso)
10. [Estructura de carpetas](#estructura-de-carpetas)
11. [Explicación de módulos](#explicación-de-módulos)
12. [Migración a otras bases de datos](#migración-a-otras-bases-de-datos)
13. [Solución de problemas](#solución-de-problemas)
14. [Notas adicionales](#notas-adicionales)

Documentación complementaria: [CHANGELOG](CHANGELOG.md) · [Contribuir](CONTRIBUIR.md) · [Rutas y endpoints](docs/RUTAS.md) · [Despliegue](docs/DESPLIEGUE.md) · [Seguridad](docs/SEGURIDAD.md)

## Tecnologías utilizadas

| Categoría | Tecnología |
|-----------|-----------|
| Framework | Angular 15.2 (`@angular/*`), TypeScript 4.9, RxJS 7.5, Zone.js |
| UI | Bootstrap 5.2, `@ng-bootstrap/ng-bootstrap` 14, Angular Material 15 (slider), Font Awesome, jQuery 3.6 |
| Componentes | `ngx-owl-carousel-o`, `ngx-slick-carousel`, `ngx-drag-scroll`, `@angular-slider/ngx-slider`, `ng-otp-input`, `ngx-loading`, `ngx-toastr`, `sweetalert2` |
| Utilidades | `ngx-device-detector`, `axios`, `uuid`, `getmac` (declaradas en `package.json`) |
| Pruebas | Jasmine 4.3 + Karma 6.4 |
| Servicios externos | API de OpenAI (chat e imagen), CDN de Font Awesome y Google Fonts |

## Credenciales utilizadas

Valores reales encontrados en el código (ver advertencia en [Notas adicionales](#notas-adicionales)):

| Recurso | Valor | Archivo de origen |
|---------|-------|-------------------|
| URL de la API principal (producción) | `https://api-v1.bravum.cl/api/` | `src/environments/environment.prod.ts` |
| URL de la API v2 (producción) | `https://api-v2.bravum.cl/` | `src/environments/environment.prod.ts` |
| URL de la API principal (desarrollo) | `https://restaurantservice.bravum.cl/api/` | `src/environments/environment.ts` |
| URL de la API v2 (desarrollo) | `https://localhost:7088/` | `src/environments/environment.ts` |
| URLs alternativas comentadas (desarrollo) | `http://127.0.0.1:8080/api/`, `http://localhost:59804/api/`, `https://servicesv2.bravum.cl/` | `src/environments/environment.ts` |
| API Key de OpenAI (cabecera `Authorization: Bearer`) | `<OPENAI_API_KEY>` (ahora se lee de `environment.openai_api_key`) | `src/app/services/AI/open-ai.service.ts` |
| Endpoint de OpenAI | `https://api.openai.com/v1/chat/completions` (modelos `gpt-4o` y `gpt-4o-mini`) | `src/app/services/AI/open-ai.service.ts` |

No se encontraron claves de mapas, pasarelas de pago ni otros tokens. La aplicación no usa usuario/contraseña de base de datos (no tiene BD propia).

## Características

- Listado de restaurantes con acceso directo a su carta.
- Carta por secciones y platos, con soporte de idioma y selección de otras cartas del restaurante.
- Detalle de plato.
- Registro de usuario temporal con verificación por código OTP, inicio de sesión y recuperación de contraseña.
- Modo usuario invitado.
- Favoritos de platos y preferencias ("cualidades" con unidades de medida) por usuario.
- Filtros de la carta y marcadores de favoritos por sección.
- Chat con asistente de IA y reconocimiento de producto a partir de una imagen.
- Interfaz responsiva (Bootstrap, carruseles, deslizadores).

## Requisitos

- Node.js 16.14+ o 18.x (compatible con Angular 15).
- npm 8 o superior.
- Angular CLI 15 (`npm i -g @angular/cli@15`) o usar `npx ng`.
- Acceso de red a la API configurada y a `api.openai.com` para el chat de IA.
- Navegador moderno (Chrome, Edge, Firefox, Safari).

## Instalación

```bash
npm install
```

Se incluye `package-lock.json`; en entornos automatizados usar `npm ci`.

## Scripts para crear la base de datos

Este proyecto **no tiene base de datos propia**: es un front-end estático que consume una API. La base de datos existe únicamente como dependencia remota, gestionada por el backend, y no se accede a ella desde aquí; por eso no hay scripts SQL en este repositorio.

Entidades/modelos de datos que maneja el front (`src/app/models/dto/`), como reflejo de los contratos de la API:

| Modelo (archivo) | Campos principales |
|------------------|--------------------|
| `Restaurant` (`restaurant.ts`) | IDTipoComercio, IdComercio, IdPais, TipoVAT, NumeroVAT, NombreComercio, MarcaComercial, Logo, AtiendePublico, GiroComercial, Lema, EstadoEnPlataforma, MensajeEnCatalogo, AvisoEnCatalogos, Venta, Direcion, Detalles, Correo, TelefonoFijo, TelefonoMovil, PaginaWeb |
| `CartaMenu` (`carta-menu.ts`) | idCarta, nombre, descripcion, imagen, fechaInicio, fechaFin, horaInicio, horaFin, check, secciones |
| `Seccion` / `ListaSecciones` (`carta-menu.ts`) | Pos, Edit, IdSeccion, NombreSeccion, ColorSeccion, Platos, Menu, IconOn, TipoItem, TipoSeccion; numSecc |
| `Plato` (`carta-menu.ts`) | IdPlato, IDComercio, Nombre, Foto, Descripcion, NombredeFantasiaInterno, Orden, Checked, Precio, Liked, LanguageTransalate, Disponible |
| `TempUser` (`temp-user.ts`) | id, name, email, password, phoneNumber, moneyType, lenguajeType, invitatedUser, status, verificated, code |
| `LikedProducts` (`liked-products.ts`) | sndevice, menuId, productId, status |
| `LikedQualities` (`liked-qualities.ts`) | email, qualityId, unityMesureId, max, min, text, logic, status |
| `ListLikedQualities` (`list-liked-qualities.ts`) | TipoUnidad, Unidad, max, min, text, logic |
| `Cart` / `ProductsCart` (`cart.ts`) | id_cart, id_user, products[id_product, name_product, price_product, amount_product], total (definidos, sin uso en las vistas) |
| `Menu` / `OptionsMenu` (`menu.ts`) | name, type, path, options (menú de navegación) |
| `Icons` (`icons.ts`) | id, name, icon, activated |
| `OpenAIImage`, `OpenApiResponse` | Product; response, dishes |

## Configuración

La configuración vive en `src/environments/`:

| Archivo | Uso |
|---------|-----|
| `environment.ts` | Desarrollo (`ng serve`). |
| `environment.prod.ts` | Producción (reemplazo automático con `--configuration production`). |
| `environment.example.ts` | Plantilla con placeholders. |

Variables:

| Variable | Descripción |
|----------|-------------|
| `production` | Indicador de modo producción. |
| `url_api` | URL base de la API principal (debe terminar en `/`). |
| `url_api_v2` | URL base de la API v2 (debe terminar en `/`). |

Para un entorno nuevo, copiar `environment.example.ts` y reemplazar los placeholders por la URL de la API configurada.

## Cómo ejecutar el proyecto

| Acción | Comando |
|--------|---------|
| Servidor de desarrollo (http://localhost:4200) | `npm start` o `ng serve` |
| Compilación de producción | `npm run build -- --configuration production` (salida en `dist/client-app`) |
| Compilación continua (desarrollo) | `npm run watch` |
| Pruebas unitarias | `npm test` o `ng test` |

Más detalles en [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md).

## Ejemplos de uso

### Flujos de usuario
1. **Explorar restaurantes:** al abrir `/` se listan los restaurantes; al elegir uno se navega a `/menu/{idRestaurant}/0`.
2. **Ver la carta:** se cargan el detalle del restaurante, cualidades, unidades y la carta; se pueden cambiar de carta, filtrar y abrir el detalle de un plato (`/detail`).
3. **Registrarse:** formulario (nombre, correo, contraseña, teléfono) -> se envía un código -> se ingresa el OTP -> se valida.
4. **Iniciar sesión / recuperar contraseña:** desde el mismo modal; el usuario se guarda en `localStorage` (`userInformation`).
5. **Favoritos y preferencias:** marcar platos con "me gusta" y definir cualidades.
6. **Chat IA:** botón de chat para preguntar sobre la carta o enviar una imagen para identificar el producto.

### Llamadas a la API (ejemplos)

```text
GET  {url_api}Restaurant/0
GET  {url_api}DetalleRestaurant/{idRestaurant}
GET  {url_api_v2}api/v2/cartas/{idRestaurant}/{idioma}/{idMenu}
POST {url_api_v2}api/v2/usuarios/temporal
     { "Nombre": "...", "Correo": "<base64>", "Contrasena": "<base64>",
       "Telefono": "...", "TipoIdioma": "0", "TipoMoneda": "0" }
POST {url_api}Login/User
POST {url_api}Products        { "sndevice": "<correo>", "menuId": 1, "productId": 10, "status": true }
```

Listado completo en [docs/RUTAS.md](docs/RUTAS.md).

## Estructura de carpetas

```text
.
├── angular.json
├── karma.conf.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── README.md
├── CHANGELOG.md
├── CONTRIBUIR.md
├── docs/
│   ├── DESPLIEGUE.md
│   ├── RUTAS.md
│   └── SEGURIDAD.md
├── dist/                          # Salida de compilación (no versionar)
└── src/
    ├── index.html
    ├── main.ts
    ├── polyfills.ts
    ├── test.ts
    ├── styles.css
    ├── favicon.ico
    ├── environments/
    │   ├── environment.ts
    │   ├── environment.prod.ts
    │   └── environment.example.ts
    ├── assets/
    │   ├── css/                   # Hojas de estilo de plantilla (bootstrap, style, menu, responsive...)
    │   ├── js/                    # Scripts de plantilla (jQuery plugins, sliders, etc.) y js/editor, js/maps
    │   ├── fonts/                 # Glyphicons
    │   └── img/                   # Imágenes; Iconos/, pins/, slides/, slider_single_restaurant/
    └── app/
        ├── app.module.ts
        ├── app-routing.module.ts
        ├── app.component.(ts|html|css|spec.ts)
        ├── replace-no.pipe.ts
        ├── models/dto/
        │   ├── carta-menu.ts, cart.ts, icons.ts, liked-products.ts,
        │   ├── liked-qualities.ts, list-liked-qualities.ts, menu.ts,
        │   ├── open-aiimage.ts, open-api-response.ts, restaurant.ts, temp-user.ts
        ├── services/
        │   ├── restaurant.service.ts
        │   ├── user.service.ts
        │   ├── session.service.ts
        │   ├── geolocation.service.ts
        │   └── AI/open-ai.service.ts
        └── views/
            ├── home/              # Listado de restaurantes
            ├── info-menu/         # Carta del restaurante
            ├── dish/              # Detalle de plato
            └── shared/
                ├── menu/          # Barra de navegación
                ├── login-register/# Modal de acceso/registro/OTP
                └── chat/          # Chat con IA
```
Cada carpeta de componente contiene su `.ts`, `.html`, `.css` y (salvo `login-register`) su `.spec.ts`.

## Explicación de módulos

| Módulo | Función |
|--------|---------|
| `AppModule` | Módulo raíz: declara componentes e importa Bootstrap/NgBootstrap, Material, carruseles, toastr, OTP y `HttpClientModule`. |
| `AppRoutingModule` | Define las rutas `''`, `menu/:idRestaurant/:idMenu` y `detail`. |
| `HomeComponent` | Lista restaurantes y navega a su carta. |
| `InfoMenuComponent` | Vista principal: carta, filtros, favoritos, cualidades, perfil y chat/imagen con IA. |
| `DishComponent` | Detalle de un plato y su "me gusta". |
| `MenuComponent` | Barra de navegación (recibe `menu` por `@Input`). |
| `LoginRegisterComponent` | Registro, OTP, login y recuperación de contraseña. |
| `ChatComponent` | Ventana flotante de chat con el asistente. |
| `ReplaceNoPipe` | Pipe `replaceNo`: sustituye los valores "No"/"Si" por "-". |
| `RestaurantService` | Restaurantes, cartas (v1 y v2), cualidades y unidades. |
| `UserService` | Usuario temporal, login, favoritos y cualidades. |
| `SessionService` | Acceso a `localStorage`. |
| `GeolocationService` | Obtiene la ubicación del navegador. |
| `OpenAIService` | Chat IA (backend y OpenAI directo) y reconocimiento de imágenes. |

## Migración a otras bases de datos

El front no accede a la base de datos, por lo que un cambio de motor en el backend (SQL Server, MySQL, PostgreSQL, Oracle, etc.) **no requiere cambios en este proyecto**, siempre que la API mantenga los mismos endpoints y contratos JSON (nombres y tipos de campos de `src/app/models/dto/`). Solo habría que actualizar `url_api`/`url_api_v2` si cambian los hosts, y revisar formatos de fecha/hora (`fechaInicio`, `horaInicio`) y de números (`Precio`) si el nuevo motor los serializa distinto.

## Solución de problemas

| Problema | Causa probable / solución |
|----------|---------------------------|
| `ng: command not found` | Instalar Angular CLI o usar `npx ng serve`. |
| Errores en `npm install` por dependencias | Usar Node 16/18; probar `npm install --legacy-peer-deps`. |
| Error de CORS en el navegador | El backend debe permitir el origen del front (`http://localhost:4200` en desarrollo). |
| `ERR_CONNECTION_REFUSED` a `localhost:7088` | `environment.ts` apunta a una API v2 local; levantarla o cambiar `url_api_v2`. |
| Error de certificado en `https://localhost:7088` | Confiar en el certificado de desarrollo del backend. |
| Falla la compilación por `bootstrap-icons` | `angular.json` referencia `node_modules/bootstrap-icons/`, que no está en `package.json`; ejecutar `npm i bootstrap-icons` o quitar esa entrada. |
| Chat IA no responde | Verificar la clave de OpenAI (puede estar revocada) y conectividad. |
| 404 al recargar `/menu/...` en producción | Configurar fallback a `index.html` ([docs/DESPLIEGUE.md](docs/DESPLIEGUE.md)). |
| Pantalla en blanco tras visitar `/detail` directo | `DishComponent` depende del estado de navegación; sin él redirige a `/`. |

## Notas adicionales

- **Advertencia de seguridad:** los valores de la sección de credenciales (en especial la clave de OpenAI embebida en el front) son sensibles. No deben versionarse en repositorios públicos; deberían rotarse y trasladarse al backend. Ver [docs/SEGURIDAD.md](docs/SEGURIDAD.md).
- No hay `.gitignore` en el proyecto; se recomienda crear uno que excluya `node_modules/`, `dist/`, `.angular/` y `.DS_Store`. **`dist/` no debería versionarse** (actualmente contiene incluso un `Archivo.zip`).
- No hay guards ni interceptores HTTP; la sesión es solo `localStorage`.
- `RestaurantService.getCualidades()/getUnidades()` anteponen `/` al recurso, lo que genera una doble barra (`api//ListaCualidades`) con la URL base actual.
- `ReplaceNoPipe` devuelve `-` tanto para "No" como para "Si" (comportamiento actual).
- Dependencias declaradas pero sin uso aparente en `src/app`: `getmac`, `axios`, `uuid`, `ng5-slider`, `ng2-slider-component`, `sweetalert2`.
- `InfoMenuComponent` es muy extenso (~2000 líneas); conviene dividirlo en componentes menores.
- Angular 15 está fuera de soporte oficial; planificar actualización.
