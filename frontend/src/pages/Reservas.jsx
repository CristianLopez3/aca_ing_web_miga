
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  obtenerDisponibilidad,
  crearReserva,
} from '../services/reservasService'
import Mensaje from '../components/Mensaje'

function obtenerFechaLocal() {
  const fecha = new Date()
  fecha.setMinutes(fecha.getMinutes() - fecha.getTimezoneOffset())
  return fecha.toISOString().split('T')[0]
}

function Reservas() {
  const fechaMinima = obtenerFechaLocal()

  const [fecha, setFecha] = useState(fechaMinima)
  const [hora, setHora] = useState('')
  const [numPersonas, setNumPersonas] = useState('2')
  const [notas, setNotas] = useState('')
  const [horarios, setHorarios] = useState([])
  const [cargandoHorarios, setCargandoHorarios] = useState(false)
  const [cargandoReserva, setCargandoReserva] = useState(false)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarHorarios() {
      setCargandoHorarios(true)
      setError('')
      setHora('')

      try {
        const disponibles = await obtenerDisponibilidad(fecha)

        if (activo) {
          setHorarios(disponibles)
        }
      } catch (error) {
        if (activo) {
          setHorarios([])
          setError(error.message || 'No se pudieron consultar los horarios.')
        }
      } finally {
        if (activo) {
          setCargandoHorarios(false)
        }
      }
    }

    cargarHorarios()

    return () => {
      activo = false
    }
  }, [fecha])

  const horariosFiltrados = horarios.filter(
    (horario) => horario.cupos_libres >= Number(numPersonas)
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setExito('')
    setCargandoReserva(true)

    try {
      await crearReserva({
        fecha,
        hora,
        num_personas: Number(numPersonas),
        notas,
      })

      setExito('¡Tu reserva fue registrada correctamente!')
      setHora('')
      setNotas('')
      const disponibles = await obtenerDisponibilidad(fecha)
      setHorarios(disponibles)
    } catch (error) {
      setError(error.message || 'No fue posible registrar la reserva.')
    } finally {
      setCargandoReserva(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-flour px-6 py-12">
      <div className="w-full max-w-lg rounded-3xl bg-paper p-8 shadow-lg">
        <Link to="/" className="font-display text-2xl font-bold text-ink">
          Miga Madre<span className="text-crust">.</span>
        </Link>

        <p className="mt-8 text-sm font-bold uppercase tracking-widest text-crust">
          Una mesa para disfrutar
        </p>

        <h1 className="mt-3 font-display text-4xl font-bold text-ink">
          Reserva tu mesa
        </h1>

        <p className="mt-3 text-sm text-soft">
          Cuéntanos cuándo quieres visitarnos y cuántas personas te acompañarán.
        </p>

        <div className="mt-6 space-y-3">
          {error && <Mensaje tipo="error" texto={error} />}
          {exito && <Mensaje tipo="exito" texto={exito} />}
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="fecha" className="mb-2 block text-sm font-semibold text-ink">
              Fecha de reserva
            </label>
            <input
              id="fecha"
              type="date"
              required
              min={fechaMinima}
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full rounded-xl border border-line bg-flour px-4 py-3 text-ink outline-none focus:border-crust"
            />
          </div>

          <div>
            <label htmlFor="personas" className="mb-2 block text-sm font-semibold text-ink">
              Número de personas
            </label>
            <select
              id="personas"
              required
              value={numPersonas}
              onChange={(e) => setNumPersonas(e.target.value)}
              className="w-full rounded-xl border border-line bg-flour px-4 py-3 text-ink outline-none focus:border-crust"
            >
              {[1, 2, 3, 4, 5, 6].map((cantidad) => (
                <option key={cantidad} value={cantidad}>
                  {cantidad} {cantidad === 1 ? 'persona' : 'personas'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="hora" className="mb-2 block text-sm font-semibold text-ink">
              Hora disponible
            </label>
            <select
              id="hora"
              required
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              disabled={cargandoHorarios || horariosFiltrados.length === 0}
              className="w-full rounded-xl border border-line bg-flour px-4 py-3 text-ink outline-none focus:border-crust disabled:opacity-50"
            >
              <option value="">
                {cargandoHorarios
                  ? 'Consultando horarios...'
                  : 'Selecciona una hora'}
              </option>

              {horariosFiltrados.map((horario) => (
                <option key={horario.hora} value={horario.hora}>
                  {horario.hora} — {horario.cupos_libres} cupos disponibles
                </option>
              ))}
            </select>

            {!cargandoHorarios && horariosFiltrados.length === 0 && (
              <p className="mt-2 text-sm text-crust">
                No hay horarios disponibles para esta fecha y cantidad de personas.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="notas" className="mb-2 block text-sm font-semibold text-ink">
              Comentarios adicionales (opcional)
            </label>
            <textarea
              id="notas"
              rows="3"
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="¿Alguna solicitud especial?"
              className="w-full rounded-xl border border-line bg-flour px-4 py-3 text-ink outline-none focus:border-crust"
            />
          </div>

          <button
            type="submit"
            disabled={cargandoReserva || cargandoHorarios || !hora}
            className="w-full rounded-full bg-ink py-4 font-semibold text-white transition hover:bg-crust disabled:opacity-50"
          >
            {cargandoReserva ? 'Registrando reserva...' : 'Solicitar reserva'}
          </button>
        </form>

        <Link to="/" className="mt-6 block text-center text-sm text-soft hover:text-crust">
          ← Volver al inicio
        </Link>
      </div>
    </main>
  )
}

export default Reservas
