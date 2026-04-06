const express = require('express');
const healthRoutes = require('./health');
const postRoutes = require('./posts');
const commentRoutes = require('./comments');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/posts', postRoutes);
router.use('/comments', commentRoutes);

module.exports = router;
