
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerProductoPorId } from '../services/productosService'
import { useCart } from '../context/CartContext'
import Mensaje from '../components/Mensaje'

function ProductoDetalle() {
  const { id } = useParams()
  const { agregarAlCarrito } = useCart()

  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarProducto() {
      setCargando(true)
      setError('')
      setProducto(null)

      try {
        const resultado = await obtenerProductoPorId(id)

        if (activo) {
          if (!resultado) {
            setError('No encontramos el producto solicitado.')
          } else {
            setProducto(resultado)
          }
        }
      } catch (error) {
        if (activo) {
          setError(error.message || 'No fue posible cargar el producto.')
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarProducto()

    return () => {
      activo = false
    }
  }, [id])

  const formatoPrecio = (precio) =>
    Number(precio).toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    })

  const emojiCategoria = (categoria) => {
    if (categoria === 'Panes') return '🥖'
    if (categoria === 'Dulces') return '🥐'
    if (categoria === 'Café y bebidas') return '☕'
    if (categoria === 'Desayunos') return '🍳'
    return '🍞'
  }

  const handleAgregar = () => {
    agregarAlCarrito({
      ...producto,
      precio: Number(producto.precio),
    })
    setMensaje('¡Producto agregado a tu carrito!')
  }

  if (cargando) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-flour px-6">
        <p className="text-soft">Cargando producto...</p>
      </main>
    )
  }

  if (error || !producto) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-flour px-6 text-center">
        <span className="text-7xl">🥖</span>
        <h1 className="mt-6 font-display text-3xl font-bold text-ink">
          Producto no encontrado
        </h1>
        <p className="mt-3 text-soft">
          {error || 'No encontramos el producto solicitado.'}
        </p>
        <Link
          to="/menu"
          className="mt-5 font-semibold text-crust hover:underline"
        >
          Volver al menú
        </Link>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-flour px-6 py-12">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-paper shadow-lg md:grid md:grid-cols-2">
        <div className="flex min-h-80 items-center justify-center bg-crumb">
          <span className="text-9xl">
            {emojiCategoria(producto.categoria)}
          </span>
        </div>

        <div className="p-8 md:p-12">
          <Link
            to="/menu"
            className="text-sm font-semibold text-crust hover:underline"
          >
            ← Volver al menú
          </Link>

          <p className="mt-10 text-sm font-bold uppercase tracking-widest text-crust">
            {producto.categoria}
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold text-ink">
            {producto.nombre}
          </h1>

          <p className="mt-5 leading-relaxed text-soft">
            {producto.descripcion}
          </p>

          <p className="mt-8 text-3xl font-bold text-crust">
            {formatoPrecio(producto.precio)}
          </p>

          {mensaje && (
            <div className="mt-5">
              <Mensaje tipo="exito" texto={mensaje} />
            </div>
          )}

          <button
            type="button"
            onClick={handleAgregar}
            className="mt-8 w-full rounded-full bg-ink px-6 py-4 text-center font-semibold text-white transition hover:bg-crust"
          >
            + Agregar al carrito
          </button>

          <Link
            to="/pedidos"
            className="mt-3 block rounded-full border border-line px-6 py-4 text-center font-semibold text-ink transition hover:bg-flour"
          >
            Ir a mi pedido
          </Link>
        </div>
      </div>
    </main>
  )
}

export default ProductoDetalle
