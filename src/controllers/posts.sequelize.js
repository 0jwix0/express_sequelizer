const { Post, User, Comment } = require('../models');

async function getAll(req, res, next) {
  try {
    const posts = await Post.findAll({
      where: { publie: true },
      include: [{ model: User, as: 'user', attributes: ['nom'] }],
      order: [['created_at', 'DESC']],
    });
    res.json(posts);
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: ['nom'] },
        { model: Comment, as: 'commentaires', include: [{ model: User, as: 'user', attributes: ['nom'] }] },
      ],
    });
    if (!post) return res.status(404).json({ erreur: 'Post introuvable' });
    res.json(post);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const { titre, contenu, publie = false } = req.body;
    const userId = req.body.user_id || req.body.userId;
    const post = await Post.create({ titre, contenu, publie, userId });
    res.status(201).json(post);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ erreur: 'Post introuvable' });

    const count = await Comment.count({ where: { postId: post.id } });
    if (count > 0) return res.status(409).json({ erreur: 'Impossible de supprimer un post avec des commentaires' });

    await post.destroy();
    res.status(204).send();
  } catch (err) { next(err); }
}

async function getUserPosts(req, res, next) {
  try {
    const posts = await Post.findAll({ where: { userId: req.params.id }, order: [['created_at', 'DESC']] });
    res.json(posts);
  } catch (err) { next(err); }
}

module.exports = { getAll, getById, create, remove, getUserPosts };
