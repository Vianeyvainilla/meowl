const productos = [
    {
      nombre: 'Meowl angel',
      descripcion: 'Cuadro de meowl angélical.',
      precio: 2.00 ,
      imagen: 'meowwwl.jpg'
    },
    {
      nombre: 'Meowl Flor',
      descripcion: 'Cuadro de meowl con flor en la cabeza',
      precio: 2.00,
      imagen: 'meowlflor.jpeg'
    },
    {
      nombre: 'Meowl blanquesino',
      descripcion: 'Cuadro de otra especie de meowl',
      precio: 8.00,
      imagen: 'meowlblanco.jpeg'
    },
    {
      nombre: 'Meowl y sus amigos',
      descripcion: 'Cuadro de meowl y sus amigos',
      precio: 90.00,
      imagen: 'meowlamistad.jpeg'
    }
  ];
 
  const catalogo = document.getElementById('catalogo');
 
  /**
   * Crea la tarjeta HTML para un producto dado.
   * @param {Object} producto
   * @returns {HTMLElement} card
   */
  function crearTarjetaProducto(producto) {
    const card = document.createElement('article');
    card.className = 'producto-card';
 
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.loading = 'lazy';
 
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
 
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
 
    const precio = document.createElement('div');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
 
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
    boton.addEventListener('click', () => {
      alert(`Has añadido "${producto.nombre}" al carrito (precio: $${producto.precio.toFixed(2)})`);
    });
 
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
 
    return card;
  }
 
  function renderizarCatalogo() {
    catalogo.innerHTML = '';
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
 
  window.addEventListener('DOMContentLoaded', renderizarCatalogo);
 
