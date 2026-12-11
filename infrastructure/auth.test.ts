import { describe, test, expect } from "vitest";
import { checkLogin } from "./auth";

describe("Проверка авторизации", () => {
    test("Пустая почта", () => {
        expect(checkLogin("", "password123", false)).toBe("Введите электронную почту");
    });

    test("Некорректная почта", () => {
        expect(checkLogin("user", "password123", true)).toBe("Некорректная электронная почта");
    });

    test("Пустой пароль", () => {
        expect(checkLogin("user@mail.ru", "", false)).toBe("Введите пароль");
    });

    test("Неверный пароль", () => {
        expect(checkLogin("user@mail.ru", "wrong", false)).toBe("Неверная почта или пароль");
    });

    test("Неверная почта", () => {
        expect(checkLogin("other@mail.ru", "password123", false)).toBe("Неверная почта или пароль");
    });

    test("Успешная авторизация", () => {
        expect(checkLogin("user@mail.ru", "password123", false)).toBe("");
    });
});
