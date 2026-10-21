const objeto = {
    key:"value",
    clave:"valor",
    num: 8,
    bool: true
}
/*
console.log(objeto.num);
objeto.num = 33;
console.log(objeto.num);

const persona = {
    peso: 70,
    altura: 167,
    edad:37,
    isloading: true
}
*/

let array = ["pedro", "juan", "maria", "ana"];

let arrayApi = [
    {
        nombre: "Pedro",
        apellido: "Perez",
        edad: 30
    },
    {
        nombre: "Juan",
        apellido: "Perez",
        edad: 30
    },
    {
        nombre: "Maria",
        apellido: "Perez",
        edad: 30
    }
]

arrayApi.forEach(e => {  
    console.log(`Hola tu nombre es ${e.nombre} y tu apellido es ${e.apellido}, tu edad es ${e.edad}`)
});
/*
for (let index = 0; index < array.length; index++) {
    console.log("Hola mi nombre es " + array[index]);
}*/


/*
1. Cear un array con n objetos y cada uno debe incluir una prppiedad boolean.
2. utilizar un forEach para mostrar los elementos que cumplan o no dicha propiedad boolean.
3. Imprimir por pantalla solo los elementos que correspondan*/