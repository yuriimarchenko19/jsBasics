// 1. Створюємо об'єкт book
const book = {
  title: "Кобзар",
  author: "Тарас Шевченко",
  year: "1840"
};

// 2. Деструктуризуємо назву та автора книги
const { title, author } = book;

// 3. Виводимо деструктуризовані змінні в консоль
console.log(title);
console.log(author);
