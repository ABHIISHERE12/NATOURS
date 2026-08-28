const AppError = require('./../utils/appError');

const handleCastErrorDB = (err) => {
  const mesage = `invalid ${err.path}:${err.value}.`;
  return new AppError(message, 400);
};
const handleDuplicateFieldsDB = (err) => {
  const message = `Duplicate field value. PLease use another value!`;
};
const handleValidationErrorDB = (err) => {
  const message = `Invalid Input data`;
  return new AppError(message, 400);
};

const handleJWTExpiredError = (err) =>
  new AppError('Your token has expired ! Please log in again ', 401);
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    stack: err.stack,
    error: err,
  });
};
const handleJWTError = (err) => new AppError('Invalid token', 401);
const sendErrorProd = (err, res) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    //log error to console
    console.error('ERROR', err);

    res.status(500).json({
      status: 'failed',
      message: 'Something went wrong',
    });
  }
};

module.exports = (err, req, res, next) => {
  console.log(err.stack); //tells us exactly where and what error happened
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else if (process.env.NODE_ENV === 'production') {
    let error = { ...err };

    if (err.name === 'CastError') error = handleCastErrorDB(error);
    if (error.code === 11000) error = handleDuplicateFieldsDB(error);
    if (error.name === 'ValidationError')
      error = handleValidationErrorDb(error);
    if (error.name === 'JsonWebTokenError') error = HandleJWTError(error);
    if (error.name === 'JWTExpiredError') error = HandleJWTExpiredError(error);
    sendErrorProd(error, res);
  }
};
