/* Adaptar ejercicio de la clase anterior pero con función:
Ejercicio 3.- 
    [NOMBRE y APELLIDO] adquiere un préstamo en mercadopago por [IMPORTE]
    Mercadopago tiene una tasa de interes  anual de  35%.  [NOMBRE y APELLIDO] decidió pagar este préstamo en 4 cuotas.- 
   1. Capturar el nombre y apellido del usuario. 
   2. Capturar el importe del préstamo
   3. Calcular el costo de cada cuota contemplando la tasa de interes anual. 
   4. Mostrar por consola un resumen de toda la operación. 
*/
function calcularPrestamo() {
    let nombre = prompt("Ingresá tu nombre y apellido");
    let importe = Number(prompt("Ingresá el importe de tu préstamo"));
    let cuotas = Number(prompt("Ingresá la cantidad de cuotas"));
    let interesAnual = 0.35;
    
    let interesTotal = (interesAnual / 12) * cuotas;
    let cft = importe * interesTotal;
    let cuotaFinal = importe + cft;
    
    console.log(`Cliente: ${nombre}`);
    console.log(`Importe: $${importe}`);
    console.log(`Cuotas: ${cuotas}`);
    console.log(`Interés: $${cft.toFixed(2)}`);
    console.log(`Total: $${cuotaFinal.toFixed(2)}`);
    console.log(`Valor cuota: $${(cuotaFinal / cuotas).toFixed(2)}`);
}

calcularPrestamo();