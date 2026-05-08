const router = require('express').Router();
const ctrl = require('../controllers/products');
const { validerProduit } = require('../middlewares/validators/product');
const validate = require('../middlewares/validate');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', validerProduit, validate, ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
