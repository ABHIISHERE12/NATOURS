const express = require('express');
const userController = require('./../controllers/userController');
const authController = require('./../controllers/authController');
const Router = express.Router();
Router.post('/signUp', authController.signUp);
Router.post('/login', authController.login);

//we are keeping these routes for a system admin to then use to create any changes
Router.param('id', userController.checkID);
Router.route('/')
  .get(userController.getAllUsers)
  .post(userController.checkBody, userController.createUser);
Router.route('/:id')
  .get(userController.getUser)
  .patch(userController.updateUser)
  .delete(userController.deleteUser);
module.exports = Router;
