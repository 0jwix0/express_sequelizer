const { body } = require('express-validator');

const validerProduit = [
  body('nom').trim().notEmpty().withMessage('nom requis').isLength({ min: 2 }).withMessage('nom min 2 caractères'),
  body('description').optional().isString(),
  body('prix').notEmpty().withMessage('prix requis').isFloat({ min: 0 }).withMessage('prix positif requis'),
  body('stock').notEmpty().withMessage('stock requis').isInt({ min: 0 }).withMessage('stock entier positif requis'),
  body('categoryId').isInt({ min: 1 }).withMessage('categoryId entier positif requis'),
];

module.exports = { validerProduit };
