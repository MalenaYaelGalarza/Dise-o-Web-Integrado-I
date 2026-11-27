// 1. Capturamos los contenedores del HTML
const contClases = document.getElementById("contenedor-clases");
const contPracticos = document.getElementById("contenedor-practicos");
const contEjercicios = document.getElementById("contenedor-ejercicios");

// 2. Generamos las Clases (del 1 al 15)
let htmlClases = "";
for (let i = 1; i <= 15; i++) {
  htmlClases += `<a href="clases/Clase${i}/index.html" class="boton">Clase ${i}</a>`;
}
contClases.innerHTML = htmlClases;

// 3. Generamos los Prácticos (del 1 al 15)
let htmlPracticos = "";
for (let i = 1; i <= 15; i++) {
  // Nota: Si el Tp2 sigue teniendo el archivo "tarjetas.html", cambia esto por:
  // let archivo = (i === 2) ? "tarjetas.html" : "index.html";
  let archivo = "index.html"; 
  
  htmlPracticos += `<a href="practicos/Tp${i}/${archivo}" class="boton">Práctico ${i}</a>`;
}
contPracticos.innerHTML = htmlPracticos;

// 4. Generamos los Ejercicios (del 1 al 4, según lo que tenías en tu carpeta)
let htmlEjercicios = "";
for (let i = 1; i <= 4; i++) {
  htmlEjercicios += `<a href="ejercicios/Ejercicio${i}/index.html" class="boton">Ejercicio ${i}</a>`;
}
contEjercicios.innerHTML = htmlEjercicios;