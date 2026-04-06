const express = require('express');
const router = express.Router();

// In-memory data store
let comments = [
    { id: 1, postId: 1, author: 'John', content: 'Great first post!', createdAt: new Date() },
    { id: 2, postId: 2, author: 'Alice', content: 'Very informative, thanks!', createdAt: new Date() },
];

// GET comments for a specific post
router.get('/:postId', (req, res) => {
    const postId = parseInt(req.params.postId);
    const postComments = comments.filter(c => c.postId === postId);
    res.json(postComments);
});

// POST a new comment to a post
router.post('/:postId', (req, res) => {
    const postId = parseInt(req.params.postId);
    const { author, content } = req.body;

    if (!author || !content) {
        return res.status(400).json({ message: 'Author and content are required' });
    }

    const newComment = {
        id: comments.length + 1,
        postId,
        author,
        content,
        createdAt: new Date(),
    };

    comments.push(newComment);
    res.status(201).json(newComment);
});

module.exports = router;
