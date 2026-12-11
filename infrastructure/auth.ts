type Credentials = {
    email: string;
    password: string;
};

const correctCredentials: Credentials = {
    email: "user@mail.ru",
    password: "password123",
};

export function checkLogin(email: string, password: string, invalidEmail: boolean): string {
    if (email.trim() === "") {
        return "Введите электронную почту";
    }

    if (invalidEmail) {
        return "Некорректная электронная почта";
    }

    if (password === "") {
        return "Введите пароль";
    }

    if (email !== correctCredentials.email || password !== correctCredentials.password) {
        return "Неверная почта или пароль";
    }

    return "";
}
