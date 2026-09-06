const express = require('express');
const Tour = require('./../models/tourModel');
const ApiFeatures = require('./../utils/apiFeatures');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');
exports.aliasTopTours = (req, res, next) => {
  req.query.limit = '5';
  req.query.sort = 'budget';
  req.query.fields = 'name,budget,description,photo';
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
      $match: { budget: { $gte: 1 } },
    },
    {
      $group: {
        _id: null,
        numTours: { $sum: 1 },
        avgBudget: { $avg: '$budget' },
        minBudget: { $min: '$budget' },
        maxBudget: { $max: '$budget' },
      },
    },
    {
      $sort: { avgBudget: 1 },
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
      $match: { budget: { $gte: 1 } }, // startDates are not available in trekkdata, so this is just a dummy pipeline
    },
  ]);
  res.status(200).json({
    status: 'success',
    data: {
      plan,
    },
  });
});
