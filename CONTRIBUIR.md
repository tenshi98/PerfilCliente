# Guía de contribución

## Flujo de trabajo
1. Crear una rama desde la principal: `feature/<descripcion>`, `fix/<descripcion>` o `docs/<descripcion>`.
2. Instalar dependencias con `npm install` y levantar con `npm start`.
3. Realizar los cambios en pequeños commits.
4. Ejecutar `npm test` y `npm run build` antes de abrir la solicitud de cambios (Pull/Merge Request).
5. Describir en la solicitud qué cambia, cómo probarlo y adjuntar capturas si afecta la interfaz.

## Convenciones
- Mensajes de commit en español, en imperativo: `Agrega filtro por cualidades`.
- Estilo de código de Angular (guía oficial): componentes `*.component.ts`, servicios `*.service.ts`, modelos en `src/app/models/dto/`.
- Las llamadas HTTP van en `src/app/services/`, nunca directamente en los componentes.
- Las URLs de la API se leen siempre desde `environment`; no escribir URLs fijas en el código.
- Los modelos nuevos se agregan en `src/app/models/dto/`.
- Mantener el idioma español en textos de interfaz y documentación.

## Reglas de seguridad
- No subir claves, tokens ni credenciales al repositorio (ver `docs/SEGURIDAD.md`).
- No incluir `dist/` ni `node_modules/` en los commits.
- Actualizar `CHANGELOG.md` en cada cambio relevante.

## Pruebas
- Las pruebas usan Jasmine + Karma (`npm test`). Cada componente nuevo debe incluir su `*.spec.ts`.
