const { body } = require('express-validator');

const validerPost = [
  body('titre').trim().notEmpty().withMessage('titre requis').isLength({ min: 5 }).withMessage('titre min 5 caractères'),
  body('contenu').trim().notEmpty().withMessage('contenu requis').isLength({ min: 10 }).withMessage('contenu min 10 caractères'),
  body('user_id').optional().isInt({ min: 1 }).withMessage('user_id entier positif'),
  body('userId').optional().isInt({ min: 1 }).withMessage('userId entier positif'),
  body().custom((value) => {
    if (!value.user_id && !value.userId) throw new Error('user_id requis');
    return true;
  }),
  body('publie').optional().isBoolean().withMessage('publie doit être booléen'),
];

module.exports = { validerPost };
