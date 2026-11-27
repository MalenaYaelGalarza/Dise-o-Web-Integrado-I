 /* 
    Ejercicio 1
       1. Usar input para recibir el nombre de una persona
       2. Usar input para recibir edad de una persona.
       3. Convertir edad de string a number.
       4. validar si la persona es mayor de edad o menor de edad
       5. Mostrar resultado por pantalla a traves de un Alert. 
*/
let nombre = prompt("Ingresá tu nombre");
let edad = Number(prompt("Ingresá tu edad"));

if (edad >= 18) {
    alert(`Hola ${nombre}, sos mayor de edad. Podés entrar.`);
} else {
    alert(`Hola ${nombre}, sos menor de edad. No podés entrar.`);
}