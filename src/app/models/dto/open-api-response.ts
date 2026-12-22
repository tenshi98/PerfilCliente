export class OpenApiResponse {
    response: string;
    dishes: Array<any>;

    constructor(response: string, dishes: Array<string>){
        this.response = response;
        this.dishes = dishes;
    }
}
