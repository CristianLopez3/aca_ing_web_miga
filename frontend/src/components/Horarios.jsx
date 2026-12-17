const horarios = [
  { dia: 'Lunes', hora: 'Cerrado', cerrado: true },
  { dia: 'Martes', hora: '6:30 a. m. – 7:00 p. m.' },
  { dia: 'Miércoles', hora: '6:30 a. m. – 7:00 p. m.' },
  { dia: 'Jueves', hora: '6:30 a. m. – 7:00 p. m.' },
  { dia: 'Viernes', hora: '6:30 a. m. – 7:00 p. m.' },
  { dia: 'Sábado', hora: '7:00 a. m. – 8:00 p. m.' },
  { dia: 'Domingo', hora: '7:00 a. m. – 3:00 p. m.' },
]

function Horarios() {
  return (
    <section id="horario" className="bg-ink px-6 py-20 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <p className="font-bold uppercase tracking-widest text-crumb">
            Ven a visitarnos
          </p>

          <h2 className="mt-3 font-display text-4xl font-bold">
            El tiempo sabe mejor con pan recién hecho.
          </h2>

          <p className="mt-5 leading-relaxed text-white/70">
            Te esperamos para compartir un buen café y el sabor de nuestra
            panadería artesanal.
          </p>

          <div className="mt-10 rounded-2xl border border-white/20 p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-crumb">
              Próximos horneados
            </p>

            <div className="mt-5 flex flex-wrap gap-4">
              {['6:30 a. m.', '11:00 a. m.', '4:00 p. m.'].map((hora) => (
                <div key={hora} className="rounded-xl bg-white/10 px-5 py-4">
                  <span className="text-xl font-bold">{hora}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm text-white/60">
              Horarios de referencia para disfrutar el pan recién horneado.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-7 text-ink">
          <h3 className="font-display text-2xl font-bold">
            Nuestros horarios
          </h3>

          <p className="mt-2 text-sm text-soft">
            Estamos aquí para recibirte.
          </p>

          <div className="mt-6 divide-y divide-line">
            {horarios.map((item) => (
              <div
                key={item.dia}
                className="flex items-center justify-between gap-4 py-4"
              >
                <span className="font-semibold">{item.dia}</span>

                <span className={item.cerrado ? 'text-crust font-semibold' : 'text-soft'}>
                  {item.hora}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 rounded-xl bg-flour p-4 text-sm text-soft">
            Recuerda que los lunes descansamos para preparar todo con amor.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Horarios