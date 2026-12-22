# Despliegue

## 1. Preparar la configuración
Editar `src/environments/environment.prod.ts` con la URL de la API configurada (ver `environment.example.ts`). `ng build` en producción reemplaza `environment.ts` por `environment.prod.ts` mediante `fileReplacements`.

## 2. Compilar
```bash
npm ci
npm run build -- --configuration production
```
Salida: `dist/client-app/` (archivos estáticos: `index.html`, `main.*.js`, `polyfills.*.js`, `runtime.*.js`, `scripts.*.js`, `styles.*.css`, `assets/`). Presupuestos: aviso a 4 MB y error a 5 MB (`angular.json`).

## 3. Hosting estático
Subir el contenido de `dist/client-app/` a cualquier servidor estático (Nginx, Apache, S3 + CDN, etc.). Como la app usa rutas del lado del cliente con `<base href="/">`, el servidor debe devolver `index.html` para rutas desconocidas.

### Nginx
```nginx
server {
    listen 80;
    server_name ejemplo.midominio.com;
    root /var/www/client-app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|svg|woff2?)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### Apache (`.htaccess`)
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /index.html [L]
```

### Docker (ejemplo)
```dockerfile
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration production

FROM nginx:alpine
COPY --from=build /app/dist/client-app /usr/share/nginx/html
```
(Agregar un `nginx.conf` con `try_files` como el anterior.)

## 4. Si se sirve en una subruta
Compilar con `--base-href /subruta/` y ajustar el `location` del servidor.

## 5. Lista de verificación
- [ ] `environment.prod.ts` con la API correcta.
- [ ] CORS del backend permite el dominio del front.
- [ ] HTTPS activo.
- [ ] Fallback a `index.html` configurado.
- [ ] `dist/` fuera del control de versiones.
