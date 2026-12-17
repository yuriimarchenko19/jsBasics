// 1. Створюємо об'єкт car1
const car1 = {
  brand: "Toyota",
  model: "Camry",
  year: 2020
};

// 2. Створюємо об'єкт car2
const car2 = {
  brand: "Honda",
  model: "Civic",
  owner: 2022
};

// 3. Об'єднуємо властивості car1 та car2 в car3 за допомогою оператора spread (...)
const car3 = {
  ...car1,
  ...car2
};

// 4. Виводимо об'єкт car3 в консоль
console.log(car3);
