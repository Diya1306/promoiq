import PromoEngine from "./PromoEngine";

/* Fonts used only inside the Hero */
const heroFonts = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&display=swap");
.hero-font { font-family: "DM Sans", system-ui, sans-serif; }
.hero-font .font-display { font-family: "Bricolage Grotesque", "DM Sans", system-ui, sans-serif; }
`;

export default function Hero() {
    return (
        <section aria-labelledby="hero-title" className="hero-font relative isolate overflow-hidden">
            <style>{heroFonts}</style>

            {/* background colour shades */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-sage/45 via-page to-page" />
                <div className="blob blob-a" />
                <div className="blob blob-b" />
                <div className="blob blob-c" />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-page" />
            </div>

            <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-10 lg:pt-6">
                {/* Left: message */}
                <div>
                    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-sm font-semibold text-brand backdrop-blur">
                        <span className="h-2 w-2 rounded-full bg-brand" />
                        Promotion intelligence for retail and CPG teams
                    </p>

                    <h1
                        id="hero-title"
                        className="mt-5 font-display text-[2.7rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4rem]"
                    >
                        Know <span className="hl">which promotions pay</span> before you fund them.
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                        PromoIQ turns your sales, customer, and trade-spend data into clear
                        promotion decisions. Forecast lift, protect margin, and prove ROI
                        before, during, and after every campaign.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                        <a
                            href="#demo"
                            className="rounded-xl bg-brand px-7 py-3.5 text-base font-bold text-on-brand shadow-[0_14px_28px_-12px_rgb(var(--c-brand)/0.8)] transition hover:brightness-110"
                        >
                            Book a demo
                        </a>

                        <a href="#how-it-works" className="group flex items-center gap-3 text-base font-semibold">
                            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-leaf text-[#17252A] transition group-hover:scale-105">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                                </svg>
                            </span>
                            See how it works
                        </a>
                    </div>

                    <p className="mt-5 text-sm font-medium text-ink-soft">
                        30-minute walkthrough. No setup required.
                    </p>
                </div>

                {/* Right: animated PromoIQ engine */}
                <PromoEngine />
            </div>
        </section>
    );
}