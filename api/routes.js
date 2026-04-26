const express = require('express');
const router  = express.Router();
const Recipe  = require('./Recipe');

// ── GET /api/recipes — список усіх рецептів (сортування: новіші першими) ──────
router.get('/', async (req, res) => {
  try {
    // Бонус: пошук через query ?search=...
    const filter = {};
    if (req.query.search) {
      const regex = new RegExp(req.query.search, 'i'); // регістронезалежний пошук
      filter.$or = [{ name: regex }, { category: regex }, { ingredients: regex }];
    }

    const recipes = await Recipe.find(filter).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/recipes/:id — один рецепт за MongoDB ObjectId ───────────────────
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Рецепт не знайдено' });
    res.json(recipe);
  } catch (err) {
    // Некоректний формат ObjectId
    if (err.name === 'CastError') return res.status(404).json({ message: 'Рецепт не знайдено' });
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/recipes — створити новий рецепт ─────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    const saved  = await recipe.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.name === 'ValidationError') {
      // Збираємо всі повідомлення валідації в один рядок
      const message = Object.values(err.errors).map(e => e.message).join('; ');
      return res.status(400).json({ message });
    }
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/recipes/:id — оновити рецепт ────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // повертає оновлений документ + валідація
    );
    if (!recipe) return res.status(404).json({ message: 'Рецепт не знайдено' });
    res.json(recipe);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors).map(e => e.message).join('; ');
      return res.status(400).json({ message });
    }
    if (err.name === 'CastError') return res.status(404).json({ message: 'Рецепт не знайдено' });
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/recipes/:id — видалити рецепт ────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Рецепт не знайдено' });
    res.json({ message: 'Рецепт успішно видалено', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') return res.status(404).json({ message: 'Рецепт не знайдено' });
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
