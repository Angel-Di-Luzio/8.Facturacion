export default class Cl_tienda {
    constructor() {
        this.acSubTotal = 0;
        this.subTotalActual = 0;
    }
    procesarArticulo(a) {
        this.acSubTotal += a.subTotalPrecio();
        this.subTotalActual = a.subTotalPrecio();
    }
    subTotalFactura() {
        return this.acSubTotal;
    }
    pagarPorIVA() {
        return ((this.subTotalFactura() * 16) / 100);
    }
    totalFactura() {
        return this.pagarPorIVA() + this.subTotalFactura();
    }
    get totalActual() {
        return this.subTotalActual;
    }
}
