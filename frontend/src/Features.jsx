import { useEffect, useRef, useState } from "react";
import "./Features.css";

/* ------------------------------------------------------------------ */
/* Icons: 24px stroke paths                                            */
/* ------------------------------------------------------------------ */
const I = {
    builder: (
        <>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <path d="M17.5 14v7M14 17.5h7" />
        </>
    ),
    code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    layers: (
        <>
            <path d="M12 3l9 5-9 5-9-5z" />
            <path d="M3 13l9 5 9-5" />
        </>
    ),
    lock: (
        <>
            <rect x="5" y="11" width="14" height="10" rx="2.5" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </>
    ),
    refresh: (
        <>
            <path d="M20 12a8 8 0 1 1-2.6-5.9" />
            <path d="M20 4v4h-4" />
        </>
    ),
    history: (
        <>
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l3 2" />
        </>
    ),
    trend: (
        <>
            <path d="M3 17l5-5 4 4 8-9" />
            <path d="M15 7h5v5" />
        </>
    ),
    chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
    target: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="12" cy="12" r="1" />
        </>
    ),
    shield: (
        <>
            <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
            <path d="M8.5 12l2.5 2.5L15.5 10" />
        </>
    ),
    bulb: <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />,
};

function Icon({ name, size = 24 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {I[name]}
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Part 1: orbit + rotating messages                                    */
/* One message per orbiting icon, so the highlighted icon always        */
/* matches the sentence on screen.                                      */
/* ------------------------------------------------------------------ */
const MESSAGES = [
    { text: "Create offers without writing code.", icon: "code" },
    { text: "Control exactly how discounts combine.", icon: "layers" },
    { text: "Never exceed your coupon limits.", icon: "lock" },
    { text: "Recover coupons from abandoned checkouts.", icon: "refresh" },
    { text: "Track campaign performance in real time.", icon: "chart" },
    { text: "Give the right offer to the right customer.", icon: "target" },
];

/* Place icon i on a circle: percentages of the orbit box, starting at the top */
const orbitPos = (i, n) => {
    const a = ((i * 360) / n - 90) * (Math.PI / 180);
    return { left: `${50 + 37 * Math.cos(a)}%`, top: `${50 + 37 * Math.sin(a)}%` };
};

function Orbit() {
    const [idx, setIdx] = useState(0);
    const [paused, setPaused] = useState(false);
    const N = MESSAGES.length;
    const next = () => setIdx((i) => (i + 1) % N);
    const prev = (idx + N - 1) % N;

    return (
        <div className={`ft-stage${paused ? " is-paused" : ""}`}>
            {/* orbiting icons around the PromoIQ mark */}
            <div
                className="ft-orbit"
                role="img"
                aria-label="The PromoIQ logo at the center, with icons for offer building, stacking rules, redemption limits, coupon recovery, tracking, and targeting orbiting around it"
            >
                <span className="ft-glow" />
                <span className="ft-ring ft-ring--outer" />
                <span className="ft-ring ft-ring--inner" />

                <div className="ft-spin">
                    {MESSAGES.map((m, i) => (
                        <div key={m.icon} className="ft-item" style={orbitPos(i, N)}>
                            <div className="ft-counter">
                <span className={`ft-chip${i === idx ? " is-active" : ""}`}>
                  <Icon name={m.icon} size={22} />
                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="ft-core">
                    <svg viewBox="0 0 34 34" aria-hidden="true">
                        <rect x="8" y="17" width="4.5" height="9" rx="1.5" opacity=".55" />
                        <rect x="14.75" y="12" width="4.5" height="14" rx="1.5" opacity=".8" />
                        <rect x="21.5" y="7" width="4.5" height="19" rx="1.5" />
                    </svg>
                </div>
            </div>

            {/* messages, one at a time */}
            <div className="ft-msgs">
                <p className="ft-count" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")} <span>/ {String(N).padStart(2, "0")}</span>
                </p>

                <div className="ft-msg-stack">
                    {MESSAGES.map((m, i) => (
                        <p
                            key={m.text}
                            className={`ft-msg${i === idx ? " is-on" : i === prev ? " is-prev" : ""}`}
                            aria-hidden={i !== idx}
                        >
                            {m.text}
                        </p>
                    ))}
                </div>

                <div className="ft-controls">
                    <div className="ft-dots">
                        {MESSAGES.map((m, i) => (
                            <button
                                key={m.text}
                                type="button"
                                className={`ft-dot${i === idx ? " is-on" : ""}`}
                                onClick={() => setIdx(i)}
                                aria-label={`Show message ${i + 1}: ${m.text}`}
                                aria-current={i === idx ? "true" : undefined}
                            >
                <span className="ft-track">
                  {/* when the bar finishes filling, the next message appears */}
                    {i === idx && <span className="ft-fill" onAnimationEnd={next} />}
                </span>
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="ft-pause"
                        onClick={() => setPaused((p) => !p)}
                        aria-pressed={paused}
                        aria-label={paused ? "Play the animation" : "Pause the animation"}
                    >
                        {paused ? (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                            </svg>
                        ) : (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <rect x="6" y="5" width="4" height="14" rx="1.2" />
                                <rect x="14" y="5" width="4" height="14" rx="1.2" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Part 2: nine feature cards                                           */
/* ------------------------------------------------------------------ */
const FEATURES = [
    {
        title: "No-code offer builder",
        text: "Create percentage discounts, fixed coupons, bundles, free shipping, tiered offers, and loyalty rewards with a visual builder. Launch in minutes, not sprints.",
        icon: "builder",
        tone: "teal",
    },
    {
        title: "Smart stacking rules",
        text: "Decide exactly which offers can combine. Set priority, exclusions, and spend thresholds so every cart gets one clear, predictable final price.",
        icon: "layers",
        tone: "coral",
    },
    {
        title: "Hard redemption limits",
        text: "Cap usage per coupon, customer, or campaign. Limits are enforced in real time, so a 500-use coupon never becomes 501—even during peak traffic.",
        icon: "lock",
        tone: "amber",
    },
    {
        title: "Automatic coupon recovery",
        text: "If a customer applies a coupon but abandons checkout, PromoIQ releases it after your chosen time window. No more wasted one-time codes.",
        icon: "refresh",
        tone: "mint",
    },
    {
        title: "Version history and rollback",
        text: "Every offer change is saved with who changed it, when, and why. Spot mistakes quickly and restore a previous version in one click.",
        icon: "history",
        tone: "red",
    },
    {
        title: "Real-time performance tracking",
        text: "See redemptions, revenue, margin, and average order value as they happen. Know which offers are working while there is still time to act.",
        icon: "trend",
        tone: "turq",
    },
    {
        title: "Customer targeting",
        text: "Send offers to the right segments—new buyers, lapsed customers, or high-value shoppers. Stop discounting customers who would have paid full price.",
        icon: "target",
        tone: "peach",
    },
    {
        title: "Approval and budget controls",
        text: "Set spend caps, approval steps, and instant pause controls. Finance gets visibility, and marketing keeps the freedom to move quickly.",
        icon: "shield",
        tone: "yellow",
    },
    {
        title: "Built-in recommendations",
        text: "Get clear suggestions like “Reduce this discount from 20% to 10%” or “Increase this coupon limit for the weekend”—based on what is actually happening.",
        icon: "bulb",
        tone: "teal",
    },
];

function Cards() {
    const gridRef = useRef(null);

    /* reveal each card once, the first time it scrolls into view */
    useEffect(() => {
        const nodes = gridRef.current ? gridRef.current.querySelectorAll(".ft-item-card") : [];
        if (!nodes.length) return undefined;
        if (!("IntersectionObserver" in window)) {
            nodes.forEach((n) => n.classList.add("is-in"));
            return undefined;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("is-in");
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
        );
        nodes.forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, []);

    return (
        <ul className="ft-grid" ref={gridRef}>
            {FEATURES.map((f, i) => (
                <li
                    key={f.title}
                    className="ft-item-card"
                    style={{ "--d": `${(i % 3) * 90}ms` }}
                >
                    <article className={`ft-card ft-tone-${f.tone}`}>
                        <span className="ft-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                        <span className="ft-icon">
              <Icon name={f.icon} />
            </span>
                        <h3 className="ft-h">{f.title}</h3>
                        <p className="ft-p">{f.text}</p>
                    </article>
                </li>
            ))}
        </ul>
    );
}

/* ------------------------------------------------------------------ */
/* Section                                                              */
/* ------------------------------------------------------------------ */
export default function Features() {
    return (
        <section id="features" className="ft" aria-labelledby="ft-title">
            <span id="product" className="ft-anchor" />
            <div className="ft-wrap">
                <header className="ft-intro">
                    <p className="ft-eyebrow">Features</p>
                    <h2 id="ft-title" className="ft-title">Everything you need to run discounts safely</h2>
                    <p className="ft-lede">
                        PromoIQ brings offer creation, rules, limits, tracking, and optimization
                        into one place—so your team can move fast without losing control.
                    </p>
                </header>

                <Orbit />
                <Cards />

                <div className="ft-cta">
                    <p className="ft-cta-text">See PromoIQ in action</p>
                    <a href="#book-demo" className="ft-cta-btn">
                        Book a demo
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}