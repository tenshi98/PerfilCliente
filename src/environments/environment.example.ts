// Plantilla de configuración. Copiar a environment.ts (desarrollo) o
// environment.prod.ts (producción) y reemplazar los placeholders.
// NO versionar los archivos con valores reales.
export const environment = {
  production: false,
  // URL base de la API principal (debe terminar en "/")
  url_api: 'https://<HOST_API_V1>/api/',
  // URL base de la API v2 (debe terminar en "/")
  url_api_v2: 'https://<HOST_API_V2>/',
  // API Key de OpenAI: completar localmente, NO versionar
  openai_api_key: ''
};
