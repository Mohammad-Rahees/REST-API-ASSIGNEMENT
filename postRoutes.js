const express = require('express');
const router = express.Router();
const postController = require('./postController');

router.get('/getPosts', postController.getPosts);
router.post('/addPosts', postController.addPost);
router.delete('/delPosts/:id', postController.deletePost);
router.patch('/post/:id', postController.updatePost);

module.exports = router;

// This file defines the API endpoints for posts and maps each route to its corresponding controller function.