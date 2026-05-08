const { body } = require('express-validator');

const validerCommande = [
  body('userId').isInt({ min: 1 }).withMessage('userId entier positif requis'),
  body('items').isArray({ min: 1 }).withMessage('items doit être un tableau non vide'),
  body('items.*.productId').isInt({ min: 1 }).withMessage('productId entier positif requis'),
  body('items.*.quantite').isInt({ min: 1 }).withMessage('quantite min 1'),
];

module.exports = { validerCommande };
