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

const savedEmail = localStorage.getItem("savedEmail");

if (savedEmail) {
    email.value = savedEmail;
    remember.checked = true;
}

function showMessage(text: string, success: boolean) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const error = checkLogin(email.value, password.value, email.validity.typeMismatch);

    if (error) {
        showMessage(error, false);
        return;
    }

    if (remember.checked) {
        localStorage.setItem("savedEmail", email.value);
    } else {
        localStorage.removeItem("savedEmail");
    }

    showMessage("Вы успешно вошли в аккаунт!", true);
});
