const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });
process.on('uncaughtException', (err) => {
  console.log('Uncaughtexception');
  console.log(err);
  process.exit(1);
}); // it brings the value of the env files which we will use in our app, os declaring it after app makes no sense , all the env variable in app would be undefined
const app = require('./app');
//saves env from our file and saves it for nodeks
// console.log(process.env);
const DB = process.env.DB.replace('<PASSWORD>', process.env.DB_PASSWORD);
mongoose.connect(DB).then(console.log('connection to DB succesfull🚀✅'));
const port = process.env.PORT || 3000;

//database schema

const server = app.listen(port, () => {
  console.log(`App running on port ${port}`); //this returns a server object
});

process.on('unhandledRejection', (err) => {
  console.log(err.name, err.message);
  console.log('Unhandled rejection , shutting down...');
  server.close(() => {
    process.exit(1);
  });
  //shuts down the whole application
});
