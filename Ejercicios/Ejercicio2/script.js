/*Escribí sumaPares(arr) que sume solo los números pares de un array.
 sumaPares([1, 2, 3, 4, 5, 6])  =  12
(Pista: usar for y un counter) */

let sumaPares = (arr) => {
    let suma = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            suma += arr[i];
        }
    }
    return suma;
};
console.log(sumaPares([4, 2, 3, 4, 5, 6]));


