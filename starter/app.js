const express = require('express');
const cors = require('cors');
const app = express();
const morgan = require('morgan');
const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');

//body parser middleware
const AppError = require('./utils/appError');
const globalErrorHandler = require('./controllers/errorController'); //this will automatically select the available controller
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
//middlewares
app.use(cors());
app.use(express.json());

// app.use((req, res, next) => {
//   console.log('hello from middleware');
//   next();
// });

//Routing

//routes
// app.get('/api/v1/tours', getAllTours);
// app.get('/api/v1/tours/:id', getTour);
// app.post('/api/v1/tours', createTour);
// app.patch('/api/v1/tours/:id', updateTour);
// app.delete('/api/v1/tours/:id', deleteTour);

//mounting of routes
app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

//handling unknown routes , we write it here because we want that this executes after the http request has tried going to the all the routes and mounts and reaches this section
app.all('/{*any}', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});

//error handling middleware
app.use(globalErrorHandler);
module.exports = app;
