import Cl_articulo from "./Cl_articulo";

export default class Cl_tienda {
    private acSubTotal:number;
    private subTotalActual:number;
    
    constructor(){
        this.acSubTotal = 0;
        this.subTotalActual = 0;
    }

    procesarArticulo(a:Cl_articulo){
        this.acSubTotal += a.subTotalPrecio();
        this.subTotalActual = a.subTotalPrecio();
    }

    subTotalFactura():number{
        return this.acSubTotal;
    }

    pagarPorIVA():number{
        return ((this.subTotalFactura() * 16) / 100);
    }

    totalFactura():number{
        return this.pagarPorIVA() + this.subTotalFactura();
    }

    get totalActual():number{
        return this.subTotalActual;
    }
}