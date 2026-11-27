const productos = [
  { id: 1, nombre: "Auriculares Bluetooth", categoria: "Audio", precio: 25000, stock: 12, imagen: "https://picsum.photos/seed/auriculares/400/260" },
  { id: 2, nombre: "Teclado Mecánico", categoria: "Periféricos", precio: 48000, stock: 0, imagen: "https://picsum.photos/seed/teclado/400/260" },
  { id: 3, nombre: "Mouse Inalámbrico", categoria: "Periféricos", precio: 15000, stock: 5, imagen: "https://picsum.photos/seed/mouse/400/260" },
  { id: 4, nombre: "Monitor 24 pulgadas", categoria: "Pantallas", precio: 180000, stock: 3, imagen: "https://picsum.photos/seed/monitor/400/260" },
  { id: 5, nombre: "Webcam Full HD", categoria: "Video", precio: 32000, stock: 0, imagen: "https://picsum.photos/seed/webcam/400/260" }
];

const Productos1 = document.querySelector(".principal");
const formatoPrecio = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
});

productos.forEach(e => {
    const { nombre, categoria, precio, stock, imagen } = e;
    const disponible = stock > 0;
    const status = disponible ? "Disponible" : "Agotado";

    Productos1.innerHTML += `
    <article class="card">
        <img class="card__imagen" src="${imagen}" alt="${nombre}" loading="lazy">
        <div class="card__contenido">
            <p class="card__categoria">${categoria}</p>
            <h2 class="card__titulo">${nombre}</h2>
            <p class="card__precio">${formatoPrecio.format(precio)}</p>
            <p class="card__estado ${disponible ? "disponible" : "agotado"}">${status}</p>
        </div>
    </article>
    `
});