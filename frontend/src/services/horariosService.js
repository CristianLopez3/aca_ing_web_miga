
import api from './api'
import { MODO_MOCK } from './mock'

const horariosMock = [
  { id: 1, dia: 'Lunes', hora_apertura: '06:30', hora_cierre: '18:00' },
  { id: 2, dia: 'Martes', hora_apertura: '06:30', hora_cierre: '18:00' },
  { id: 3, dia: 'Miércoles', hora_apertura: '06:30', hora_cierre: '18:00' },
  { id: 4, dia: 'Jueves', hora_apertura: '06:30', hora_cierre: '18:00' },
  { id: 5, dia: 'Viernes', hora_apertura: '06:30', hora_cierre: '18:00' },
  { id: 6, dia: 'Sábado', hora_apertura: '06:30', hora_cierre: '18:00' },
  { id: 7, dia: 'Domingo', hora_apertura: '06:30', hora_cierre: '18:00' },
]

export async function obtenerHorarios() {
  if (MODO_MOCK) {
    return horariosMock
  }

  const respuesta = await api.get('/horarios')
  return respuesta.data
}

export async function actualizarHorario(id, datos) {
  if (MODO_MOCK) {
    const horario = horariosMock.find(
      (horario) => horario.id === Number(id)
    )

    if (!horario) {
      throw new Error('No se encontró el horario.')
    }

    Object.assign(horario, datos)
    return horario
  }

  const respuesta = await api.put(`/horarios/${id}`, datos)
  return respuesta.data
}
