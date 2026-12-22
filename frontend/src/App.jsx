import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Problem from "./Problem.jsx";
import HowItWorks from "./HowItWorks";
import Features from "./Features";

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

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        try {
            localStorage.setItem("theme", theme);
        } catch {
            /* storage blocked: theme lasts for this visit only */
        }
    }, [theme]);

    const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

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