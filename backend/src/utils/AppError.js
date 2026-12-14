class AppError extends Error {
  constructor(status, mensaje) {
    super(mensaje);
    this.name = 'AppError';
    this.status = status;
  }
}

module.exports = AppError;
