# Rutas, guards y endpoints consumidos

Fuente: `src/app/app-routing.module.ts` y `src/app/services/`.

## Rutas de Angular

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `` (raíz) | `HomeComponent` | Listado de restaurantes. |
| `menu/:idRestaurant/:idMenu` | `InfoMenuComponent` | Carta del restaurante. `idMenu = 0` carga la carta por defecto. |
| `detail` | `DishComponent` | Detalle de un plato (usa el estado de navegación; sin él redirige a la raíz). |

No existe ruta comodín (`**`): una URL desconocida no muestra una página 404 propia.

## Guards e interceptores

No hay guards (`canActivate`, etc.) ni interceptores HTTP definidos. La sesión se controla dentro de los componentes leyendo `localStorage` mediante `SessionService`.

## Claves de `localStorage` (vía `SessionService`)

| Clave | Contenido |
|-------|-----------|
| `userInformation` | JSON del usuario autenticado. |
| `invitatedUserInformation` | JSON del usuario invitado. |
| `showModal` | Si se muestra el modal de login/registro. |
| `userQualities` | JSON con las cualidades (preferencias) del usuario. |
| `idiomaUser`, `monedaUser`, `idRestaurant`, `modalCartas`, `isUser`, `isEmail`, `storageLikedSectionsv1` | Preferencias y estado de interfaz. |

## Endpoints consumidos

`url_api` y `url_api_v2` provienen de `src/environments/*` (URL de la API configurada).

### API principal (`url_api`)

| Servicio | Método | HTTP | Endpoint |
|----------|--------|------|----------|
| `RestaurantService` | `getRestaurants()` | GET | `Restaurant/0` |
| `RestaurantService` | `getDetailRestaurants(id)` | GET | `DetalleRestaurant/{id}` |
| `RestaurantService` | `getMenu(idRestaurant, idMenu, idioma)` | GET | `CartaMenu/{idRestaurant}/{idioma}/{idMenu}` |
| `RestaurantService` | `getCualidades()` | GET | `/ListaCualidades` (concatenado tal cual, genera `//`) |
| `RestaurantService` | `getUnidades()` | GET | `/ListaUnidades` |
| `UserService` | `editTemporalUser(data)` | POST | `User/Edit` |
| `UserService` | `loginTemporalUser(data)` | POST | `Login/User` |
| `UserService` | `setLikedProducts(data)` | POST | `Products` |
| `UserService` | `getLikedProducts(sndevice, menuId)` | GET | `Products/{sndevice}/{menuId}` |
| `UserService` | `setLikedQualities(data)` | POST | `Qualities` |
| `UserService` | `getLikedQualities(sndevice)` | GET | `Qualities/{sndevice}` |
| `OpenAIService` | `sendChat(text)` | POST | `chat` (cuerpo `{ "Text": ... }`) |

### API v2 (`url_api_v2`)

| Servicio | Método | HTTP | Endpoint |
|----------|--------|------|----------|
| `RestaurantService` | `getMenuV2(idRestaurant, idMenu, idioma)` | GET | `api/v2/cartas/{idRestaurant}/{idioma}/{idMenu}` |
| `UserService` | `setTemporalUser(data)` | POST | `api/v2/usuarios/temporal` |
| `UserService` | `updateVerificationCode(obj)` | POST | `api/v2/usuarios/temporal/verificacion` |
| `UserService` | `recoveryPwd(obj)` | POST | `api/v2/usuarios/temporal/recovery` |

### Servicios externos (llamadas directas desde el navegador)

| Servicio | Método | HTTP | URL |
|----------|--------|------|-----|
| `OpenAIService` | `chatGTPJson`, `sendMessage`, `lookForImages` | POST | `https://api.openai.com/v1/chat/completions` (modelos `gpt-4o` / `gpt-4o-mini`) |

### Otros servicios

| Servicio | Función |
|----------|---------|
| `SessionService` | Envoltorio de `localStorage` (`setData`, `getData`, `clearData`). |
| `GeolocationService` | `getCurrentLocation()` usando `navigator.geolocation`. |
