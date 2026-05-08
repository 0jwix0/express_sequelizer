const { Category } = require('../models');

async function getAll(req, res, next) {
  try { res.json(await Category.findAll({ order: [['id', 'DESC']] })); }
  catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const category = await Category.create({ nom: req.body.nom, description: req.body.description });
    res.status(201).json(category);
  } catch (err) { next(err); }
}

module.exports = { getAll, create };
