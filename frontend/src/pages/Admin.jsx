
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerProductos } from '../services/productosService'
import {
  obtenerPedidos,
  actualizarEstadoPedido,
} from '../services/pedidosService'
import {
  obtenerReservas,
  actualizarEstadoReserva,
} from '../services/reservasService'
import { obtenerHorarios } from '../services/horariosService'
import Mensaje from '../components/Mensaje'

const DIAS_SEMANA = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
]

function Admin() {
  const [productos, setProductos] = useState([])
  const [pedidos, setPedidos] = useState([])
  const [reservas, setReservas] = useState([])
  const [horarios, setHorarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    async function cargarDatos() {
      setCargando(true)
      setError('')

      const resultados = await Promise.allSettled([
        obtenerProductos(),
        obtenerPedidos(),
        obtenerReservas(),
        obtenerHorarios(),
      ])

      const [resultadoProductos, resultadoPedidos, resultadoReservas, resultadoHorarios] = resultados

      if (resultadoProductos.status === 'fulfilled') {
        setProductos(Array.isArray(resultadoProductos.value) ? resultadoProductos.value : [])
      }

      if (resultadoPedidos.status === 'fulfilled') {
        setPedidos(Array.isArray(resultadoPedidos.value) ? resultadoPedidos.value : [])
      }

      if (resultadoReservas.status === 'fulfilled') {
        setReservas(Array.isArray(resultadoReservas.value) ? resultadoReservas.value : [])
      }

      if (resultadoHorarios.status === 'fulfilled') {
        setHorarios(Array.isArray(resultadoHorarios.value) ? resultadoHorarios.value : [])
      }

      if (resultados.some((resultado) => resultado.status === 'rejected')) {
        setError('No fue posible cargar toda la información. Verifica la conexión con el servidor.')
      }

      setCargando(false)
    }

    cargarDatos()
  }, [])

  const cambiarEstado = async (id, estado) => {
    setError('')
    setMensaje('')

    try {
      await actualizarEstadoPedido(id, estado)

      setPedidos((anteriores) =>
        anteriores.map((pedido) =>
          pedido.id === id ? { ...pedido, estado } : pedido
        )
      )

      setMensaje('El estado del pedido se actualizó correctamente.')
    } catch (error) {
      setError(error.message || 'No fue posible actualizar el pedido.')
    }
  }

  const cambiarEstadoReserva = async (id, estado) => {
    setError('')
    setMensaje('')

    try {
      await actualizarEstadoReserva(id, estado)

      setReservas((anteriores) =>
        anteriores.map((reserva) =>
          reserva.id === id ? { ...reserva, estado } : reserva
        )
      )

      setMensaje('El estado de la reserva se actualizó correctamente.')
    } catch (error) {
      setError(error.message || 'No fue posible actualizar la reserva.')
    }
  }

  const formatoEstado = (estado) => {
    const estados = {
      pendiente: 'Pendiente',
      preparando: 'En preparación',
      entregado: 'Entregado',
      cancelado: 'Cancelado',
      cancelada: 'Cancelada',
      confirmada: 'Confirmada',
    }

    return estados[estado] || estado || 'Sin estado'
  }

  const tarjetas = [
    {
      titulo: 'Productos',
      cantidad: productos.length,
      descripcion: 'Productos registrados',
      icono: '🥖',
    },
    {
      titulo: 'Pedidos',
      cantidad: pedidos.length,
      descripcion: 'Pedidos registrados',
      icono: '🛍️',
    },
    {
      titulo: 'Reservas',
      cantidad: reservas.length,
      descripcion: 'Reservas registradas',
      icono: '📅',
    },
  ]

  return (
    <main className="min-h-screen bg-flour">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-paper px-6 py-5">
        <Link to="/" className="font-display text-2xl font-bold text-ink">
          Miga Madre<span className="text-crust">.</span>
        </Link>

        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-soft">
            Administrador
          </span>

          <Link
            to="/"
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-flour"
          >
            Volver al sitio
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <p className="font-bold uppercase tracking-widest text-crust">
          Gestión del negocio
        </p>

        <h1 className="mt-3 font-display text-4xl font-bold text-ink">
          Panel de administración
        </h1>

        <p className="mt-3 text-soft">
          Consulta y gestiona la información de Miga Madre.
        </p>

        <div className="mt-6 space-y-3">
          {error && <Mensaje tipo="error" texto={error} />}
          {mensaje && <Mensaje tipo="exito" texto={mensaje} />}
        </div>

        {cargando ? (
          <p className="mt-10 text-center text-soft">
            Cargando información del negocio...
          </p>
        ) : (
          <>
            <section className="mt-10 grid gap-5 md:grid-cols-3">
              {tarjetas.map((item) => (
                <article
                  key={item.titulo}
                  className="rounded-2xl border border-line bg-paper p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-soft">{item.titulo}</p>
                    <span className="text-3xl">{item.icono}</span>
                  </div>

                  <p className="mt-5 font-display text-4xl font-bold text-ink">
                    {item.cantidad}
                  </p>

                  <p className="mt-2 text-sm text-soft">
                    {item.descripcion}
                  </p>
                </article>
              ))}
            </section>

            <section className="mt-10 rounded-3xl bg-paper p-6 shadow-sm">
              <h2 className="text-xl font-bold text-ink">
                Gestión de pedidos
              </h2>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-soft">
                      <th className="px-4 py-3">Pedido</th>
                      <th className="px-4 py-3">Cliente</th>
                      <th className="px-4 py-3">Total</th>
                      <th className="px-4 py-3">Estado</th>
                      <th className="px-4 py-3">Actualizar</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pedidos.map((pedido) => (
                      <tr key={pedido.id} className="border-b border-line">
                        <td className="px-4 py-4 font-bold text-ink">
                          #{pedido.id}
                        </td>
                        <td className="px-4 py-4 text-ink">
                          {pedido.usuario_nombre || pedido.usuario?.nombre || pedido.cliente?.nombre || pedido.nombre_cliente || 'Cliente'}
                        </td>
                        <td className="px-4 py-4 text-ink">
                          {pedido.total != null
                            ? Number(pedido.total).toLocaleString('es-CO', {
                                style: 'currency',
                                currency: 'COP',
                                maximumFractionDigits: 0,
                              })
                            : 'No disponible'}
                        </td>
                        <td className="px-4 py-4 text-ink">
                          {formatoEstado(pedido.estado)}
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={pedido.estado || 'pendiente'}
                            onChange={(e) => cambiarEstado(pedido.id, e.target.value)}
                            disabled={['cancelado', 'entregado'].includes(pedido.estado)}
                            className="rounded-lg border border-line bg-flour px-3 py-2 text-ink disabled:opacity-50"
                          >
                            <option value="pendiente">Pendiente</option>
                            <option value="preparando">En preparación</option>
                            <option value="entregado">Entregado</option>
                            <option value="cancelado">Cancelado</option>
                          </select>
                        </td>
                      </tr>
                    ))}

                    {pedidos.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-4 py-8 text-center text-soft">
                          Todavía no hay pedidos registrados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-10 rounded-3xl bg-paper p-6 shadow-sm">
              <h2 className="text-xl font-bold text-ink">
                Reservas registradas
              </h2>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-soft">
                      <th className="px-4 py-3">Reserva</th>
                      <th className="px-4 py-3">Cliente</th>
                      <th className="px-4 py-3">Fecha</th>
                      <th className="px-4 py-3">Hora</th>
                      <th className="px-4 py-3">Personas</th>
                      <th className="px-4 py-3">Estado</th>
                      <th className="px-4 py-3">Actualizar</th>
                    </tr>
                  </thead>

                  <tbody>
                    {reservas.map((reserva) => (
                      <tr key={reserva.id} className="border-b border-line">
                        <td className="px-4 py-4 font-bold text-ink">
                          #{reserva.id}
                        </td>
                        <td className="px-4 py-4 text-ink">
                          {reserva.usuario_nombre || `Usuario #${reserva.usuario_id}`}
                        </td>
                        <td className="px-4 py-4 text-ink">{reserva.fecha}</td>
                        <td className="px-4 py-4 text-ink">{reserva.hora}</td>
                        <td className="px-4 py-4 text-ink">
                          {reserva.num_personas}
                        </td>
                        <td className="px-4 py-4 text-ink">
                          {formatoEstado(reserva.estado)}
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={reserva.estado || 'pendiente'}
                            onChange={(e) => cambiarEstadoReserva(reserva.id, e.target.value)}
                            disabled={reserva.estado === 'cancelada'}
                            className="rounded-lg border border-line bg-flour px-3 py-2 text-ink disabled:opacity-50"
                          >
                            <option value="pendiente" disabled>Pendiente</option>
                            <option value="confirmada">Confirmada</option>
                            <option value="cancelada">Cancelada</option>
                          </select>
                        </td>
                      </tr>
                    ))}

                    {reservas.length === 0 && (
                      <tr>
                        <td colSpan="7" className="px-4 py-8 text-center text-soft">
                          Todavía no hay reservas registradas.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-10 rounded-3xl bg-paper p-6 shadow-sm">
              <h2 className="text-xl font-bold text-ink">
                Horarios del negocio
              </h2>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {horarios.map((horario) => {
                  const nombreDia = DIAS_SEMANA[horario.dia_semana] || horario.dia || `Día ${horario.dia_semana}`
                  const cerrado = horario.activo === false

                  return (
                    <div
                      key={horario.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-flour p-4"
                    >
                      <div>
                        <span className="font-semibold text-ink">
                          {nombreDia}
                        </span>
                        {horario.cupo_por_franja != null && (
                          <p className="text-xs text-soft">
                            Cupo por franja: {horario.cupo_por_franja} personas
                          </p>
                        )}
                      </div>
                      <span className={cerrado ? 'font-semibold text-crust' : 'text-soft'}>
                        {cerrado
                          ? 'Cerrado'
                          : `${String(horario.hora_apertura || '').slice(0, 5)} - ${String(horario.hora_cierre || '').slice(0, 5)}`}
                      </span>
                    </div>
                  )
                })}

                {horarios.length === 0 && (
                  <p className="text-soft">
                    No hay horarios disponibles para mostrar.
                  </p>
                )}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  )
}

export default Admin
