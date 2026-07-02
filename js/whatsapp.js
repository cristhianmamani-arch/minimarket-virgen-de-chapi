// Construcción del mensaje de pedido/presupuesto y enlace de WhatsApp.

// TODO: confirmar el número de WhatsApp real del minimarket (formato: código de país + número, sin espacios ni +).
const NUMERO_WHATSAPP = '51999999999';

export function formatearPrecio(precio) {
  return `S/ ${precio.toFixed(2)}`;
}

export function construirMensajePedido(items) {
  if (items.length === 0) {
    return 'Hola, quisiera hacer una consulta sobre sus productos.';
  }

  const lineas = items.map(({ producto, cantidad }) => {
    const subtotal = producto.precio * cantidad;
    return `• ${cantidad} x ${producto.nombre} — ${formatearPrecio(subtotal)}`;
  });

  const total = items.reduce((suma, { producto, cantidad }) => suma + producto.precio * cantidad, 0);

  return [
    'Hola, quisiera hacer este pedido/presupuesto:',
    '',
    ...lineas,
    '',
    `Total estimado: ${formatearPrecio(total)}`,
  ].join('\n');
}

export function generarEnlaceWhatsApp(items) {
  const mensaje = construirMensajePedido(items);
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
