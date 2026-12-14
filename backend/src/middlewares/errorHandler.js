const titulos = {
  400: 'Solicitud inválida',
  401: 'No autorizado',
  403: 'Acceso prohibido',
  404: 'No encontrado',
  500: 'Error interno',
};

module.exports = (err, req, res, next) => {
  // Captura cuerpos JSON malformados enviados a express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: titulos[400],
      mensaje: 'El cuerpo JSON no es válido',
    });
  }

  const status = err.status || 500;
  if (status === 500) {
    console.error(err);
  }

  return res.status(status).json({
    error: titulos[status] || 'Error',
    mensaje:
      status === 500
        ? 'Ocurrió un error inesperado en el servidor'
        : err.message,
  });
};
