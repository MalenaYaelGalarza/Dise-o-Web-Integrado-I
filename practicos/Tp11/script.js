let productos = [
    ["Teclado", 15000, 10],
    ["Mouse", 8000, 15],
    ["Monitor", 120000, 4],
    ["Auriculares", 25000, 8],
    ["Webcam", 18000, 3]
];

for (let i = 0; i < productos.length; i++) {
    let nombre = productos[i][0];
    let precio = productos[i][1];
    let stock = productos[i][2]; 

    console.log(`Producto: ${nombre}`);
    console.log(`Precio: ${precio}`);
    console.log(`Stock: ${stock}`);
};

function calcularTotal(productos) {
    let total = 0;
    for (let i = 0; i < productos.length; i++) {
        total += productos[i][1] * productos[i][2];
    }
    return total;
}
console.log(`Total de inventario: ${calcularTotal(productos)}`);

productos.push(["Microfono", 30000, 5]);
console.log(productos);

let stockbajo = productos.filter(producto => producto[2] < 5);
console.log("Productos con stock bajo:");
console.log(stockbajo);

let costoalto = productos.filter(producto => producto[1] > 20000);
console.log("Productos con costo alto:");
console.log(costoalto);

let buscado = productos.find(producto => producto[0] === "Monitor");
if (buscado) {
    console.log(`Producto encontrado: ${buscado[0]}\n Precio: ${buscado[1]}\n Stock: ${buscado[2]}\n`);
};
 function productoMasCaro(productos) {
    let masCaro = productos[0];

    for (let i = 1; i < productos.length; i++) {
        if (productos[i][1] > masCaro[1]) {
            masCaro = productos[i];
        }
    }

    return masCaro;
}
const productoCaro = productoMasCaro(productos);
console.log(`El producto más caro es: ${productoCaro[0]} con un precio de ${productoCaro[1]}`);

let stockAlto = productos.filter(producto => producto[2] > 10);
console.log("Productos con stock alto:");
console.log(stockAlto);

function segundoMasCaro(productos) {
    let masCaro = null;
    let segundoMasCaro = null;

    for (let i = 0; i < productos.length; i++) {

        if (masCaro === null || productos[i][1] > masCaro[1]) {
            segundoMasCaro = masCaro;
            masCaro = productos[i];
        }

        else if (
            segundoMasCaro === null ||
            (productos[i][1] > segundoMasCaro[1] &&
             productos[i][1] < masCaro[1])
        ) {
            segundoMasCaro = productos[i];
        }
    }

    return segundoMasCaro;
}
const productoSegundoCaro = segundoMasCaro(productos);
console.log(`El segundo producto más caro es: ${productoSegundoCaro[0]} con un precio de ${productoSegundoCaro[1]}`);