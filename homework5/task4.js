// 1. Створюємо об'єкт person
const person = {
  firstName: "Олена",
  lastName: "Петрова",
  age: 25
};

// 2. Додаємо властивість email
person.email = "olena.petrova@example.com";

// 3. Видаляємо властивість age
delete person.age;

// 4. Виводимо оновлений об'єкт в консоль
console.log(person);
