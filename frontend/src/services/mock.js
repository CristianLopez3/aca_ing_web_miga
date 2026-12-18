
export const MODO_MOCK =
  import.meta.env.VITE_USE_MOCK === 'true'

export const productosMock = [
  {
    id: 1,
    nombre: 'Hogaza de masa madre',
    categoria: 'Panes',
    precio: 18000,
    descripcion: 'Pan artesanal de fermentación lenta.',
    destacado: true,
  },
  {
    id: 2,
    nombre: 'Croissant',
    categoria: 'Dulces',
    precio: 7000,
    descripcion: 'Croissant artesanal de mantequilla.',
    destacado: false,
  },
  {
    id: 3,
    nombre: 'Café americano',
    categoria: 'Café y bebidas',
    precio: 5000,
    descripcion: 'Café colombiano recién preparado.',
    destacado: false,
  },
]

export const usuarioMock = {
  id: 2,
  nombre: 'Cliente Demo',
  correo: 'cliente@panaderia.com',
  rol: 'cliente',
}

export const administradorMock = {
  id: 1,
  nombre: 'Administrador',
  correo: 'admin@panaderia.com',
  rol: 'admin',
}
