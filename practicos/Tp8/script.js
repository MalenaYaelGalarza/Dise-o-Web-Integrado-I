/*
   Ejercicio 2.- 
    [NOMBRE y APELLIDO] adquiere un préstamo en mercadopago por [IMPORTE]
    Mercadopago tiene una tasa de interes  anual de  35%.  [NOMBRE y APELLIDO] decidió pagar este préstamo en 4 cuotas.- 
   1. Capturar el nombre y apellido del usuario. 
   2. Capturar el importe del préstamo
   3. Calcular el costo de cada cuota contemplando la tasa de interes anual. 
   4. Mostrar por consola un resumen de toda la operación. 
*/
let nombreCompleto = prompt("Ingresá tu nombre y apellido");
let importe = Number(prompt("Ingresá el importe del préstamo"));
let cuotas = 4;
let tasaAnual = 0.35;

// Interés proporcional al período (4 meses de un año)
let interesTotal = (tasaAnual / 12) * cuotas; // 0.35/12 * 4 ≈ 0.1167
let costoInteres = importe * interesTotal;
let totalPagar = importe + costoInteres;
let valorCuota = totalPagar / cuotas;

console.log("=== RESUMEN DE OPERACIÓN ===");
console.log(`Cliente: ${nombreCompleto}`);
console.log(`Importe solicitado: $${importe}`);
console.log(`Tasa anual: ${tasaAnual * 100}%`);
console.log(`Cuotas: ${cuotas}`);
console.log(`Interés total: $${costoInteres.toFixed(2)}`);
console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);
console.log(`Valor de cada cuota: $${valorCuota.toFixed(2)}`);