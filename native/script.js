const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");
const remember = document.getElementById("remember");

const correctEmail = "user@mail.ru";
const correctPassword = "password123";

const savedEmail = localStorage.getItem("savedEmail");

if (savedEmail) {
    email.value = savedEmail;
    remember.checked = true;
}

function showMessage(text, success) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (email.value.trim() === "") {
        showMessage("Введите электронную почту", false);
    } else if (email.validity.typeMismatch) {
        showMessage("Некорректная электронная почта", false);
    } else if (password.value === "") {
    showMessage("Введите пароль", false);
    } else if (email.value === correctEmail &&
               password.value === correctPassword) {

        if (remember.checked) {
            localStorage.setItem("savedEmail", email.value);
        } else {
            localStorage.removeItem("savedEmail");
        }

        showMessage("Вы успешно вошли в аккаунт!", true);
    } else {
        showMessage("Неверная почта или пароль", false);
    }
});