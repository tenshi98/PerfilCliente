// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  // url_api: 'http://127.0.0.1:8080/api/'
  url_api: 'https://restaurantservice.bravum.cl/api/',
  // url_api: 'http://localhost:59804/api/'
  // url_api_v2: 'https://servicesv2.bravum.cl/'
  url_api_v2: 'https://localhost:7088/',
  // API Key de OpenAI: completar localmente, NO versionar
  openai_api_key: ''
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
