# 🍳 Записник рецептів

**Домашнє завдання №8 — Mongoose + MongoDB Atlas**  
Варіант В-5: Каталог рецептів

---

## Структура проєкту

```
recipes-app/
├── api/               ← REST API (порт 4000)
│   ├── app.js         ← точка входу, mongoose.connect()
│   ├── Recipe.js      ← Mongoose Schema + Model
│   ├── routes.js      ← CRUD роутер /api/recipes
│   ├── seed.js        ← seed-скрипт (10 рецептів)
│   ├── .env.example
│   └── package.json
│
└── client/            ← Handlebars-клієнт (порт 3000)
    ├── app.js         ← Express + Handlebars + fetch()
    ├── views/
    │   ├── layouts/main.hbs
    │   └── recipes/
    │       ├── index.hbs   ← список рецептів
    │       └── form.hbs    ← форма (isNew)
    ├── public/css/style.css
    ├── .env.example
    └── package.json
```

---

## Mongoose Schema — поля рецепту

| Поле          | Тип    | Валідація                        |
|---------------|--------|----------------------------------|
| `name`        | String | required, minlength 2, maxlength 100 |
| `category`    | String | required, enum (9 категорій)     |
| `cookTime`    | Number | required, min 1, max 1440        |
| `difficulty`  | String | required, enum (Легко/Середньо/Складно) |
| `servings`    | Number | required, min 1, max 100         |
| `ingredients` | String | required, minlength 5            |
| `description` | String | необов'язковий                   |

---

## Запуск

### 1. Отримати MONGO_URI

1. Зареєструватись на [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Створити безкоштовний кластер M0
3. Database Access → Add Database User (Password auth)
4. Network Access → Add IP → `0.0.0.0/0`
5. Connect → Drivers → Node.js → скопіювати SRV-рядок

### 2. Запустити API (Термінал 1)

```bash
cd api
cp .env.example .env
# Відредагувати .env — вставити MONGO_URI
npm install
node app.js
# ✅ MongoDB Atlas підключено
# 🚀 API: http://localhost:4000
```

### 3. Заповнити базу тестовими даними (опціонально)

```bash
cd api
node seed.js
# 🌱 Успішно додано 10 рецептів
```

### 4. Запустити клієнт (Термінал 2)

```bash
cd client
cp .env.example .env
npm install
node app.js
# 🖥️ Клієнт: http://localhost:3000
```

### 5. Відкрити у браузері

```
http://localhost:3000
```

---

## API ендпоінти (порт 4000)

| Метод  | URL                     | Дія                        |
|--------|-------------------------|----------------------------|
| GET    | `/api/recipes`          | Всі рецепти                |
| GET    | `/api/recipes?search=X` | Пошук за назвою/категорією |
| GET    | `/api/recipes/:id`      | Один рецепт                |
| POST   | `/api/recipes`          | Створити                   |
| PUT    | `/api/recipes/:id`      | Оновити                    |
| DELETE | `/api/recipes/:id`      | Видалити                   |

---

## Бонуси реалізовано

- ✅ **Seed-скрипт** — `api/seed.js` — 10 рецептів через `insertMany`
- ✅ **Пошук** — `GET /api/recipes?search=...` через `$regex` + форма на клієнті
- ✅ **Mongoose middleware** — `pre('save')` хук для capitalize назви та логування

---

## Безпека

- Файл `.env` **не завантажується** на GitHub (є в `.gitignore`)
- У репозиторії лише `.env.example` з порожніми значеннями
