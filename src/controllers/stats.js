const { sequelize } = require('../config/sequelize');
const { Order, OrderItem, Product } = require('../models');

async function getStats(req, res, next) {
  try {
    const totalCommandes = await Order.count();
    const chiffreAffaires = await Order.sum('total') || 0;
    const vendu = await OrderItem.findOne({
      attributes: ['productId', [sequelize.fn('SUM', sequelize.col('quantite')), 'totalVendu']],
      group: ['productId'],
      order: [[sequelize.literal('totalVendu'), 'DESC']],
      include: [{ model: Product, as: 'product', attributes: ['id', 'nom'] }],
    });
    res.json({ totalCommandes, chiffreAffaires: Number(chiffreAffaires), produitPlusVendu: vendu || null });
  } catch (err) { next(err); }
}

module.exports = { getStats };
