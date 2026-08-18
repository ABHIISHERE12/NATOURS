const express = require('express');
const Tour = require('./../models/tourModel');
const ApiFeatures = require('./../utils/apiFeatures');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');
exports.aliasTopTours = (req, res, next) => {
  req.query.limit = '5';
  req.query.sort = '-ratingsAverage,price';
  req.query.fields = 'name,price,ratingsAverage,summary,difficulty';
  next();
};

exports.getAllTours = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Tour.find(), req.query)
    .filter()
    .sort()
    .limit()
    .paginate();
  const tour = await features.query;
  res.status(200).json({
    status: 'success',
    data: {
      tour,
    },
  });

  //if we request for page 2 , skip 10 results so that we ge to page 2
});

//get a specific route
exports.getTour = catchAsync(async (req, res, next) => {
  const tour = await Tour.findById(req.params.id);
  if (!tour) {
    return next(new AppError('No tour found with that ID', 404));
  }
  res.status(200).json({
    status: 'success',
    data: {
      tours: tour,
    },
  });
});

// create a route
exports.createTour = catchAsync(async (req, res, next) => {
  const newTour = await Tour.create(req.body);
  res.status(201).json({
    status: 'success',
    data: {
      tour: newTour,
    },
  });
});
//update a tour
exports.updateTour = catchAsync(async (req, res, next) => {
  const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!tour) {
    return next(new AppError('No tour found with that ID', 404));
  }
  res.status(200).json({
    status: 'success',
    data: {
      tour,
    },
  });
});

//delete a tour
exports.deleteTour = catchAsync(async (req, res, next) => {
  const tour = await Tour.findByIdAndDelete(req.params.id);
  if (!tour) {
    return next(new AppError('No tour found with that ID', 404));
  }
  res.status(204).json({
    //204 means no content to display
    status: 'success',
    data: {
      tour: 'null',
    },
  });
});

//AGGREGATION PIPELINES

//matching and grouping
exports.getTourStats = catchAsync(async (req, res, next) => {
  const stats = await Tour.aggregate([
    {
      $match: { ratingsAverage: { $gte: 4.5 } },
    },
    {
      $group: {
        _id: '$difficulty', //from here we can group our documents based on a value from our tours json file
        numTours: { $sum: 1 }, //it means for every document i see keep adding 1 to this variable
        numRating: { $sum: '$ratingsQuantity' },
        avgRating: { $avg: '$ratingsAverage' },
        avgPrice: { $avg: '$price' },
        minPrice: { $min: '$price' },
        maxPrice: { $max: '$price' },
      },
    },
    {
      $sort: { avgPrice: 1 }, //sorted by average price and 1 means in ascending order
    },
  ]);
  res.status(200).json({
    status: 'success',
    data: {
      stats,
    },
  });
});

//unwinding : based on a array, it takes all the array values and creates aggregation documents for each
//projecting: means which fields i want to show when the route endpoint is hit ,its like what are the things out of the document that should be visible to the user

//projecting and unwinding
exports.getMonthlyPlan = catchAsync(async (req, res, next) => {
  const year = req.params.year * 1;
  const plan = await Tour.aggregate([
    {
      $unwind: '$startDates', //this will make a sepeate document for each of the start dates of an object
    },
    {
      $match: {
        //filters data
        startDates: {
          //this will return all the tours between these dates
          $gte: new Date(`${year}-01-01`),
          $lte: new Date(`${year}-12-31`),
        },
      },
    },
    {
      $group: {
        //this will calculate the month as a number and and the numTourStarts will act like a count and increase by 1 for every month
        _id: { $month: '$startDates' },
        numTourStarts: {
          $sum: 1,
        },
        tours: { $push: '$name' }, //$push is a mongoDB function so whenever a new object is encountered it pushes its name to this tours array
      },
    },
    {
      $addFields: { month: '$_id' },
    },
    {
      $project: {
        _id: 0, //makes the id not appear in the document
      },
    },
    {
      $sort: { numTourStarts: -1 },
    },
    {
      $limit: 6, //can be used to limit the outputs
    },
  ]);
  res.status(200).json({
    status: 'success',
    data: {
      plan,
    },
  });
});
