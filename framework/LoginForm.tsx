import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { checkLogin } from "./auth";

type InputFieldProps = {
    id: string;
    label: string;
    type: string;
    value: string;
    invalid: boolean;
    onChange: (value: string) => void;
};

function InputField({ id, label, type, value, invalid, onChange }: InputFieldProps) {
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                name={id}
                type={type}
                value={value}
                autoComplete={type === "email" ? "username" : "current-password"}
                aria-invalid={invalid}
                aria-describedby="message"
                onChange={(event) => onChange(event.target.value)}
                required
            />
        </>
    );
}

function SocialButtons({ onClick }: { onClick: () => void }) {
    return (
        <div className="social-buttons">
            <button type="button" onClick={onClick}>
                Войти через Google
            </button>
            <button type="button" onClick={onClick}>
                Войти через GitHub
            </button>
        </div>
    );
}

export function LoginForm() {
    const [session, setSession] = useState(() => localStorage.getItem("demoSession") || "");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [message, setMessage] = useState("");

    const previousSession = useRef(session);

    useEffect(() => {
        if (previousSession.current !== session) {
            document.getElementById(session ? "logout" : "email")?.focus();
            previousSession.current = session;
        }
    }, [session]);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const emailInput = event.currentTarget.elements.namedItem("email") as HTMLInputElement;

        const error = checkLogin(email, password, emailInput.validity.typeMismatch);

        if (error) {
            setMessage(error);
            return;
        }

        localStorage.removeItem("demoSession");

        if (remember) {
            localStorage.setItem("demoSession", email);
        }

        setSession(email);
        setPassword("");
        setMessage("");
    }

    function handleLogout() {
        localStorage.removeItem("demoSession");

        setSession("");
        setEmail("");
        setPassword("");
        setRemember(false);
        setMessage("");
    }

    return (
        <>
            {!session && (
                <>
                    <SocialButtons
                        onClick={() => setMessage("Вход через социальные сети пока недоступен")}
                    />

                    <p>или</p>
                </>
            )}

            <form id="login-form" onSubmit={handleSubmit} noValidate hidden={Boolean(session)}>
                <InputField
                    id="email"
                    label="Электронная почта"
                    type="email"
                    value={email}
                    invalid={
                        message === "Введите электронную почту" ||
                        message === "Некорректная электронная почта" ||
                        message === "Неверная почта или пароль"
                    }
                    onChange={setEmail}
                />

                <InputField
                    id="password"
                    label="Пароль"
                    type="password"
                    value={password}
                    invalid={
                        message === "Введите пароль" || message === "Неверная почта или пароль"
                    }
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
            </form>

            <p id="message" aria-live="polite" className={session ? "success" : "error"}>
                {session ? "Вы успешно вошли в аккаунт! " + session : message}
            </p>

            {session && (
                <button type="button" id="logout" onClick={handleLogout}>
                    Выйти
                </button>
            )}
        </>
    );
}
