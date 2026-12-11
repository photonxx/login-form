import { afterEach, describe, test, expect } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { LoginForm } from "./LoginForm";

afterEach(() => {
    cleanup();
    localStorage.clear();
});

describe("Форма авторизации", () => {
    test("Отображение формы", () => {
        render(<LoginForm />);

        expect(screen.getByLabelText("Электронная почта")).toBeTruthy();
        expect(screen.getByLabelText("Пароль")).toBeTruthy();
        expect(screen.getByText("Войти")).toBeTruthy();
    });

    test("Отправка пустой формы", () => {
        render(<LoginForm />);

        fireEvent.click(screen.getByText("Войти"));

        expect(screen.getByText("Введите электронную почту")).toBeTruthy();
    });

    test("Некорректная почта", () => {
        render(<LoginForm />);

        fireEvent.change(screen.getByLabelText("Электронная почта"), {
            target: { value: "user" },
        });

        fireEvent.click(screen.getByText("Войти"));

        expect(screen.getByText("Некорректная электронная почта")).toBeTruthy();
    });

    test("Успешная авторизация", () => {
        render(<LoginForm />);

        fireEvent.change(screen.getByLabelText("Электронная почта"), {
            target: { value: "user@mail.ru" },
        });

        fireEvent.change(screen.getByLabelText("Пароль"), {
            target: { value: "password123" },
        });

        fireEvent.click(screen.getByText("Войти"));

        expect(screen.getByText("Вы успешно вошли в аккаунт!")).toBeTruthy();
    });

    test("Восстановление сохраненной почты", () => {
        localStorage.setItem("savedEmail", "user@mail.ru");

        render(<LoginForm />);

        expect(screen.getByDisplayValue("user@mail.ru")).toBeTruthy();
    });
});
