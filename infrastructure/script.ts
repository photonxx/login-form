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

type Credentials = {
    email: string;
    password: string;
};

const correctCredentials: Credentials = {
    email: "user@mail.ru",
    password: "password123",
};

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

    if (email.value.trim() === "") {
        showMessage("Введите электронную почту", false);
    } else if (email.validity.typeMismatch) {
        showMessage("Некорректная электронная почта", false);
    } else if (password.value === "") {
        showMessage("Введите пароль", false);
    } else if (
        email.value === correctCredentials.email &&
        password.value === correctCredentials.password
    ) {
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
