import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Restaurant } from '../models/dto/restaurant';
import { CartaMenu } from '../models/dto/carta-menu';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {

  private readonly urlApi = environment.url_api;
  private readonly urlApiV2 = environment.url_api_v2;

  constructor(private http: HttpClient) { }

  getRestaurants():Observable<Array<Restaurant>> {
    let urlRegistro = this.urlApi + 'Restaurant/0';
    return this.http.get<Array<Restaurant>>(urlRegistro);
  }

  getDetailRestaurants(idRestaurant: number):Observable<Restaurant> {
    let urlRegistro = this.urlApi + 'DetalleRestaurant/' + idRestaurant;
    return this.http.get<Restaurant>(urlRegistro);
  }

  getMenu(idRestaurant: number, idMenu: number, language: string):Observable<Array<CartaMenu>>{
    let urlRegistro = this.urlApi + 'CartaMenu/' + idRestaurant + "/" + language + "/" +  idMenu;

    return this.http.get<Array<CartaMenu>>(urlRegistro);
  }  

  getCualidades(){
    let urlRegistro = this.urlApi + "/ListaCualidades";
   
    const headers = { 'Content-Type': 'application/json' };
    return this.http.get(urlRegistro);
  }


  getUnidades(){
    let urlRegistro = this.urlApi + "/ListaUnidades";
   
    const headers = { 'Content-Type': 'application/json' };
    return this.http.get(urlRegistro);
  }


  //V2
  getMenuV2(idRestaurant: number, idMenu: number, language: string){
    let urlRegistro = this.urlApiV2 + "api/v2/cartas/" + idRestaurant + "/" + language + "/" +  idMenu;
    
    const headers = { 'Content-Type': 'application/json' };
    return this.http.get<any>(urlRegistro);
  }
}
