import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("promoiq-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* storage unavailable, fall through */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("promoiq-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
      <div className="min-h-screen bg-page text-ink">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />

          {/* Next sections go here, in this order:
            TrustBar, Problem, HowItWorks (id="how-it-works"), Features,
            UseCases, Proof, Integrations, Security, Pricing, FAQ, FinalCTA */}
        </main>
        {/* <Footer /> */}
      </div>
  );
}