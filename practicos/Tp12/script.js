/*
1. Cear un array con n objetos y cada uno debe incluir una prppiedad boolean.
2. utilizar un for para recorrer el arreglo y mostrar los productos disponibles.
3. Imprimir por pantalla solo los elementos que correspondan
*/
let arrayApi = [
    {
        producto: "Laptop",
        precio: 1000,
        disponible: true
    },
    {
        producto: "Mouse",
        precio: 50000,
        disponible: false
    },
    {
        producto: "Pantalla",
        precio: 15000,
        disponible: true
    },
    {
        producto: "Teclado",
        precio: 30000,
        disponible: true
    }
    
]
for (let i = 0; i < arrayApi.length; i++) {
    if (arrayApi[i].disponible) {
        console.log(`${arrayApi[i].producto}: $${arrayApi[i].precio}`);
    }
}
