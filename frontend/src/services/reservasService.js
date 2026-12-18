
import api from './api'
import { MODO_MOCK } from './mock'

let reservasSimuladas = []

const horariosDisponiblesMock = [
  { hora: '08:00', cupos_libres: 12 },
  { hora: '09:00', cupos_libres: 12 },
  { hora: '10:00', cupos_libres: 12 },
  { hora: '11:00', cupos_libres: 12 },
  { hora: '14:00', cupos_libres: 12 },
  { hora: '15:00', cupos_libres: 12 },
  { hora: '16:00', cupos_libres: 12 },
]

export async function obtenerDisponibilidad(fecha) {
  if (MODO_MOCK) {
    return horariosDisponiblesMock
  }

  const respuesta = await api.get(
    `/reservas/disponibilidad?fecha=${fecha}`
  )

  return respuesta.data
}

export async function obtenerReservas() {
  if (MODO_MOCK) {
    return reservasSimuladas
  }

  const respuesta = await api.get('/reservas')
  return respuesta.data
}

export async function crearReserva(datos) {
  if (MODO_MOCK) {
    const nuevaReserva = {
      id: Date.now(),
      ...datos,
      estado: 'pendiente',
    }

    reservasSimuladas.push(nuevaReserva)

    return nuevaReserva
  }

  const respuesta = await api.post('/reservas', datos)
  return respuesta.data
}

export async function actualizarEstadoReserva(id, estado) {
  if (MODO_MOCK) {
    reservasSimuladas = reservasSimuladas.map((reserva) =>
      reserva.id === Number(id) ? { ...reserva, estado } : reserva
    )

    return reservasSimuladas.find(
      (reserva) => reserva.id === Number(id)
    )
  }

  const respuesta = await api.patch(`/reservas/${id}/estado`, { estado })
  return respuesta.data
}

export async function cancelarReserva(id) {
  if (MODO_MOCK) {
    reservasSimuladas = reservasSimuladas.map((reserva) =>
      reserva.id === Number(id)
        ? { ...reserva, estado: 'cancelada' }
        : reserva
    )

    return reservasSimuladas.find(
      (reserva) => reserva.id === Number(id)
    )
  }

  const respuesta = await api.delete(`/reservas/${id}`)
  return respuesta.data
}
