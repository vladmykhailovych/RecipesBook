require('dotenv').config();
const express    = require('express');
const { engine } = require('express-handlebars');
const fetch      = require('node-fetch');
const path       = require('path');

const app    = express();
const PORT   = process.env.PORT  || 3000;
const API    = process.env.API_URL || 'http://localhost:4000';

// ── Handlebars ────────────────────────────────────────────────────────────────
app.engine(
  'hbs',
  engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    // Реєструємо helpers
    helpers: {
      eq: (a, b) => a === b,           // порівняння у шаблонах
      formatDate: (date) => {           // форматування дати
        if (!date) return '';
        return new Date(date).toLocaleDateString('uk-UA');
      },
      difficultyClass: (diff) => {      // CSS-клас для складності
        const map = { 'Легко': 'easy', 'Середньо': 'medium', 'Складно': 'hard' };
        return map[diff] || '';
      },
    },
  })
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true })); // парсинг HTML-форм
app.use(express.static(path.join(__dirname, 'public')));

// ── Helpers ───────────────────────────────────────────────────────────────────

// Загальна функція fetch до API з обробкою помилок
async function apiFetch(url, options = {}) {
  const res  = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Помилка API');
  return data;
}

// ── Routes ────────────────────────────────────────────────────────────────────

// GET /recipes — список усіх рецептів
app.get('/recipes', async (req, res) => {
  try {
    const search  = req.query.search || '';
    const url     = search
      ? `${API}/api/recipes?search=${encodeURIComponent(search)}`
      : `${API}/api/recipes`;
    const recipes = await apiFetch(url);
    res.render('recipes/index', {
      title:   'Усі рецепти',
      recipes,
      search,
      success: req.query.success || null,
      empty:   recipes.length === 0,
    });
  } catch (err) {
    res.render('recipes/index', { title: 'Усі рецепти', recipes: [], error: err.message, empty: true });
  }
});

// GET /recipes/new — форма для створення
app.get('/recipes/new', (req, res) => {
  res.render('recipes/form', {
    title:  'Новий рецепт',
    isNew:  true,
    entity: {},
  });
});

// POST /recipes — створити новий рецепт
app.post('/recipes', async (req, res) => {
  try {
    await apiFetch(`${API}/api/recipes`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(req.body),
    });
    res.redirect('/recipes?success=Рецепт успішно додано!');
  } catch (err) {
    res.render('recipes/form', {
      title:  'Новий рецепт',
      isNew:  true,
      entity: req.body,
      error:  err.message,
    });
  }
});

// GET /recipes/:id/edit — форма для редагування
app.get('/recipes/:id/edit', async (req, res) => {
  try {
    const entity = await apiFetch(`${API}/api/recipes/${req.params.id}`);
    res.render('recipes/form', {
      title:  'Редагування рецепту',
      isNew:  false,
      entity,
    });
  } catch (err) {
    res.redirect('/recipes?error=' + encodeURIComponent(err.message));
  }
});

// POST /recipes/:id/update — оновити рецепт (HTML-форми не підтримують PUT)
app.post('/recipes/:id/update', async (req, res) => {
  try {
    await apiFetch(`${API}/api/recipes/${req.params.id}`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(req.body),
    });
    res.redirect('/recipes?success=Рецепт успішно оновлено!');
  } catch (err) {
    // Отримати поточні дані, щоб заповнити форму
    let entity = req.body;
    try { entity = { ...entity, _id: req.params.id }; } catch (_) {}
    res.render('recipes/form', {
      title:  'Редагування рецепту',
      isNew:  false,
      entity,
      error:  err.message,
    });
  }
});

// POST /recipes/:id/delete — видалити рецепт
app.post('/recipes/:id/delete', async (req, res) => {
  try {
    await apiFetch(`${API}/api/recipes/${req.params.id}`, { method: 'DELETE' });
    res.redirect('/recipes?success=Рецепт успішно видалено!');
  } catch (err) {
    res.redirect('/recipes?error=' + encodeURIComponent(err.message));
  }
});

// ── Redirect з кореня ─────────────────────────────────────────────────────────
app.get('/', (req, res) => res.redirect('/recipes'));

// ── Запуск ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🖥️  Клієнт запущено: http://localhost:${PORT}`);
});
