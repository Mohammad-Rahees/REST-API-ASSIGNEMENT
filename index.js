const express = require('express');
const mongoose = require('mongoose');
const postRoutes = require('./postRoutes');

const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/postDB')
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => console.error('Connection error', err));

app.use('/', postRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// This is the main entry point of the application, responsible for setting up the Express server, connecting to MongoDB, and mounting the routes.