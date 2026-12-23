import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Problem from "./Problem.jsx";
import HowItWorks from "./HowItWorks";
import Features from "./Features";
import AuthPage from "./AuthPage";

/* Saved choice first, otherwise the system setting */
function getInitialTheme() {
    try {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") return saved;
    } catch {
        /* storage blocked: use the system setting */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
    const [theme, setTheme] = useState(getInitialTheme);
    const [hash, setHash] = useState(window.location.hash);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        try {
            localStorage.setItem("theme", theme);
        } catch {
            /* storage blocked: theme lasts for this visit only */
        }
    }, [theme]);

    /* Re-render when the URL hash changes (#login, #signup, ...) */
    useEffect(() => {
        const onHashChange = () => setHash(window.location.hash);
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    const isAuth = hash === "#login" || hash === "#signup";

    useEffect(() => {
        if (isAuth) window.scrollTo(0, 0);
    }, [isAuth]);

    const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

    if (isAuth) {
        return (
            <>
                <a href="#top" className="absolute left-4 top-4 text-sm font-semibold underline dark:text-white">
                    Back to home
                </a>
                <AuthPage key={hash} startWithSignUp={hash === "#signup"} />
            </>
        );
    }

    return (
        <>
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
            <main>
                <Hero />
                <Problem />
                <HowItWorks />
                <Features />
            </main>
        </>
    );
}