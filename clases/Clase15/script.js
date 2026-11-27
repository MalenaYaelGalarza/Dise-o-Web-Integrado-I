const productos = [
  { id: 1, nombre: "Auriculares Bluetooth", categoria: "Audio", precio: 25000, stock: 12, imagen: "https://picsum.photos/seed/auriculares/400/260" },
  { id: 2, nombre: "Teclado Mecánico", categoria: "Periféricos", precio: 48000, stock: 0, imagen: "https://picsum.photos/seed/teclado/400/260" },
  { id: 3, nombre: "Mouse Inalámbrico", categoria: "Periféricos", precio: 15000, stock: 5, imagen: "https://picsum.photos/seed/mouse/400/260" },
  { id: 4, nombre: "Monitor 24 pulgadas", categoria: "Pantallas", precio: 180000, stock: 3, imagen: "https://picsum.photos/seed/monitor/400/260" },
  { id: 5, nombre: "Webcam Full HD", categoria: "Video", precio: 32000, stock: 0, imagen: "https://picsum.photos/seed/webcam/400/260" }
];

const principal = document.querySelector(".principal");

productos.forEach(e =>{
  
  principal.innerHTML += `
<div class="box">
        <div class="img"></div>
        <div class="info">
          <p> ${e.nombre} </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Rerum a
            sunt placeat, nisi cupiditate, eos nihil voluptate debitis fugiat
          </p>
          <p> $${e.precio} </p>
        </div>
        <button>BUY NOW</button>
      </div>

` 

});