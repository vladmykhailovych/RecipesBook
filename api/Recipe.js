const mongoose = require('mongoose');

/**
 * Mongoose Schema — Рецепт
 * Поля: name, category, cookTime, difficulty, servings, ingredients, description
 * Валідація: required + min/max/minlength для ключових полів
 * timestamps: true — автоматичні createdAt та updatedAt
 */
const recipeSchema = new mongoose.Schema(
  {
    // Назва рецепту
    name: {
      type: String,
      required: [true, 'Назва рецепту є обовʼязковою'],
      trim: true,
      minlength: [2, 'Назва повинна містити мінімум 2 символи'],
      maxlength: [100, 'Назва не може перевищувати 100 символів'],
    },

    // Категорія (сніданок, обід, вечеря, десерт тощо)
    category: {
      type: String,
      required: [true, 'Категорія є обовʼязковою'],
      trim: true,
      enum: {
        values: ['Сніданок', 'Обід', 'Вечеря', 'Десерт', 'Закуска', 'Суп', 'Салат', 'Напій', 'Інше'],
        message: 'Недійсна категорія: {VALUE}',
      },
    },

    // Час приготування у хвилинах
    cookTime: {
      type: Number,
      required: [true, 'Час приготування є обовʼязковим'],
      min: [1, 'Час приготування повинен бути мінімум 1 хвилина'],
      max: [1440, 'Час приготування не може перевищувати 1440 хвилин (24 год)'],
    },

    // Складність
    difficulty: {
      type: String,
      required: [true, 'Складність є обовʼязковою'],
      enum: {
        values: ['Легко', 'Середньо', 'Складно'],
        message: 'Складність повинна бути: Легко, Середньо або Складно',
      },
    },

    // Кількість порцій
    servings: {
      type: Number,
      required: [true, 'Кількість порцій є обовʼязковою'],
      min: [1, 'Мінімальна кількість порцій — 1'],
      max: [100, 'Максимальна кількість порцій — 100'],
    },

    // Інгредієнти (текстовий перелік)
    ingredients: {
      type: String,
      required: [true, 'Інгредієнти є обовʼязковими'],
      trim: true,
      minlength: [5, 'Опишіть інгредієнти (мінімум 5 символів)'],
    },

    // Опис / спосіб приготування
    description: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true } // автоматичні createdAt та updatedAt
);

// Pre-save хук: trim назви та capitalize першої літери (бонус: middleware)
recipeSchema.pre('save', function (next) {
  if (this.name) {
    this.name = this.name.charAt(0).toUpperCase() + this.name.slice(1);
  }
  console.log(`[Mongoose] pre-save: "${this.name}" — збереження...`);
  next();
});

module.exports = mongoose.model('Recipe', recipeSchema);
