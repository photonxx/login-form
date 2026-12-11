const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");
const remember = document.getElementById("remember");
const logout = document.getElementById("logout");
const socialButtons = document.getElementById("social-buttons");
const separator = document.getElementById("separator");

const correctEmail = "user@mail.ru";
const correctPassword = "password123";

function checkLogin(emailValue, passwordValue, invalidEmail) {
    if (emailValue.trim() === "") {
        return "Введите электронную почту";
    }

    if (invalidEmail) {
        return "Некорректная электронная почта";
    }

    if (passwordValue === "") {
        return "Введите пароль";
    }

    if (emailValue !== correctEmail || passwordValue !== correctPassword) {
        return "Неверная почта или пароль";
    }

    return "";
}

function showMessage(text, success = false) {
    message.textContent = text;
    message.className = success ? "success" : "error";

    email.setAttribute("aria-invalid", String(
        text === "Введите электронную почту" ||
        text === "Некорректная электронная почта" ||
        text === "Неверная почта или пароль"
    ));

    password.setAttribute("aria-invalid", String(
        text === "Введите пароль" ||
        text === "Неверная почта или пароль"
    ));
}

function showSession(sessionEmail) {
    form.hidden = true;
    socialButtons.hidden = true;
    separator.hidden = true;
    logout.hidden = false;

    showMessage("Вы успешно вошли в аккаунт! " + sessionEmail, true);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const error = checkLogin(
        email.value,
        password.value,
        email.validity.typeMismatch
    );

    if (error) {
        showMessage(error);
        return;
    }

    localStorage.removeItem("demoSession");

    if (remember.checked) {
        localStorage.setItem("demoSession", email.value);
    }

    showSession(email.value);
    password.value = "";
    logout.focus();
});

logout.addEventListener("click", () => {
    localStorage.removeItem("demoSession");

    form.hidden = false;
    socialButtons.hidden = false;
    separator.hidden = false;
    logout.hidden = true;

    form.reset();
    showMessage("");
    email.focus();
});

socialButtons.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
        showMessage("Вход через социальные сети пока недоступен");
    });
});

const savedSession = localStorage.getItem("demoSession");

if (savedSession) {
    showSession(savedSession);
}