
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import ProductCard from './ProductCard'

const productos = [
  { id: 1, nombre: 'Hogaza de masa madre', categoria: 'Panes', precio: 18000, descripcion: 'Pan artesanal de fermentación lenta, con corteza crujiente.', destacado: true },
  { id: 2, nombre: 'Baguette', categoria: 'Panes', precio: 7500, descripcion: 'Pan francés de corteza dorada y miga aireada.' },
  { id: 3, nombre: 'Pan de centeno y semillas', categoria: 'Panes', precio: 16000, descripcion: 'Elaborado con centeno y una mezcla de semillas.' },
  { id: 4, nombre: 'Focaccia', categoria: 'Panes', precio: 9000, descripcion: 'Pan italiano con aceite de oliva y hierbas.' },
  { id: 5, nombre: 'Pandebono', categoria: 'Panes', precio: 3000, descripcion: 'Tradicional, suave por dentro y doradito por fuera.' },
  { id: 6, nombre: 'Almojábana', categoria: 'Panes', precio: 3200, descripcion: 'Preparada con queso y una textura esponjosa.' },
  { id: 7, nombre: 'Mogolla integral', categoria: 'Panes', precio: 2500, descripcion: 'Una opción sencilla y deliciosa para acompañar.' },
  { id: 8, nombre: 'Rollo de canela', categoria: 'Dulces', precio: 8500, descripcion: 'Masa suave con canela y un toque dulce.' },
  { id: 9, nombre: 'Croissant', categoria: 'Dulces', precio: 7000, descripcion: 'Hojaldre artesanal, dorado y delicado.' },
  { id: 10, nombre: 'Roscón', categoria: 'Dulces', precio: 4500, descripcion: 'Un clásico de nuestra panadería.' },
  { id: 11, nombre: 'Galleta de avena y panela', categoria: 'Dulces', precio: 4000, descripcion: 'Crujiente, casera y llena de sabor.' },
  { id: 12, nombre: 'Torta de naranja', categoria: 'Dulces', precio: 7500, descripcion: 'Suave, aromática y preparada con naranja.' },
  { id: 13, nombre: 'Tinto', categoria: 'Café y bebidas', precio: 3000, descripcion: 'Café colombiano para cualquier momento.' },
  { id: 14, nombre: 'Espresso', categoria: 'Café y bebidas', precio: 5000, descripcion: 'Intenso, corto y aromático.' },
  { id: 15, nombre: 'Capuchino', categoria: 'Café y bebidas', precio: 7500, descripcion: 'Espresso con leche cremosa.' },
  { id: 16, nombre: 'V60', categoria: 'Café y bebidas', precio: 9000, descripcion: 'Café filtrado para disfrutar sus notas.' },
  { id: 17, nombre: 'Chocolate', categoria: 'Café y bebidas', precio: 9500, descripcion: 'Bebida caliente, cremosa y reconfortante.' },
  { id: 18, nombre: 'Aromática', categoria: 'Café y bebidas', precio: 5500, descripcion: 'Infusión caliente y natural.' },
  { id: 19, nombre: 'Tostada de aguacate', categoria: 'Desayunos', precio: 16000, descripcion: 'Pan artesanal acompañado de aguacate.' },
  { id: 20, nombre: 'Huevos pericos', categoria: 'Desayunos', precio: 17000, descripcion: 'Huevos preparados con tomate y cebolla.' },
  { id: 21, nombre: 'Combo madrugador', categoria: 'Desayunos', precio: 5500, descripcion: 'Una opción para comenzar bien el día.' },
]

const categorias = ['Todo', 'Panes', 'Dulces', 'Café y bebidas', 'Desayunos']

function Menu() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todo')
  const [busqueda, setBusqueda] = useState('')
  const { agregarAlCarrito } = useCart()

  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaActiva === 'Todo' || producto.categoria === categoriaActiva

    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase())

    return coincideCategoria && coincideBusqueda
  })

  return (
    <section id="carta" className="bg-flour px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-crust">
            Hecho con paciencia
          </p>

          <h2 className="mt-3 font-display text-4xl font-bold">
            Nuestra carta
          </h2>

          <p className="mt-4 text-soft">
            Descubre los sabores que preparamos para ti.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              type="button"
              onClick={() => setCategoriaActiva(categoria)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                categoriaActiva === categoria
                  ? 'bg-ink text-white'
                  : 'border border-line bg-paper text-ink hover:border-crust'
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-md">
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar un producto..."
            className="w-full rounded-xl border border-line bg-paper px-5 py-4 outline-none focus:border-crust"
          />
        </div>

        <p className="mt-8 text-sm text-soft">
          {productosFiltrados.length} productos disponibles
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {productosFiltrados.map((producto) => (
            <ProductCard
              key={producto.id}
              producto={producto}
              onAgregar={agregarAlCarrito}
            />
          ))}
        </div>

        {productosFiltrados.length === 0 && (
          <p className="py-12 text-center text-soft">
            No encontramos productos con esa búsqueda.
          </p>
        )}
      </div>
    </section>
  )
}

export default Menu
