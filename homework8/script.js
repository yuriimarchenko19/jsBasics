const mainHeading = document.getElementById("mainHeading");
const changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", () => {
  mainHeading.textContent = "Текст заголовка успішно змінено!";
  mainHeading.style.color = "#2563eb";
  mainHeading.style.fontSize = "32px";
});

const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const resultMessage = document.getElementById("resultMessage");

greetBtn.addEventListener("click", () => {
  const userName = nameInput.value.trim();

  if (userName === "") {
    resultMessage.textContent = "Помилка: будь ласка, введіть ваше ім'я!";
    resultMessage.style.color = "#dc2626";
  } else {
    resultMessage.textContent = `Привіт, ${userName}!`;
    resultMessage.style.color = "#16a34a";
  }
});

clearBtn.addEventListener("click", () => {
  nameInput.value = "";
  resultMessage.textContent = "";
});
