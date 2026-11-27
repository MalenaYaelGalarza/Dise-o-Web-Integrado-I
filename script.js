const contClases = document.getElementById("contenedor-clases");
const contPracticos = document.getElementById("contenedor-practicos");
const contEjercicios = document.getElementById("contenedor-ejercicios");

let htmlClases = "";
for (let i = 1; i <= 15; i++) {
  htmlClases += `<a href="clases/Clase${i}/index.html" class="boton">Clase ${i}</a>`;
}
contClases.innerHTML = htmlClases;

let htmlPracticos = "";
for (let i = 1; i <= 15; i++) {
  let archivo = (i === 2) ? "tarjetas.html" : "index.html"; 
  
  htmlPracticos += `<a href="practicos/Tp${i}/${archivo}" class="boton">Práctico ${i}</a>`;
}
contPracticos.innerHTML = htmlPracticos;
/*
let htmlEjercicios = "";
for (let i = 1; i <= 4; i++) {
  htmlEjercicios += `<a href="ejercicios/Ejercicio${i}/index.html" class="boton">Ejercicio ${i}</a>`;
}
contEjercicios.innerHTML = htmlEjercicios;/*