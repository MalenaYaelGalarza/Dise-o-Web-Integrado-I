/*Imprimir por consola números del 1 al 100. 
Si son múltiplos de 3 fizz 
Si son múltiplos de 5 buzz
Si multiplica por ambos Fizzbuzz*/ 

for (let i = 0; i <=100; i++){
    if (i % 3 === 0){
        console.log('fizz')
    }
    if (i % 5 === 0){
        console.log('buzz')
    }
    if (i % 3 === 0 && i % 5 === 0){
        console.log('Fizzbuzz')
    }
}