/** @type {import('tailwindcss').Config} */
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
    darkMode: "class",
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                page: c("page"),
                card: c("card"),
                ink: c("ink"),
                "ink-soft": c("ink-soft"),
                brand: c("brand"),
                "on-brand": c("on-brand"),
                leaf: c("leaf"),
                sage: c("sage"),
                line: c("line"),
                signal: c("signal"),
                warn: c("warn"),
            },
            fontFamily: {
                sans: ['"DM Sans"', "system-ui", "sans-serif"],
                display: ['"Bricolage Grotesque"', '"DM Sans"', "system-ui", "sans-serif"],
            },
        },
    },
    plugins: [],
};