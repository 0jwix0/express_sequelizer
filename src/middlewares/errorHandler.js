const { UniqueConstraintError, ForeignKeyConstraintError, ValidationError } = require('sequelize');

function errorHandler(err, req, res, next) {
  console.error(err);

  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({ erreur: 'Valeur déjà utilisée', details: err.errors.map(e => e.message) });
  }
  if (err instanceof ForeignKeyConstraintError) {
    return res.status(400).json({ erreur: 'Référence invalide', details: err.message });
  }
  if (err instanceof ValidationError) {
    return res.status(400).json({ erreur: 'Erreur de validation Sequelize', details: err.errors.map(e => e.message) });
  }
  if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ erreur: 'Valeur déjà utilisée' });
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ erreur: 'Référence invalide' });

  res.status(err.status || 500).json({ erreur: err.message || 'Erreur serveur' });
}

module.exports = errorHandler;
