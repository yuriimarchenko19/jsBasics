// Завдання 1. Створення масиву
const grades = [10, 8, 12, 7, 9, 11];

console.log("Усі оцінки студента:");
for (let i = 0; i < grades.length; i++) {
  console.log(grades[i]);
}
console.log(`Загальна кількість оцінок: ${grades.length}`);
console.log("");

// Завдання 2. Функція підрахунку середнього бала
function calculateAverage(grades) {
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }
  return sum / grades.length;
}

// Завдання 3. Функція пошуку найвищої оцінки
function findMaxGrade(grades) {
  let maxGrade = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > maxGrade) {
      maxGrade = grades[i];
    }
  }
  return maxGrade;
}

// Завдання 4. Функція підрахунку високих оцінок
function countHighGrades(grades) {
  let count = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 10) {
      count++;
    }
  }
  return count;
}

// Завдання 5. Виведення загального результату
function showResults(grades) {
  const average = calculateAverage(grades);
  const maxGrade = findMaxGrade(grades);
  const highGradesCount = countHighGrades(grades);

  console.log("===== АНАЛІЗ ОЦІНОК =====");
  console.log("");
  console.log(`Оцінки студента: ${grades.join(", ")}`);
  console.log("");
  console.log(`Кількість оцінок: ${grades.length}`);
  console.log(`Середній бал: ${average}`);
  console.log(`Найвища оцінка: ${maxGrade}`);
  console.log(`Кількість високих оцінок: ${highGradesCount}`);
  console.log("");
  console.log("=========================");
}

// Виклик головної функції
showResults(grades);
