// Catálogo de productos del Minimarket Virgen de Chapi.
// TODO: reemplazar precios, fotos y disponibilidad con los datos reales del negocio.
export const productos = [
  // Abarrotes
  { id: 'ab-01', categoria: 'Abarrotes', nombre: 'Arroz extra 1kg', precio: 4.50, imagen: 'https://placehold.co/300x200/e8f5e9/2e7d52?text=Arroz', oferta: false },
  { id: 'ab-02', categoria: 'Abarrotes', nombre: 'Aceite vegetal 1L', precio: 9.90, imagen: 'https://placehold.co/300x200/e8f5e9/2e7d52?text=Aceite', oferta: false },
  { id: 'ab-03', categoria: 'Abarrotes', nombre: 'Azúcar rubia 1kg', precio: 4.20, imagen: 'https://placehold.co/300x200/e8f5e9/2e7d52?text=Az%C3%BAcar', oferta: false },
  { id: 'ab-04', categoria: 'Abarrotes', nombre: 'Fideos spaghetti 500g', precio: 3.50, imagen: 'https://placehold.co/300x200/e8f5e9/2e7d52?text=Fideos', oferta: true },

  // Lácteos y Huevos
  { id: 'la-01', categoria: 'Lácteos y Huevos', nombre: 'Leche evaporada 400g', precio: 3.90, imagen: 'https://placehold.co/300x200/e3f2fd/1565c0?text=Leche', oferta: false },
  { id: 'la-02', categoria: 'Lácteos y Huevos', nombre: 'Queso fresco 500g', precio: 12.00, imagen: 'https://placehold.co/300x200/e3f2fd/1565c0?text=Queso', oferta: false },
  { id: 'la-03', categoria: 'Lácteos y Huevos', nombre: 'Huevos x30 unidades', precio: 15.50, imagen: 'https://placehold.co/300x200/e3f2fd/1565c0?text=Huevos', oferta: true },
  { id: 'la-04', categoria: 'Lácteos y Huevos', nombre: 'Yogurt natural 1L', precio: 8.50, imagen: 'https://placehold.co/300x200/e3f2fd/1565c0?text=Yogurt', oferta: false },

  // Bebidas
  { id: 'be-01', categoria: 'Bebidas', nombre: 'Gaseosa 1.5L', precio: 6.00, imagen: 'https://placehold.co/300x200/fff3e0/ef6c00?text=Gaseosa', oferta: false },
  { id: 'be-02', categoria: 'Bebidas', nombre: 'Agua mineral 625ml', precio: 2.00, imagen: 'https://placehold.co/300x200/fff3e0/ef6c00?text=Agua', oferta: false },
  { id: 'be-03', categoria: 'Bebidas', nombre: 'Jugo de frutas 1L', precio: 5.50, imagen: 'https://placehold.co/300x200/fff3e0/ef6c00?text=Jugo', oferta: false },

  // Panadería
  { id: 'pa-01', categoria: 'Panadería', nombre: 'Pan francés (unidad)', precio: 0.40, imagen: 'https://placehold.co/300x200/fbe9e7/bf360c?text=Pan', oferta: false },
  { id: 'pa-02', categoria: 'Panadería', nombre: 'Pan de molde integral', precio: 7.50, imagen: 'https://placehold.co/300x200/fbe9e7/bf360c?text=Pan+molde', oferta: false },
  { id: 'pa-03', categoria: 'Panadería', nombre: 'Queque de vainilla', precio: 6.50, imagen: 'https://placehold.co/300x200/fbe9e7/bf360c?text=Queque', oferta: true },

  // Snacks y Golosinas
  { id: 'sn-01', categoria: 'Snacks y Golosinas', nombre: 'Papitas fritas 45g', precio: 2.50, imagen: 'https://placehold.co/300x200/fff9c4/f9a825?text=Papitas', oferta: false },
  { id: 'sn-02', categoria: 'Snacks y Golosinas', nombre: 'Galletas surtidas', precio: 3.00, imagen: 'https://placehold.co/300x200/fff9c4/f9a825?text=Galletas', oferta: false },
  { id: 'sn-03', categoria: 'Snacks y Golosinas', nombre: 'Chocolate barra', precio: 4.00, imagen: 'https://placehold.co/300x200/fff9c4/f9a825?text=Chocolate', oferta: false },

  // Limpieza
  { id: 'li-01', categoria: 'Limpieza', nombre: 'Detergente en polvo 1kg', precio: 11.00, imagen: 'https://placehold.co/300x200/e0f7fa/00838f?text=Detergente', oferta: false },
  { id: 'li-02', categoria: 'Limpieza', nombre: 'Lejía 1L', precio: 3.50, imagen: 'https://placehold.co/300x200/e0f7fa/00838f?text=Lej%C3%ADa', oferta: false },
  { id: 'li-03', categoria: 'Limpieza', nombre: 'Papel higiénico x6', precio: 12.90, imagen: 'https://placehold.co/300x200/e0f7fa/00838f?text=Papel+higi%C3%A9nico', oferta: false },

  // Cuidado Personal
  { id: 'cp-01', categoria: 'Cuidado Personal', nombre: 'Jabón de tocador', precio: 2.20, imagen: 'https://placehold.co/300x200/f3e5f5/6a1b9a?text=Jab%C3%B3n', oferta: false },
  { id: 'cp-02', categoria: 'Cuidado Personal', nombre: 'Shampoo 400ml', precio: 14.00, imagen: 'https://placehold.co/300x200/f3e5f5/6a1b9a?text=Shampoo', oferta: false },
  { id: 'cp-03', categoria: 'Cuidado Personal', nombre: 'Pasta dental 90g', precio: 5.00, imagen: 'https://placehold.co/300x200/f3e5f5/6a1b9a?text=Pasta+dental', oferta: false },

  // Congelados y Embutidos
  { id: 'co-01', categoria: 'Congelados y Embutidos', nombre: 'Jamonada 500g', precio: 8.90, imagen: 'https://placehold.co/300x200/eceff1/455a64?text=Jamonada', oferta: false },
  { id: 'co-02', categoria: 'Congelados y Embutidos', nombre: 'Hot dog x10', precio: 9.50, imagen: 'https://placehold.co/300x200/eceff1/455a64?text=Hot+dog', oferta: false },
  { id: 'co-03', categoria: 'Congelados y Embutidos', nombre: 'Pollo congelado 1kg', precio: 13.50, imagen: 'https://placehold.co/300x200/eceff1/455a64?text=Pollo', oferta: true },
];
