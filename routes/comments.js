const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const auth = require('../middlewares/auth');

router.get('/posts/:id/comments', commentController.getComments);
router.post('/posts/:id/comments', auth, commentController.addComment);
router.delete('/comments/:id', auth, commentController.deleteComment);

module.exports = router;
