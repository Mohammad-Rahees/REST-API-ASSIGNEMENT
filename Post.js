const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
});

module.exports = mongoose.model('Post', postSchema);

// This file defines the Mongoose schema and model for a Post, representing the structure of post documents in the MongoDB database.