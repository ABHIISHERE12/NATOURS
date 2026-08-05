module.exports = catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch((err) => next(err)); //if we cannot detect error then it is sent to the global middleware
  };
};
