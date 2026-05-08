const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/sequelize');

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(120), allowNull: false, unique: true },
  description: { type: DataTypes.TEXT },
}, { tableName: 'categories' });

module.exports = Category;
