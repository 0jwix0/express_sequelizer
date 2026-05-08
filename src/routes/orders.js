const router = require('express').Router();
const ctrl = require('../controllers/orders');
const { validerCommande } = require('../middlewares/validators/order');
const validate = require('../middlewares/validate');

router.post('/', validerCommande, validate, ctrl.create);
router.get('/:id', ctrl.getById);
router.patch('/:id/status', ctrl.patchStatus);

module.exports = router;
