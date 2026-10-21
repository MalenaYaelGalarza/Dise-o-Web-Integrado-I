let  arreglo = ["Hola", "chau"];

console.log(arreglo); 
console.log(arreglo[0]); // Muestra el primer elemento del arreglo

console.log(arreglo.includes("Hola")); // Verifica si el elemento "Hola" está en el arreglo

console.log(arreglo.some(e => e==="baba")); // Verifica si el elemento "baba" está en el arreglo

arreglo.push("Luna"); // Agrega un nuevo elemento al final del arreglo
console.log(arreglo);

arreglo.pop("Luna"); // Elimina el último elemento del arreglo
console.log(arreglo);

for (let i = 0; i <= 5; i++) {
    console.log(`Hola este contador es ${i}`)
}