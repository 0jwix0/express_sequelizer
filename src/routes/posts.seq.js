const router = require('express').Router();
const posts = require('../controllers/posts.sequelize');
const { validerPost } = require('../middlewares/validators/post');
const validate = require('../middlewares/validate');

router.get('/posts', posts.getAll);
router.get('/posts/:id', posts.getById);
router.post('/posts', validerPost, validate, posts.create);
router.delete('/posts/:id', posts.remove);
router.get('/users/:id/posts', posts.getUserPosts);

module.exports = router;
