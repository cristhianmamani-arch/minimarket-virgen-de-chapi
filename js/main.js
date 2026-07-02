import { productos } from '../data/productos.js';
import { formatearPrecio, generarEnlaceWhatsApp } from './whatsapp.js';

const pedido = new Map(); // id producto -> cantidad

const gridProductos = document.querySelector('#grid-productos');
const filtroCategorias = document.querySelector('#filtro-categorias');
const contadorPresupuesto = document.querySelector('#contador-presupuesto');
const panelPresupuesto = document.querySelector('#panel-presupuesto');
const listaPresupuesto = document.querySelector('#lista-presupuesto');
const totalPresupuesto = document.querySelector('#total-presupuesto');
const enlaceEnviarPedido = document.querySelector('#enviar-pedido');
const navToggle = document.querySelector('#nav-toggle');
const navPrincipal = document.querySelector('#nav-principal');

let categoriaActiva = 'Todos';

function obtenerCategorias() {
  return ['Todos', ...new Set(productos.map((producto) => producto.categoria))];
}

function renderizarFiltro() {
  const categorias = obtenerCategorias();

  filtroCategorias.innerHTML = categorias
    .map(
      (categoria) => `
        <button
          class="filtro-categorias__boton ${categoria === categoriaActiva ? 'esta-activo' : ''}"
          data-categoria="${categoria}"
          type="button"
        >${categoria}</button>
      `
    )
    .join('');
}

function crearTarjetaProducto(producto) {
  const cantidad = pedido.get(producto.id) ?? 0;

  return `
    <article class="producto-card" data-id="${producto.id}">
      ${producto.oferta ? '<span class="producto-card__badge">Oferta</span>' : ''}
      <div class="producto-card__imagen-envoltorio">
        <img
          class="producto-card__imagen"
          src="${producto.imagen}"
          alt="${producto.nombre}"
          loading="lazy"
        >
      </div>
      <div class="producto-card__cuerpo">
        <span class="producto-card__categoria">${producto.categoria}</span>
        <h3 class="producto-card__nombre">${producto.nombre}</h3>
        <span class="producto-card__precio">${formatearPrecio(producto.precio)}</span>
        <div class="producto-card__pie">
          <div class="cantidad-control">
            <button class="cantidad-control__boton" data-accion="restar" type="button" aria-label="Quitar una unidad de ${producto.nombre}">−</button>
            <span class="cantidad-control__valor" data-cantidad>${cantidad}</span>
            <button class="cantidad-control__boton" data-accion="sumar" type="button" aria-label="Agregar una unidad de ${producto.nombre}">+</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderizarProductos() {
  const listaFiltrada =
    categoriaActiva === 'Todos'
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaActiva);

  gridProductos.innerHTML = listaFiltrada.map(crearTarjetaProducto).join('');
}

function obtenerItemsPedido() {
  return [...pedido.entries()]
    .filter(([, cantidad]) => cantidad > 0)
    .map(([id, cantidad]) => ({
      producto: productos.find((producto) => producto.id === id),
      cantidad,
    }));
}

function actualizarContador() {
  const totalUnidades = [...pedido.values()].reduce((suma, cantidad) => suma + cantidad, 0);
  contadorPresupuesto.textContent = totalUnidades;
}

function actualizarCantidadEnTarjeta(id) {
  const tarjeta = gridProductos.querySelector(`.producto-card[data-id="${id}"]`);
  if (!tarjeta) return;
  tarjeta.querySelector('[data-cantidad]').textContent = pedido.get(id) ?? 0;
}

function cambiarCantidad(id, delta) {
  const cantidadActual = pedido.get(id) ?? 0;
  const nuevaCantidad = Math.max(0, cantidadActual + delta);

  if (nuevaCantidad === 0) {
    pedido.delete(id);
  } else {
    pedido.set(id, nuevaCantidad);
  }

  actualizarCantidadEnTarjeta(id);
  actualizarContador();
}

function renderizarPanelPresupuesto() {
  const items = obtenerItemsPedido();

  if (items.length === 0) {
    listaPresupuesto.innerHTML = '<p class="presupuesto-panel__vacio">Aún no agregaste productos a tu presupuesto.</p>';
    totalPresupuesto.textContent = formatearPrecio(0);
    enlaceEnviarPedido.href = generarEnlaceWhatsApp(items);
    return;
  }

  listaPresupuesto.innerHTML = items
    .map(
      ({ producto, cantidad }) => `
        <li class="presupuesto-item" data-id="${producto.id}">
          <div>
            <p class="presupuesto-item__nombre">${cantidad} x ${producto.nombre}</p>
            <span class="presupuesto-item__precio">${formatearPrecio(producto.precio * cantidad)}</span>
          </div>
          <button class="presupuesto-item__quitar" data-quitar="${producto.id}" type="button">Quitar</button>
        </li>
      `
    )
    .join('');

  const total = items.reduce((suma, { producto, cantidad }) => suma + producto.precio * cantidad, 0);
  totalPresupuesto.textContent = formatearPrecio(total);
  enlaceEnviarPedido.href = generarEnlaceWhatsApp(items);
}

function abrirPanelPresupuesto() {
  renderizarPanelPresupuesto();
  panelPresupuesto.classList.add('esta-abierto');
}

function cerrarPanelPresupuesto() {
  panelPresupuesto.classList.remove('esta-abierto');
}

// Filtro de categorías
filtroCategorias.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-categoria]');
  if (!boton) return;

  categoriaActiva = boton.dataset.categoria;
  renderizarFiltro();
  renderizarProductos();
});

// Sumar/restar cantidad en las tarjetas de producto
gridProductos.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-accion]');
  if (!boton) return;

  const tarjeta = boton.closest('.producto-card');
  const id = tarjeta.dataset.id;
  const delta = boton.dataset.accion === 'sumar' ? 1 : -1;

  cambiarCantidad(id, delta);
});

// Botón flotante para abrir el presupuesto
document.querySelector('#abrir-presupuesto').addEventListener('click', abrirPanelPresupuesto);
document.querySelector('#cerrar-presupuesto').addEventListener('click', cerrarPanelPresupuesto);
panelPresupuesto.querySelector('.presupuesto-panel__fondo').addEventListener('click', cerrarPanelPresupuesto);

// Quitar producto directamente desde el panel
listaPresupuesto.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-quitar]');
  if (!boton) return;

  const id = boton.dataset.quitar;
  pedido.delete(id);
  actualizarCantidadEnTarjeta(id);
  actualizarContador();
  renderizarPanelPresupuesto();
});

// Menú móvil
navToggle.addEventListener('click', () => {
  const estaAbierto = navPrincipal.classList.toggle('esta-abierto');
  navToggle.setAttribute('aria-expanded', String(estaAbierto));
});

navPrincipal.addEventListener('click', (evento) => {
  if (evento.target.matches('.nav-principal__enlace')) {
    navPrincipal.classList.remove('esta-abierto');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

renderizarFiltro();
renderizarProductos();
actualizarContador();
