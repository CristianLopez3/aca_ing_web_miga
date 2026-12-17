
function Mensaje({ tipo = 'info', texto }) {
  const estilos = {
    exito: 'border-green-200 bg-green-50 text-green-800',
    error: 'border-red-200 bg-red-50 text-red-800',
    advertencia: 'border-yellow-200 bg-yellow-50 text-yellow-800',
    info: 'border-blue-200 bg-blue-50 text-blue-800',
  }

  if (!texto) return null

  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className={`rounded-xl border p-4 text-sm font-medium ${
        estilos[tipo] || estilos.info
      }`}
    >
      {texto}
    </div>
  )
}

export default Mensaje
