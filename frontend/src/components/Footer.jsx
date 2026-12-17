function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <h2 className="font-display text-3xl font-bold">
            Miga Madre<span className="text-crumb">.</span>
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Panadería de masa madre y café. Elaboramos cada producto con
            paciencia, dedicación e ingredientes honestos.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-crumb">Explora</h3>

          <nav className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <a href="/" className="hover:text-white">Inicio</a>
            <a href="#carta" className="hover:text-white">Nuestra carta</a>
            <a href="#horario" className="hover:text-white">Horarios</a>
            <a href="#ubicacion" className="hover:text-white">Cómo llegar</a>
          </nav>
        </div>

        <div>
          <h3 className="font-bold text-crumb">Encuéntranos</h3>

          <p className="mt-4 text-sm leading-relaxed text-white/70">
            La Soledad, Bogotá
            <br />
            Colombia
          </p>

          <p className="mt-4 text-sm text-white/70">
            Pan recién hecho, todos los días.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/20 pt-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Miga Madre. Proyecto académico de Ingeniería Web.
      </div>
    </footer>
  )
}

export default Footer