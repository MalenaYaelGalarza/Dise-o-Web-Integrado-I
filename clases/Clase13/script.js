const alumnos = [
    {nombre: "Ana", nota: 8},
    {nombre: "Luis", nota: 5},
    {nombre: "Sofia", nota: 4}
];
let objeto = document.querySelector(".principal")

alumnos.forEach(e =>{
    let status = "aprobado"
    if (e.nota<6) {
        status = "desaprobado"
    }
    objeto.innerHTML +=`
    <div class="card">
        <h3>${e.nombre}</h3>
        <p>Curso: 3 b</p>
        <p class="${status}">Nota: ${e.nota}</p>
    </div>
    `
})

