require('dotenv').config();
const express = require('express');
const { sequelize, connectSequelize } = require('./config/sequelize');
require('./models');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'TP Express + Sequelize API' }));
app.use('/raw', require('./routes/posts.raw'));
app.use('/seq', require('./routes/posts.seq'));
app.use('/categories', require('./routes/categories'));
app.use('/products', require('./routes/products'));
app.use('/orders', require('./routes/orders'));
app.get('/stats', require('./controllers/stats').getStats);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

async function start() {
  await connectSequelize();
  await sequelize.sync({ alter: true });
  app.listen(PORT, () => console.log(`Serveur lancé: http://localhost:${PORT}`));
}

start().catch((err) => {
  console.error('Erreur démarrage:', err);
  process.exit(1);
});
