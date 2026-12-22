export class ListLikedQualities {
    TipoUnidad: string;
    Unidad: string;
    max: number;
    min: number;
    text: string;
    logic: boolean;

    constructor(TipoUnidad: string, Unidad: string, max: number, min: number, text: string, logic: boolean) {
        this.TipoUnidad = TipoUnidad;
        this.Unidad = Unidad;
        this.max = max;
        this.min = min;
        this.text = text;
        this.logic = logic;
      }

}