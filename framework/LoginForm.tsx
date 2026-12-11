import { useState } from "react";
import type { FormEvent } from "react";
import { checkLogin } from "./auth";

type InputFieldProps = {
    id: string;
    label: string;
    type: string;
    value: string;
    onChange: (value: string) => void;
};

function InputField({ id, label, type, value, onChange }: InputFieldProps) {
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                name={id}
                type={type}
                value={value}
                autoComplete={type === "email" ? "username" : "current-password"}
                onChange={(event) => onChange(event.target.value)}
                required
            />
        </>
    );
}

function SocialButtons() {
    return (
        <div className="social-buttons">
            <button type="button">Войти через Google</button>
            <button type="button">Войти через GitHub</button>
        </div>
    );
}

export function LoginForm() {
    const [email, setEmail] = useState(() => localStorage.getItem("savedEmail") || "");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(Boolean(email));
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const emailInput = event.currentTarget.elements.namedItem("email") as HTMLInputElement;

        const error = checkLogin(email, password, emailInput.validity.typeMismatch);

        if (error) {
            setMessage(error);
            setSuccess(false);
            return;
        }

        if (remember) {
            localStorage.setItem("savedEmail", email);
        } else {
            localStorage.removeItem("savedEmail");
        }

        setMessage("Вы успешно вошли в аккаунт!");
        setSuccess(true);
    }

    return (
        <>
            <SocialButtons />
            <p>или</p>

            <form id="login-form" onSubmit={handleSubmit} noValidate>
                <InputField
                    id="email"
                    label="Электронная почта"
                    type="email"
                    value={email}
                    onChange={setEmail}
                />

                <InputField
                    id="password"
                    label="Пароль"
                    type="password"
                    value={password}
                    onChange={setPassword}
                />

                <label className="remember">
                    <input
                        type="checkbox"
                        id="remember"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                    />
                    Запомнить меня
                </label>

                <button type="submit">Войти</button>

                <p id="message" aria-live="polite" style={{ color: success ? "green" : "red" }}>
                    {message}
                </p>
            </form>
        </>
    );
}
