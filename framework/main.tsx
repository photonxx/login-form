import { createRoot } from "react-dom/client";
import { LoginForm } from "./LoginForm";

function App() {
    return (
        <>
            <header>
                <h1>Личный кабинет</h1>
            </header>

            <main>
                <section className="login-card">
                    <h2>Вход в аккаунт</h2>
                    <LoginForm />
                </section>
            </main>

            <footer>
                <p>2026 Личный кабинет</p>
            </footer>
        </>
    );
}

createRoot(document.getElementById("root")!).render(<App />);
