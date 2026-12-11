
import { checkLogin } from "./auth";

function getElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);

    if (!element) {
        throw new Error("Элемент не найден: " + selector);
    }

    return element;
}

const form = getElement<HTMLFormElement>("#login-form");
const email = getElement<HTMLInputElement>("#email");
const password = getElement<HTMLInputElement>("#password");
const message = getElement<HTMLElement>("#message");
const remember = getElement<HTMLInputElement>("#remember");
const logout = getElement<HTMLButtonElement>("#logout");
const socialButtons = getElement<HTMLElement>("#social-buttons");
const separator = getElement<HTMLElement>("#separator");

function showMessage(text: string, success = false) {
    message.textContent = text;
    message.className = success ? "success" : "error";

    email.setAttribute(
        "aria-invalid",
        String(
            text === "Введите электронную почту" ||
                text === "Некорректная электронная почта" ||
                text === "Неверная почта или пароль",
        ),
    );

    password.setAttribute(
        "aria-invalid",
        String(
            text === "Введите пароль" ||
                text === "Неверная почта или пароль",
        ),
    );
}

function showSession(sessionEmail: string) {
    form.hidden = true;
    socialButtons.hidden = true;
    separator.hidden = true;
    logout.hidden = false;

    showMessage("Вы успешно вошли в аккаунт! " + sessionEmail, true);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const error = checkLogin(email.value, password.value, email.validity.typeMismatch);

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
