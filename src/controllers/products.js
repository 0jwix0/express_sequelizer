const { Op } = require('sequelize');
const { Product, Category, OrderItem } = require('../models');

async function getAll(req, res, next) {
  try {
    const { category, minPrice, maxPrice, page = 1 } = req.query;
    const where = {};
    if (category) where.categoryId = category;
    if (minPrice || maxPrice) where.prix = {};
    if (minPrice) where.prix[Op.gte] = minPrice;
    if (maxPrice) where.prix[Op.lte] = maxPrice;

    const limit = 10;
    const offset = (Number(page) - 1) * limit;
    const result = await Product.findAndCountAll({
      where,
      include: [{ model: Category, as: 'category' }],
      limit,
      offset,
      order: [['id', 'DESC']],
    });
    res.json({ page: Number(page), total: result.count, data: result.rows });
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id, { include: [{ model: Category, as: 'category' }] });
    if (!product) return res.status(404).json({ erreur: 'Produit introuvable' });
    res.json(product);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const category = await Category.findByPk(req.body.categoryId);
    if (!category) return res.status(400).json({ erreur: 'categoryId invalide' });
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ erreur: 'Produit introuvable' });
    if (req.body.categoryId) {
      const category = await Category.findByPk(req.body.categoryId);
      if (!category) return res.status(400).json({ erreur: 'categoryId invalide' });
    }
    await product.update(req.body);
    res.json(product);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ erreur: 'Produit introuvable' });
    const count = await OrderItem.count({ where: { productId: product.id } });
    if (count > 0) return res.status(409).json({ erreur: 'Impossible de supprimer un produit déjà commandé' });
    await product.destroy();
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = { getAll, getById, create, update, remove };
