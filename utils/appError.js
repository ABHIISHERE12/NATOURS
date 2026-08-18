class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; //all errors that we create as a client and not from the tech that we use
    Error.captureStackTrace(this, this.constructor);
  }
}
module.exports = AppError;
