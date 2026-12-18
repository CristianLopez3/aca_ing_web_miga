
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { crearPedido } from '../services/pedidosService'
import Mensaje from '../components/Mensaje'

function Pedidos() {
  const {
    items,
    eliminarDelCarrito,
    actualizarCantidad,
    vaciarCarrito,
    total,
  } = useCart()

  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')
  const [pedidoCreado, setPedidoCreado] = useState(null)

  const formatoPrecio = (precio) =>
    Number(precio).toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    })

  const confirmarPedido = async () => {
    if (items.length === 0) return

    setCargando(true)
    setError('')
    setExito('')
    setPedidoCreado(null)

    try {
      const productos = items.map((producto) => ({
        producto_id: producto.id,
        cantidad: producto.cantidad,
      }))

      const respuesta = await crearPedido(productos)

      setPedidoCreado(respuesta.id)
      setExito('¡Tu pedido fue registrado correctamente!')
      vaciarCarrito()
    } catch (error) {
      setError(error.message || 'No fue posible registrar tu pedido.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="min-h-screen bg-flour px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mt-12">
          <p className="font-bold uppercase tracking-widest text-crust">
            Tu compra
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold text-ink">
            Mi pedido
          </h1>

          <p className="mt-3 text-soft">
            Revisa los productos que has seleccionado.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {error && <Mensaje tipo="error" texto={error} />}
          {exito && <Mensaje tipo="exito" texto={exito} />}
          {pedidoCreado && (
            <p className="text-sm font-semibold text-soft">
              Número de pedido: {pedidoCreado}
            </p>
          )}
        </div>

        <section className="mt-8 rounded-3xl bg-paper p-6 shadow-sm">
          <h2 className="text-xl font-bold text-ink">
            Productos seleccionados
          </h2>

          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-5xl">🛒</p>

              <h3 className="mt-4 text-xl font-bold text-ink">
                {exito ? '¡Gracias por tu compra!' : 'Tu carrito está vacío'}
              </h3>

              <p className="mt-2 text-soft">
                {exito
                  ? 'Estamos preparando tu pedido.'
                  : '¡Anímate a descubrir nuestros productos!'}
              </p>

              <Link
                to="/menu"
                className="mt-6 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-crust"
              >
                Ir al menú
              </Link>
            </div>
          ) : (
            <>
              <div className="mt-6 space-y-5">
                {items.map((producto) => (
                  <article
                    key={producto.id}
                    className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-ink">
                        {producto.nombre}
                      </h3>

                      <p className="mt-1 text-sm text-soft">
                        Precio unitario: {formatoPrecio(producto.precio)}
                      </p>

                      <button
                        type="button"
                        onClick={() => eliminarDelCarrito(producto.id)}
                        className="mt-2 text-sm font-semibold text-crust hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          actualizarCantidad(
                            producto.id,
                            producto.cantidad - 1
                          )
                        }
                        disabled={producto.cantidad === 1}
                        className="h-9 w-9 rounded-full border border-line font-bold disabled:opacity-40"
                        aria-label="Disminuir cantidad"
                      >
                        −
                      </button>

                      <span className="font-semibold">
                        {producto.cantidad}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          actualizarCantidad(
                            producto.id,
                            producto.cantidad + 1
                          )
                        }
                        className="h-9 w-9 rounded-full border border-line font-bold"
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>

                    <p className="w-full text-right font-bold text-crust sm:w-auto">
                      {formatoPrecio(producto.precio * producto.cantidad)}
                    </p>
                  </article>
                ))}
              </div>

              <button
                type="button"
                onClick={vaciarCarrito}
                className="mt-5 text-sm font-semibold text-crust hover:underline"
              >
                Vaciar carrito
              </button>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-6">
                <span className="text-lg font-bold text-ink">
                  Total
                </span>

                <span className="text-2xl font-bold text-crust">
                  {formatoPrecio(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={confirmarPedido}
                disabled={cargando}
                className="mt-8 w-full rounded-full bg-ink py-4 font-semibold text-white transition hover:bg-crust disabled:opacity-50"
              >
                {cargando ? 'Registrando pedido...' : 'Confirmar pedido'}
              </button>
            </>
          )}
        </section>

        <Link
          to="/menu"
          className="mt-6 inline-block font-semibold text-crust hover:underline"
        >
          ← Seguir comprando
        </Link>
      </div>
    </main>
  )
}

export default Pedidos
