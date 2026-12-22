# Seguridad

## Hallazgos del código actual

| Prioridad | Hallazgo | Ubicación | Recomendación |
|-----------|----------|-----------|---------------|
| Crítica | Clave de OpenAI escrita en el código (`Authorization: Bearer sk-proj-...`) en 3 métodos. Al ser una SPA, queda visible en el bundle y en el navegador. | `src/app/services/AI/open-ai.service.ts` | Revocar y regenerar la clave; invocar OpenAI solo desde el backend (ya existe `sendChat` -> `chat`) y eliminar la clave del front. |
| Alta | La contraseña se "protege" con `btoa` (Base64), que es reversible, no cifrado. | `login-register.component.ts` | Usar siempre HTTPS y delegar el hash/validación al backend; no considerar Base64 un mecanismo de seguridad. |
| Media | Datos del usuario (JSON) guardados en `localStorage`, expuestos ante XSS. | `SessionService` | No guardar datos sensibles; preferir tokens de corta duración. |
| Media | Sin guards ni interceptores; no hay token de autenticación en las peticiones. | `app-routing.module.ts` | Validar autorización en el backend. |
| Baja | Scripts externos cargados desde CDN sin SRI (`cdnjs`). | `src/index.html` | Añadir `integrity` o servir localmente. |
| Baja | `environment.ts` de desarrollo apunta a `https://localhost:7088/`. | `src/environments/environment.ts` | Usar certificados de desarrollo válidos. |

## Gestión de credenciales
- Las URLs y la clave listadas en el README corresponden a los valores actuales del código y deben tratarse como confidenciales.
- Usar `src/environments/environment.example.ts` como plantilla y no subir valores reales a repositorios públicos.
- Rotar cualquier clave que haya sido expuesta.

## Buenas prácticas de despliegue
- Servir solo por HTTPS y habilitar cabeceras: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options`, `Content-Security-Policy`.
- Configurar CORS en el backend solo para el dominio del front.
- Ejecutar `npm audit` periódicamente; Angular 15 ya no recibe soporte oficial, se recomienda planificar la actualización.
- No publicar `dist/Archivo.zip` ni otros artefactos dentro del directorio servido.
