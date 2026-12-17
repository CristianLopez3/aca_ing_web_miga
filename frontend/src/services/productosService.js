
import api from './api'
import { MODO_MOCK, productosMock } from './mock'

export async function obtenerMenu() {
  if (MODO_MOCK) {
    return productosMock.reduce((menu, producto) => {
      const categoria = producto.categoria

      if (!menu[categoria]) {
        menu[categoria] = []
      }

      menu[categoria].push(producto)

      return menu
    }, {})
  }

  const respuesta = await api.get('/menu')
  return respuesta.data
}

export async function obtenerProductos() {
  if (MODO_MOCK) {
    return productosMock
  }

  const respuesta = await api.get('/productos')
  return respuesta.data
}

export async function obtenerProductoPorId(id) {
  if (MODO_MOCK) {
    return productosMock.find(
      (producto) => producto.id === Number(id)
    )
  }

  const respuesta = await api.get(`/productos/${id}`)
  return respuesta.data
}
