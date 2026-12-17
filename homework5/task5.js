const users = [
  { name: "Анна", email: "anna@example.com", age: 22 },
  { name: "Іван", email: "ivan@example.com", age: 28 },
  { name: "Марія", email: "maria@example.com", age: 24 }
];

for (const { name, email, age } of users) {
  console.log(name, email, age);
}
