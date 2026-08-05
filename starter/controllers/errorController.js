module.exports = (err, req, res, next) => {
  console.log(err.stack); //tells us exactly where and what error happened
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
};
