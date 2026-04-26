require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const routes   = require('./routes');

const app  = express();
const PORT = process.env.PORT || 4000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json());

// CORS — дозволяємо запити від клієнта (порт 3000)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin',  'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/recipes', routes);

// ── Підключення до MongoDB Atlas → запуск сервера ─────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Atlas підключено');
    app.listen(PORT, () => {
      console.log(`🚀 API запущено: http://localhost:${PORT}`);
      console.log(`📋 Ендпоінти:   http://localhost:${PORT}/api/recipes`);
    });
  })
  .catch(err => {
    console.error('❌ Помилка підключення до MongoDB:', err.message);
    process.exit(1);
  });
