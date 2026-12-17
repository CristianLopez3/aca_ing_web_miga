
import api from './api'
import { MODO_MOCK, productosMock } from './mock'

let pedidosSimulados = []

export async function obtenerPedidos() {
  if (MODO_MOCK) {
    return pedidosSimulados
  }

  const respuesta = await api.get('/pedidos')
  return respuesta.data
}

export async function obtenerPedidoPorId(id) {
  if (MODO_MOCK) {
    const pedido = pedidosSimulados.find(
      (pedido) => pedido.id === Number(id)
    )

    if (!pedido) {
      throw new Error('No se encontró el pedido.')
    }

    return pedido
  }

  const respuesta = await api.get(`/pedidos/${id}`)
  return respuesta.data
}

export async function crearPedido(items) {
  if (MODO_MOCK) {
    const total = items.reduce((acumulado, item) => {
      const producto = productosMock.find(
        (producto) => producto.id === item.producto_id
      )

      return acumulado + (producto?.precio || 0) * item.cantidad
    }, 0)

    const nuevoPedido = {
      id: Date.now(),
      items,
      total,
      estado: 'pendiente',
    }

    pedidosSimulados.push(nuevoPedido)

    return nuevoPedido
  }

  const respuesta = await api.post('/pedidos', { items })
  return respuesta.data
}

export async function actualizarEstadoPedido(id, estado) {
  if (MODO_MOCK) {
    pedidosSimulados = pedidosSimulados.map((pedido) =>
      pedido.id === Number(id) ? { ...pedido, estado } : pedido
    )

    return pedidosSimulados.find(
      (pedido) => pedido.id === Number(id)
    )
  }

  const respuesta = await api.patch(`/pedidos/${id}/estado`, { estado })
  return respuesta.data
}

export async function cancelarPedido(id) {
  if (MODO_MOCK) {
    return actualizarEstadoPedido(id, 'cancelado')
  }

  const respuesta = await api.delete(`/pedidos/${id}`)
  return respuesta.data
}
