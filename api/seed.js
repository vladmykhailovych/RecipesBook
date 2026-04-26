/**
 * seed.js — заповнення бази даних тестовими рецептами (бонус +5 балів)
 * Запуск: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Recipe   = require('./Recipe');

const seedData = [
  {
    name: 'Борщ класичний',
    category: 'Суп',
    cookTime: 90,
    difficulty: 'Середньо',
    servings: 6,
    ingredients: 'буряк, капуста, картопля, морква, цибуля, томатна паста, часник, сметана, лавровий лист',
    description: 'Традиційний український борщ з буряком та сметаною. Подавати гарячим зі сметаною та пампушками.',
  },
  {
    name: 'Вареники з картоплею',
    category: 'Обід',
    cookTime: 60,
    difficulty: 'Середньо',
    servings: 4,
    ingredients: 'борошно, яйця, вода, картопля, цибуля, олія, сіль',
    description: 'Класичні домашні вареники з начинкою з картоплі та смаженої цибулі.',
  },
  {
    name: 'Вівсяна каша з фруктами',
    category: 'Сніданок',
    cookTime: 15,
    difficulty: 'Легко',
    servings: 2,
    ingredients: 'вівсяні пластівці, молоко, банан, яблуко, мед, кориця',
    description: 'Поживний і смачний сніданок. Фрукти додати після варіння.',
  },
  {
    name: 'Шоколадний брауні',
    category: 'Десерт',
    cookTime: 45,
    difficulty: 'Легко',
    servings: 8,
    ingredients: 'темний шоколад, вершкове масло, цукор, яйця, борошно, какао, ваніль',
    description: 'Ніжний та вологий шоколадний брауні. Подавати охолодженим або теплим з морозивом.',
  },
  {
    name: 'Цезар з куркою',
    category: 'Салат',
    cookTime: 25,
    difficulty: 'Легко',
    servings: 2,
    ingredients: 'куряче філе, листя ромен, пармезан, крутони, яйце, лимон, часник, оливкова олія, анчоуси',
    description: 'Класичний салат Цезар з хрустким курячим філе та домашнім соусом.',
  },
  {
    name: 'Крем-суп з броколі',
    category: 'Суп',
    cookTime: 35,
    difficulty: 'Легко',
    servings: 4,
    ingredients: 'броколі, цибуля, часник, картопля, вершки, курячий бульйон, мускатний горіх',
    description: 'Ніжний оксамитовий суп з броколі. Подавати зі сметаною та грінками.',
  },
  {
    name: 'Паста Карбонара',
    category: 'Обід',
    cookTime: 30,
    difficulty: 'Середньо',
    servings: 3,
    ingredients: 'спагеті, бекон/гуанчале, яйця, пармезан/пекоріно, чорний перець, сіль',
    description: 'Справжня Карбонара без вершків — лише яйця, сир та панчета.',
  },
  {
    name: 'Лимонад домашній',
    category: 'Напій',
    cookTime: 10,
    difficulty: 'Легко',
    servings: 5,
    ingredients: 'лимони, цукор, вода, м\'ята, лід',
    description: 'Освіжаючий літній лимонад з м\'ятою. Зберігати в холодильнику до 3 днів.',
  },
  {
    name: 'Гречана каша з грибами',
    category: 'Вечеря',
    cookTime: 40,
    difficulty: 'Легко',
    servings: 4,
    ingredients: 'гречана крупа, печериці, цибуля, морква, часник, олія, зелень',
    description: 'Ситна і корисна каша. Гриби обсмажити окремо і додати до готової гречки.',
  },
  {
    name: 'Тірамісу',
    category: 'Десерт',
    cookTime: 30,
    difficulty: 'Середньо',
    servings: 6,
    ingredients: 'савоярді, маскарпоне, яйця, цукор, еспресо, ром/амаретто, какао',
    description: 'Класичний італійський десерт. Охолоджувати мінімум 4 години перед подачею.',
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Atlas підключено');

    // Очищаємо колекцію перед заповненням
    await Recipe.deleteMany({});
    console.log('🗑️  Стару колекцію очищено');

    // Вставляємо всі рецепти
    const inserted = await Recipe.insertMany(seedData);
    console.log(`🌱 Успішно додано ${inserted.length} рецептів`);

    await mongoose.disconnect();
    console.log('🔌 З\'єднання закрито');
  } catch (err) {
    console.error('❌ Помилка seed:', err.message);
    process.exit(1);
  }
}

seed();
