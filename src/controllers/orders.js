const { sequelize } = require('../config/sequelize');
const { Order, OrderItem, Product } = require('../models');

async function create(req, res, next) {
  const transaction = await sequelize.transaction();
  try {
    const { userId, items } = req.body;
    let total = 0;
    const checkedItems = [];

    for (const item of items) {
      const product = await Product.findByPk(item.productId, { transaction, lock: transaction.LOCK.UPDATE });
      if (!product) {
        await transaction.rollback();
        return res.status(400).json({ erreur: `Produit ${item.productId} introuvable` });
      }
      if (product.stock < item.quantite) {
        await transaction.rollback();
        return res.status(400).json({ erreur: `Stock insuffisant pour ${product.nom}. Disponible: ${product.stock}` });
      }
      const prixUnitaire = Number(product.prix);
      total += prixUnitaire * item.quantite;
      checkedItems.push({ product, quantite: item.quantite, prixUnitaire });
    }

    const order = await Order.create({ userId, total }, { transaction });

    for (const item of checkedItems) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.product.id,
        quantite: item.quantite,
        prixUnitaire: item.prixUnitaire,
      }, { transaction });
      await item.product.decrement('stock', { by: item.quantite, transaction });
    }

    await transaction.commit();
    const created = await Order.findByPk(order.id, {
      include: [{ model: OrderItem, as: 'items', include: [{ model: Product, as: 'product' }] }],
    });
    res.status(201).json(created);
  } catch (err) {
    await transaction.rollback();
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: OrderItem, as: 'items', include: [{ model: Product, as: 'product' }] }],
    });
    if (!order) return res.status(404).json({ erreur: 'Commande introuvable' });
    res.json(order);
  } catch (err) { next(err); }
}

async function patchStatus(req, res, next) {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ erreur: 'Commande introuvable' });
    const allowed = ['PENDING', 'CONFIRMED', 'SHIPPED', 'CANCELLED'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ erreur: 'Status invalide' });
    await order.update({ status: req.body.status });
    res.json(order);
  } catch (err) { next(err); }
}

module.exports = { create, getById, patchStatus };
