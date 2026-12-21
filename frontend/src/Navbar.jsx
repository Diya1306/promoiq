import { useState } from "react";

const links = [
    { label: "Product", href: "#product" },
    { label: "Solutions", href: "#use-cases" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
    { label: "Resources", href: "#resources" },
    { label: "Company", href: "#company" },
];

function Logo() {
    return (
        <a href="#top" className="flex items-center gap-2.5" aria-label="PromoIQ home">
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                <rect width="34" height="34" rx="9" className="fill-brand" />
                <rect x="8" y="17" width="4.5" height="9" rx="1.5" className="fill-on-brand" opacity=".55" />
                <rect x="14.75" y="12" width="4.5" height="14" rx="1.5" className="fill-on-brand" opacity=".8" />
                <rect x="21.5" y="7" width="4.5" height="19" rx="1.5" className="fill-on-brand" />
            </svg>
            <span className="font-display text-xl font-extrabold tracking-tight">PromoIQ</span>
        </a>
    );
}

function ThemeToggle({ theme, onToggle }) {
    const isDark = theme === "dark";
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card/70 text-ink transition hover:bg-sage/50"
        >
            {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
            ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
            )}
        </button>
    );
}

export default function Navbar({ theme, onToggleTheme }) {
    const [open, setOpen] = useState(false);

    return (
        <header
            id="top"
            className="sticky top-0 z-50 border-b border-line/70 bg-page/85 backdrop-blur"
        >
            <nav
                className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8"
                aria-label="Main"
            >
                <Logo />

                <ul className="hidden items-center gap-8 lg:flex">
                    {links.map((l) => (
                        <li key={l.label}>
                            <a
                                href={l.href}
                                className="text-[15px] font-semibold text-ink-soft transition hover:text-ink"
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="hidden items-center gap-3 lg:flex">
                    <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                    <a
                        href="#login"
                        className="px-3 py-2 text-[15px] font-semibold text-ink transition hover:text-brand"
                    >
                        Login
                    </a>
                    <a
                        href="#demo"
                        className="rounded-xl bg-brand px-5 py-2.5 text-[15px] font-bold text-on-brand shadow-[0_8px_20px_-8px_rgb(var(--c-brand)/0.7)] transition hover:brightness-110"
                    >
                        Book a demo
                    </a>
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                    <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card/70"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
            </nav>

            {open && (
                <div
                    id="mobile-menu"
                    className="fade-in border-t border-line bg-page px-5 pb-6 pt-3 lg:hidden"
                >
                    <ul className="flex flex-col">
                        {links.map((l) => (
                            <li key={l.label}>
                                <a
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    className="block border-b border-line/70 py-3.5 text-base font-semibold"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href="#login" className="block py-3.5 text-base font-semibold">
                                Login
                            </a>
                        </li>
                    </ul>
                    <a
                        href="#demo"
                        onClick={() => setOpen(false)}
                        className="mt-2 block rounded-xl bg-brand px-5 py-3 text-center font-bold text-on-brand"
                    >
                        Book a demo
                    </a>
                </div>
            )}
        </header>
    );
}