/* 
Por cada artículo vendido se conoce su nombre, precio y cantidad. De desea conocer: a)
subtotal de cada artículo, b) subtotal de la factura, c) 16% de IVA y total de la factura al aplicarlo.
Al ser consultada por la forma como desean que se presente la salida, el peaje cardenal
suministra el siguiente formato, sobre la base de los siguientes datos:
(nombre, precio, cantidad)
(Harina, 40, 2) (Arroz, 45, 4) (Azúcar, 45, 2) (Pasta, 47.5, 3)

Subtotal del articulo 80 Bs
Subtotal del articulo 180 Bs
Subtotal del articulo 90 Bs
Subtotal del articulo 142.5 Bs

Subtotal de la factura 492.5 Bs
Monto a pagar por IVA (16%) 78.8 Bs
Total de la factura 571.3 Bs
*/

import Cl_articulo from "./Cl_articulo.js";
import Cl_tienda from "./Cl_tienda.js";

const tienda:Cl_tienda = new Cl_tienda();
const salida:HTMLElement | null = document.getElementById("salida");

if (salida){
    tienda.procesarArticulo(new Cl_articulo("Harina", 40, 2));
    salida.innerHTML += `Subtotal del articulo ${tienda.totalActual} Bs <br>`;
    tienda.procesarArticulo(new Cl_articulo("Arroz", 45, 4));
    salida.innerHTML += `Subtotal del articulo ${tienda.totalActual} Bs <br>`;
    tienda.procesarArticulo(new Cl_articulo("Azúcar", 45, 2));
    salida.innerHTML += `Subtotal del articulo ${tienda.totalActual} Bs <br>`;
    tienda.procesarArticulo(new Cl_articulo("Pasta", 47.5, 3));
    salida.innerHTML += `Subtotal del articulo ${tienda.totalActual} Bs <br><br>`;

    salida.innerHTML += `Subtotal de la factura: ${tienda.subTotalFactura()} Bs <br>
                         Monto a pagar por IVA (16%): ${tienda.pagarPorIVA()} Bs <br>
                         Total de la factura: ${tienda.totalFactura()} Bs`;
}else{
    console.error("No se encontró la etiqueta");
}