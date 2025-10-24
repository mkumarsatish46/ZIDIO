const express = require('express');
const router = express.Router();
const likeController = require('../controllers/likeController');
const auth = require('../middlewares/auth');

router.post('/posts/:id/like', auth, likeController.toggleLike);

module.exports = router;
