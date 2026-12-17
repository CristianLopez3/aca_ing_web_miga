function Ubicacion() {
  const direccion = 'Carrera 24 #39-18, La Soledad, Bogotá'

  const copiarDireccion = async () => {
    try {
      await navigator.clipboard.writeText(direccion)
      alert('¡Dirección copiada!')
    } catch {
      alert('No fue posible copiar la dirección.')
    }
  }

  return (
    <section id="ubicacion" className="bg-paper px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-bold uppercase tracking-widest text-crust">
            Estamos cerca de ti
          </p>

          <h2 className="mt-3 font-display text-4xl font-bold">
            Un lugar para encontrarnos.
          </h2>

          <p className="mt-5 leading-relaxed text-soft">
            Visítanos en La Soledad, Bogotá. Te esperamos con pan artesanal,
            café recién preparado y un espacio para disfrutar sin afán.
          </p>

          <div className="mt-8 rounded-2xl border border-line p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-crust">
              Nuestra dirección
            </p>

            <p className="mt-3 font-semibold">{direccion}</p>

            <button
              type="button"
              onClick={copiarDireccion}
              className="mt-5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-crust"
            >
              Copiar dirección
            </button>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Park+Way+La+Soledad+Bogota"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block font-semibold text-crust underline underline-offset-4"
          >
            Consultar en Google Maps →
          </a>
        </div>

        <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-3xl bg-flour p-8">
          <div className="text-center">
            <span className="text-7xl">📍</span>
            <h3 className="mt-4 font-display text-2xl font-bold">
              La Soledad
            </h3>
            <p className="mt-2 text-soft">Bogotá, Colombia</p>

            <div className="mt-6 rounded-xl bg-crumb px-6 py-4">
              <p className="font-semibold text-ink">Miga Madre</p>
              <p className="mt-1 text-sm text-ink/70">
                Panadería de masa madre y café
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Ubicacion