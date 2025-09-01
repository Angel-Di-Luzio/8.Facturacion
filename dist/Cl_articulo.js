export default class Cl_articulo {
    constructor(nombre, precio, cantidad) {
        this._nombre = "";
        this._precio = 0;
        this._cantidad = 0;
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set precio(p) {
        this._precio = +p;
    }
    get precio() {
        return this._precio;
    }
    set cantidad(c) {
        this._cantidad = +c;
    }
    get cantidad() {
        return this._cantidad;
    }
    subTotalPrecio() {
        return this.precio * this.cantidad;
    }
}
