const alumnos = [
    {nombre:"Matias" , curso: "3ro C", nota: 6},
    {nombre:"Selene" , curso: "2do A", nota: 3},
    {nombre:"Camila" , curso: "1ro C", nota: 8},
    {nombre:"Oscar" , curso: "4to B", nota: 2},
];
let objeto = document.querySelector(".contenedor")

alumnos.forEach(e =>{
    let status = "aprobados"
    if (e.nota<6) {
        status = "desaprobados"
    }
    objeto.innerHTML +=`
    <div class="card">
        <h3>${e.nombre}</h3>
        <p>Curso: ${e.curso}</p>
        <p class="${status}">Nota: ${e.nota}</p>
    </div>
    `
})