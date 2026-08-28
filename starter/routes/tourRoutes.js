const express = require('express');
const fs = require('fs');
const tourController = require('./../controllers/tourController');
const Router = express.Router();
const authController = require('./../controllers/authController');
// Router.param('id', tourController.checkID);

Router.route('/top-5-cheap').get(
  tourController.aliasTopTours,
  tourController.getAllTours,
);
Router.route('/tour-stats').get(tourController.getTourStats);
Router.route('/monthly-plan/:year').get(tourController.getMonthlyPlan);
Router.route('/')
  .get(authController.protect, tourController.getAllTours)
  .post(tourController.createTour);
Router.route('/:id')
  .get(
    authController.protect,
    // authController.restrictTo('admin'),
    tourController.getTour,
  )
  .patch(
    authController.protect,
    // authController.restrictTo('admin'),
    tourController.updateTour,
  )
  .delete(
    authController.protect,
    authController.restrictTo('admin'),
    tourController.deleteTour,
  );
module.exports = Router;
