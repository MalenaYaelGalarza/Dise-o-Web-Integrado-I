/* Escribí clasificar(arr) que devuelva cuántos números hay de cada tipo.
 clasificar([4, -1, 0, 8, -3, 0])  =   positivos: 2, negativos: 2, ceros: 2  */
 let clasificar = (arr) => {
    let positivos = 0;
    let negativos = 0;
    let ceros = 0;
    for (let i = 0; i < arr.length; i++){
        if (arr[i]>0){
            positivos = positivos + 1;
        } else if (arr[i]<0){
            negativos = negativos + 1;
        } else {
            ceros = ceros +1;
        }
    }    
    return { positivos, negativos, ceros };
}
console.log(clasificar([4, -1, 0, 8, -3, 0]));