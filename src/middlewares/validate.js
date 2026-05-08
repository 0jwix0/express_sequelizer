const { validationResult } = require('express-validator');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ erreurs: errors.array().map(e => ({ champ: e.path, message: e.msg })) });
  }
  next();
}

module.exports = validate;
