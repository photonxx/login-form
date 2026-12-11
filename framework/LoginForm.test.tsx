import { afterEach, describe, test, expect } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { LoginForm } from "./LoginForm";

afterEach(() => {
    cleanup();
    localStorage.clear();
});

function fillForm(email: string, password: string) {
    fireEvent.change(screen.getByLabelText("Электронная почта"), {
        target: { value: email },
    });

    fireEvent.change(screen.getByLabelText("Пароль"), {
        target: { value: password },
    });
}

function submitForm() {
    fireEvent.click(screen.getByRole("button", { name: "Войти" }));
}

describe("Форма авторизации", () => {
    test("Отображение формы", () => {
        render(<LoginForm />);

        expect(screen.getByLabelText("Электронная почта")).toBeTruthy();
        expect(screen.getByLabelText("Пароль")).toBeTruthy();
        expect(screen.getByRole("checkbox")).toBeTruthy();
    });

    test("Отправка пустой формы", () => {
        render(<LoginForm />);
        submitForm();

        expect(screen.getByText("Введите электронную почту")).toBeTruthy();
    });

    test.each(["user", "пользователь@mail.ru"])("Некорректная почта: %s", (email) => {
        render(<LoginForm />);
        fillForm(email, "password123");
        submitForm();

        expect(screen.getByText("Некорректная электронная почта")).toBeTruthy();

        expect(screen.getByLabelText("Электронная почта").getAttribute("aria-invalid")).toBe(
            "true",
        );
    });

    test("Пустой пароль", () => {
        render(<LoginForm />);
        fillForm("user@mail.ru", "");
        submitForm();

        expect(screen.getByText("Введите пароль")).toBeTruthy();
    });

    test("Неверный пароль", () => {
        render(<LoginForm />);
        fillForm("user@mail.ru", "wrong");
        submitForm();

        expect(screen.getByText("Неверная почта или пароль")).toBeTruthy();
    });

    test("Вход без сохранения сессии", () => {
        const { unmount } = render(<LoginForm />);

        fillForm("user@mail.ru", "password123");
        submitForm();

        expect(screen.getByText(/Вы успешно вошли в аккаунт/)).toBeTruthy();
        expect(localStorage.getItem("demoSession")).toBeNull();

        unmount();
        render(<LoginForm />);

        expect(screen.getByRole("button", { name: "Войти" })).toBeTruthy();
    });

    test("Вход с сохранением сессии", () => {
        const { unmount } = render(<LoginForm />);

        fillForm("user@mail.ru", "password123");
        fireEvent.click(screen.getByRole("checkbox"));
        submitForm();

        expect(localStorage.getItem("demoSession")).toBe("user@mail.ru");

        unmount();
        render(<LoginForm />);

        expect(screen.getByText(/Вы успешно вошли в аккаунт/)).toBeTruthy();
    });

    test("Выход из аккаунта", () => {
        localStorage.setItem("demoSession", "user@mail.ru");

        render(<LoginForm />);

        fireEvent.click(screen.getByRole("button", { name: "Выйти" }));

        expect(localStorage.getItem("demoSession")).toBeNull();

        expect(screen.getByRole("button", { name: "Войти" })).toBeTruthy();

        expect(document.activeElement).toBe(screen.getByLabelText("Электронная почта"));
    });

    test("Вход через социальные сети", () => {
        render(<LoginForm />);

        fireEvent.click(screen.getByText("Войти через Google"));

        expect(screen.getByText("Вход через социальные сети пока недоступен")).toBeTruthy();
    });
});
