const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const ctrl = require('../controllers/categories');

router.get('/', ctrl.getAll);
router.post('/', [body('nom').trim().notEmpty().withMessage('nom requis')], validate, ctrl.create);

module.exports = router;
