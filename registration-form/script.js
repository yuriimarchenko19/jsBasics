const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsCheckbox = document.getElementById("terms");

const togglePasswordBtn = document.getElementById("togglePassword");
const clearBtn = document.getElementById("clearBtn");
const successMessage = document.getElementById("successMessage");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const termsError = document.getElementById("termsError");

function setFieldState(input, errorElement, message) {
  if (message) {
    input.classList.remove("valid");
    input.classList.add("invalid");
    errorElement.textContent = message;
    return false;
  } else {
    input.classList.remove("invalid");
    input.classList.add("valid");
    errorElement.textContent = "";
    return true;
  }
}

function validateName() {
  const value = nameInput.value.trim();
  if (value.length < 2) {
    return setFieldState(nameInput, nameError, "Ім'я повинно містити щонайменше 2 символи");
  }
  return setFieldState(nameInput, nameError, "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) {
    return setFieldState(emailInput, emailError, "Введіть коректну адресу електронної пошти");
  }
  return setFieldState(emailInput, emailError, "");
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 6) {
    return setFieldState(passwordInput, passwordError, "Пароль повинен містити щонайменше 6 символів");
  }
  return setFieldState(passwordInput, passwordError, "");
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (value === "" || value !== passwordInput.value) {
    return setFieldState(confirmPasswordInput, confirmPasswordError, "Паролі не збігаються");
  }
  return setFieldState(confirmPasswordInput, confirmPasswordError, "");
}

function validateTerms() {
  if (!termsCheckbox.checked) {
    termsError.textContent = "Необхідно погодитися з умовами використання";
    return false;
  }
  termsError.textContent = "";
  return true;
}

nameInput.addEventListener("input", validateName);
nameInput.addEventListener("blur", validateName);

emailInput.addEventListener("input", validateEmail);
emailInput.addEventListener("blur", validateEmail);

passwordInput.addEventListener("input", () => {
  validatePassword();
  if (confirmPasswordInput.value !== "") {
    validateConfirmPassword();
  }
});
passwordInput.addEventListener("blur", validatePassword);

confirmPasswordInput.addEventListener("input", validateConfirmPassword);
confirmPasswordInput.addEventListener("blur", validateConfirmPassword);

termsCheckbox.addEventListener("change", validateTerms);

togglePasswordBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePasswordBtn.textContent = "Сховати";
  } else {
    passwordInput.type = "password";
    togglePasswordBtn.textContent = "Показати";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
    successMessage.textContent = "Форму успішно заповнено!";
  }
});

clearBtn.addEventListener("click", () => {
  form.reset();
  successMessage.textContent = "";

  const inputs = [nameInput, emailInput, passwordInput, confirmPasswordInput];
  inputs.forEach((input) => {
    input.classList.remove("valid", "invalid");
  });

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmPasswordError.textContent = "";
  termsError.textContent = "";
});
