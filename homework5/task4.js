const person = {
  firstName: "Олена",
  lastName: "Петрова",
  age: 25
};
person.email = "olena.petrova@example.com";
delete person.age;
console.log(person);
