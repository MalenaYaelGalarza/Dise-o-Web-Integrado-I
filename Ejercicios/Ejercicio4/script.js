/*Escribí segundoMayor(arr) que devuelva el segundo número más grande, sin ordenar el array.
 segundoMayor([5, 9, 2, 9, 7])  = 7 */
function segundoMayor(arr) {
    let mayor = -Infinity;
    let segundo = -Infinity;

    for (let num of arr) {
        if (num > mayor) {
            segundo = mayor;
            mayor = num;
        } else if (num > segundo && num < mayor) {
            segundo = num;
        }
    }

    return segundo;
}

console.log(segundoMayor([5, 9, 2, 8, 10])); // 7