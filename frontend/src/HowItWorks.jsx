import { useLayoutEffect, useRef, useState } from "react";
import "./HowItWorks.css";

/* ------------------------------------------------------------------ */
/* Small shared icons                                                  */
/* ------------------------------------------------------------------ */
function CheckIcon({ size = 18 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Illustrations (one per step). Pure SVG, coloured by theme variables  */
/* ------------------------------------------------------------------ */
function VisualConnect() {
    const chips = [
        { x: 24, label: "Products" },
        { x: 151, label: "Orders" },
        { x: 278, label: "Discounts" },
    ];
    return (
        <svg className="il" viewBox="0 0 420 340" role="img" aria-label="Your store connected to PromoIQ, with products, orders, and discounts synced">
            <rect x="110" y="22" width="200" height="34" rx="17" className="soft" />
            <circle cx="132" cy="39" r="5" className="leaf pulse" />
            <text x="148" y="44" className="t">Store connected</text>

            {/* store */}
            <rect x="24" y="92" width="124" height="120" rx="18" className="surface" />
            <path d="M56 130 L64 116 H108 L116 130 Z" className="brand" />
            <rect x="60" y="130" width="52" height="34" rx="3" className="soft" />
            <rect x="80" y="144" width="12" height="20" rx="2" className="brand" />
            <text x="86" y="188" textAnchor="middle" className="t">Your store</text>
            <text x="86" y="204" textAnchor="middle" className="t-soft t-sm">Products · Orders</text>

            {/* PromoIQ */}
            <rect x="272" y="92" width="124" height="120" rx="18" className="brand" />
            <rect x="319" y="140" width="8" height="14" rx="2" className="on-brand" opacity=".6" />
            <rect x="331" y="130" width="8" height="24" rx="2" className="on-brand" opacity=".8" />
            <rect x="343" y="120" width="8" height="34" rx="2" className="on-brand" />
            <text x="334" y="184" textAnchor="middle" className="t t-on t-md">PromoIQ</text>
            <text x="334" y="202" textAnchor="middle" className="t-on t-sm" opacity=".85">Reads your data</text>

            {/* connection */}
            <path d="M148 152 H272" className="line-s" />
            <path d="M148 152 H272" className="brand-s flow" strokeDasharray="5 8" />
            <circle cx="210" cy="152" r="15" className="brand ring" />
            <path d="M203 152.5 L208.5 158 L218 147" className="on-brand-s" />

            {chips.map((c) => (
                <g key={c.label}>
                    <rect x={c.x} y="240" width="118" height="58" rx="14" className="surface" />
                    <circle cx={c.x + 22} cy="269" r="10" className="leaf" />
                    <path d={`M${c.x + 17} 269.5 L${c.x + 21} 273.5 L${c.x + 28} 265`} className="on-dark-s" />
                    <text x={c.x + 40} y="266" className="t">{c.label}</text>
                    <text x={c.x + 40} y="282" className="t-soft t-sm">synced</text>
                </g>
            ))}
        </svg>
    );
}

function VisualBuild() {
    const rows = [
        { y: 80, k: "Offer type", v: "Percentage · 15%" },
        { y: 128, k: "Who qualifies", v: "Returning customers" },
        { y: 176, k: "Usage limit", v: "1 per customer" },
        { y: 224, k: "Runs", v: "Weekend only" },
    ];
    return (
        <svg className="il" viewBox="0 0 420 340" role="img" aria-label="A visual rule builder with offer type, audience, usage limit, schedule, stacking, and version history">
            <rect x="24" y="20" width="372" height="300" rx="22" className="surface" />
            <text x="44" y="54" className="t t-lg">New offer</text>
            <rect x="304" y="36" width="72" height="26" rx="13" className="soft" />
            <text x="340" y="53" textAnchor="middle" className="t t-sm">v3 saved</text>

            {rows.map((r, i) => (
                <g key={r.k} className="rise" style={{ animationDelay: `${i * 90}ms` }}>
                    <rect x="44" y={r.y} width="332" height="40" rx="12" className="soft" opacity=".6" />
                    <text x="60" y={r.y + 25} className="t-soft">{r.k}</text>
                    <text x="360" y={r.y + 25} textAnchor="end" className="t">{r.v}</text>
                </g>
            ))}

            <rect x="44" y="272" width="332" height="36" rx="12" className="soft" opacity=".6" />
            <text x="60" y="295" className="t-soft">Stacking rules</text>
            <text x="300" y="295" textAnchor="end" className="t">Allowed</text>
            <rect x="316" y="279" width="44" height="22" rx="11" className="brand" />
            <circle cx="349" cy="290" r="8" className="on-brand" />
        </svg>
    );
}

function VisualTest() {
    return (
        <svg className="il" viewBox="0 0 420 340" role="img" aria-label="A checkout preview with a passed test and a warning that coupons stack beyond margin">
            <rect x="24" y="24" width="226" height="292" rx="22" className="surface" />
            <text x="44" y="54" className="t">Checkout preview</text>
            <path d="M44 68 H230" className="line-s" />

            <text x="44" y="96" className="t-soft">Multipack</text>
            <text x="230" y="96" textAnchor="end" className="t">$48.00</text>
            <text x="44" y="122" className="t-soft">SAVE15</text>
            <text x="230" y="122" textAnchor="end" className="t t-brand">−$7.20</text>
            <text x="44" y="148" className="t-soft">Free shipping</text>
            <text x="230" y="148" textAnchor="end" className="t">$0.00</text>
            <path d="M44 164 H230" className="line-s" />
            <text x="44" y="192" className="t t-lg">Total</text>
            <text x="230" y="192" textAnchor="end" className="t t-lg">$40.80</text>

            <rect x="44" y="212" width="186" height="38" rx="12" className="brand" />
            <path d="M58 231 L63 236 L72 226" className="on-brand-s" />
            <text x="82" y="236" className="t-on t-md">Final price confirmed</text>

            <text x="44" y="278" className="t-soft t-sm">Other offers active</text>
            <rect x="44" y="286" width="52" height="20" rx="10" className="soft" />
            <text x="70" y="300" textAnchor="middle" className="t t-sm">BOGO</text>
            <rect x="102" y="286" width="64" height="20" rx="10" className="soft" />
            <text x="134" y="300" textAnchor="middle" className="t t-sm">Loyalty</text>

            {/* warning */}
            <g className="rise">
                <rect x="266" y="24" width="130" height="120" rx="18" className="signal" />
                <path d="M290 44 L301 63 H279 Z" className="ink-fixed" />
                <rect x="289" y="50" width="2.4" height="7" rx="1" className="signal" />
                <circle cx="290.2" cy="60" r="1.4" className="signal" />
                <text x="310" y="58" className="t t-dark">Flagged</text>
                <text x="282" y="90" className="t-dark t-md">Coupons stack</text>
                <text x="282" y="108" className="t-dark t-md">beyond your</text>
                <text x="282" y="126" className="t-dark t-md">margin</text>
            </g>

            {/* limit check */}
            <g className="rise" style={{ animationDelay: "140ms" }}>
                <rect x="266" y="156" width="130" height="120" rx="18" className="surface" />
                <circle cx="290" cy="184" r="12" className="soft" />
                <path d="M284 184.5 L288.5 189 L296 180" className="brand-s" />
                <text x="310" y="189" className="t">Limit check</text>
                <text x="282" y="220" className="t-soft t-md">Cap holds during</text>
                <text x="282" y="238" className="t-soft t-md">a flash sale</text>
                <rect x="282" y="248" width="56" height="18" rx="9" className="leaf" opacity=".35" />
                <text x="310" y="261" textAnchor="middle" className="t t-sm">Passed</text>
            </g>

            <rect x="266" y="288" width="130" height="28" rx="14" className="soft" />
            <text x="331" y="307" textAnchor="middle" className="t t-sm">Preview ready</text>
        </svg>
    );
}

function VisualLaunch() {
    const tiles = [
        { x: 24, y: 172, t: "Approvals", s: "Before go-live", icon: "check" },
        { x: 216, y: 172, t: "Budget cap", s: "Hard spend limit", icon: "coin" },
        { x: 24, y: 250, t: "Auto-release", s: "Abandoned carts", icon: "clock" },
        { x: 216, y: 250, t: "Instant pause", s: "One click", icon: "pause" },
    ];
    const glyph = (type) => {
        switch (type) {
            case "check":
                return <path d="M-5 0 L-1.5 3.5 L5.5 -4" className="brand-s" />;
            case "coin":
                return <text x="0" y="5" textAnchor="middle" className="t t-brand t-md">$</text>;
            case "clock":
                return (
                    <>
                        <circle r="7" className="brand-s" />
                        <path d="M0 -4 V0 L3 2" className="brand-s" />
                    </>
                );
            default:
                return (
                    <>
                        <rect x="-4.5" y="-5" width="3.5" height="10" rx="1" className="brand" />
                        <rect x="1" y="-5" width="3.5" height="10" rx="1" className="brand" />
                    </>
                );
        }
    };
    return (
        <svg className="il" viewBox="0 0 420 340" role="img" aria-label="A live coupon capped at 500 redemptions that blocks the 501st, with approvals, budget cap, auto-release, and pause controls">
            <rect x="24" y="24" width="372" height="132" rx="22" className="surface" />
            <text x="48" y="58" className="t t-lg">SAVE15</text>
            <rect x="312" y="38" width="64" height="26" rx="13" className="brand" />
            <circle cx="328" cy="51" r="4" className="on-brand pulse" />
            <text x="340" y="56" className="t-on t-md">Live</text>

            <text x="48" y="92" className="t-soft">Redemptions</text>
            <text x="376" y="92" textAnchor="end" className="t">500 / 500</text>
            <rect x="48" y="102" width="328" height="12" rx="6" className="soft" />
            <rect x="48" y="102" width="328" height="12" rx="6" className="brand fillx" />

            <rect x="48" y="124" width="176" height="24" rx="12" className="signal" />
            <text x="62" y="140" className="t-dark t-md">Redemption 501 blocked</text>

            {tiles.map((tile) => (
                <g key={tile.t}>
                    <rect x={tile.x} y={tile.y} width="180" height="66" rx="16" className="surface" />
                    <circle cx={tile.x + 32} cy={tile.y + 33} r="17" className="soft" />
                    <g transform={`translate(${tile.x + 32} ${tile.y + 33})`}>{glyph(tile.icon)}</g>
                    <text x={tile.x + 58} y={tile.y + 30} className="t">{tile.t}</text>
                    <text x={tile.x + 58} y={tile.y + 47} className="t-soft t-sm">{tile.s}</text>
                </g>
            ))}
        </svg>
    );
}

function VisualTrack() {
    const tiles = [
        { x: 24, k: "Redemptions", d: "M0 0 L14 -6 L28 -2 L42 -12 L58 -16" },
        { x: 120, k: "Revenue", d: "M0 -2 L14 -8 L28 -6 L42 -14 L58 -12" },
        { x: 216, k: "Margin", d: "M0 -12 L14 -8 L28 -10 L42 -4 L58 -7" },
        { x: 312, k: "Avg order", d: "M0 -4 L14 -4 L28 -8 L42 -6 L58 -10" },
    ];
    const base = [26, 22, 30, 18, 28, 20];
    const extra = [40, 8, 30, 6, 36, 10];
    return (
        <svg className="il" viewBox="0 0 420 340" role="img" aria-label="Live redemptions, revenue, margin, and average order value, a chart splitting sales added by offers from sales that would have happened anyway, and a recommendation to reduce a discount from 20% to 10%">
            {tiles.map((t) => (
                <g key={t.k}>
                    <rect x={t.x} y="24" width="84" height="70" rx="14" className="surface" />
                    <text x={t.x + 12} y="46" className="t-soft t-sm">{t.k}</text>
                    <g transform={`translate(${t.x + 12} 82)`}>
                        <path d={t.d} className="brand-s" />
                    </g>
                </g>
            ))}

            <rect x="24" y="108" width="372" height="124" rx="18" className="surface" />
            <circle cx="50" cy="130" r="4.5" className="soft-strong" />
            <text x="60" y="134" className="t-soft t-sm">Would buy anyway</text>
            <circle cx="190" cy="130" r="4.5" className="brand" />
            <text x="200" y="134" className="t-soft t-sm">Added by offer</text>

            {base.map((b, i) => {
                const x = 48 + i * 54;
                return (
                    <g key={i}>
                        <rect x={x} y={216 - b} width="30" height={b} rx="3" className="soft-strong" />
                        <rect x={x} y={216 - b - extra[i]} width="30" height={extra[i]} rx="6" className="brand bar" style={{ animationDelay: `${i * 80}ms` }} />
                    </g>
                );
            })}

            <rect x="24" y="246" width="372" height="70" rx="18" className="leaf" opacity=".25" />
            <circle cx="58" cy="281" r="17" className="brand" />
            <circle cx="58" cy="278" r="6" className="on-brand-s" />
            <path d="M55 287 H61 M56 290.5 H60" className="on-brand-s" />
            <text x="86" y="276" className="t">Reduce this discount from 20% to 10%</text>
            <text x="86" y="295" className="t-soft t-sm">Recommended by PromoIQ</text>
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Content (exactly as provided)                                       */
/* ------------------------------------------------------------------ */
const STEPS = [
    {
        id: "connect",
        label: "Connect",
        title: "Connect your store",
        body: [
            "Link your store, products, and customer data in a few clicks. PromoIQ instantly reads your prices, orders, and existing discounts, so you can build your first offer the same day.",
        ],
        Visual: VisualConnect,
    },
    {
        id: "build",
        label: "Build",
        title: "Build offers visually",
        body: [
            "Create percentage discounts, coupons, bundles, free shipping, and loyalty rewards with a simple rule builder. Choose who qualifies, what is included, how often it can be used, and when it runs.",
            "Set stacking rules so you control which offers can combine. Every change is saved as a new version, so you can see the history and roll back in one click.",
        ],
        Visual: VisualBuild,
    },
    {
        id: "test",
        label: "Test",
        title: "Test before launch",
        body: [
            "Preview the offer exactly as a customer would see it. Run a test checkout and confirm the final price when other offers are active.",
            "PromoIQ flags problems before they go live—like coupons stacking beyond your margin or a limit that could break during a flash sale.",
        ],
        Visual: VisualTest,
    },
    {
        id: "launch",
        label: "Launch",
        title: "Launch with guardrails",
        body: [
            "Publish in one click. Redemption limits are enforced in real time, so a coupon capped at 500 uses cannot be redeemed 501 times—even during peak traffic.",
            "If a customer abandons checkout, the coupon is released automatically after your chosen time window, so it is not wasted. Approval steps, budget caps, and instant pause controls keep every campaign safe.",
        ],
        Visual: VisualLaunch,
    },
    {
        id: "improve",
        label: "Improve",
        title: "Track and improve",
        body: [
            "See redemptions, revenue, margin, and average order value live. PromoIQ shows which offers are growing sales and which are discounting customers who would have bought anyway.",
            "Get simple recommendations like “Reduce this discount from 20% to 10%” or “Increase this coupon limit for the weekend.”",
        ],
        Visual: VisualTrack,
    },
];

const BENEFITS = [
    {
        title: "No-code building",
        text: "Marketing owns every offer end to end.",
        icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    },
    {
        title: "Safe by default",
        text: "Version history, rollback, approvals, and hard redemption caps.",
        icon: (
            <>
                <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
                <path d="M8.5 12l2.5 2.5L15.5 10" />
            </>
        ),
    },
    {
        title: "Clear at checkout",
        text: "Stacking rules decide one final price, every time.",
        icon: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3 10h18M7 15h4" />
            </>
        ),
    },
    {
        title: "No wasted coupons",
        text: "Abandoned checkouts release usage automatically.",
        icon: (
            <>
                <path d="M20 12a8 8 0 1 1-2.6-5.9" />
                <path d="M20 4v4h-4" />
            </>
        ),
    },
    {
        title: "Smarter targeting",
        text: "Offers reach customers who need a reason to buy.",
        icon: (
            <>
                <circle cx="12" cy="12" r="8.5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="12" cy="12" r="1" />
            </>
        ),
    },
    {
        title: "Proof, not guesses",
        text: "Every campaign is measured by incremental profit.",
        icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
    },
];

/* ------------------------------------------------------------------ */
/* How it works: scroll-driven process                                  */
/*                                                                      */
/* One scroll-progress value (p, from 0 to 5) drives everything:        */
/*   - each step owns one "step length" of scroll                       */
/*   - the first half of it holds the current step still                */
/*   - the second half hands off: the current card slides up and fades  */
/*     out first, then the next card slides up into the same area       */
/* The stepper marker, text, and cards all read the same value, so they */
/* can never get out of sync.                                           */
/* ------------------------------------------------------------------ */
const HOLD = 0.5;
const STRIDE = 76; /* must match --stride in HowItWorks.css */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => v * v * (3 - 2 * v);

function Process() {
    const [active, setActive] = useState(0);
    const activeRef = useRef(0);
    const trackRef = useRef(null);
    const stageRef = useRef(null);
    const olRef = useRef(null);
    const markerRef = useRef(null);
    const slideRefs = useRef([]);
    const copyRefs = useRef([]);

    useLayoutEffect(() => {
        const N = STEPS.length;
        const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        let raf = 0;

        const apply = () => {
            raf = 0;
            const track = trackRef.current;
            const stage = stageRef.current;
            /* the pinned layout is hidden below 1024px */
            if (!track || !stage || track.offsetHeight === 0) return;

            const reduce = mqReduce.matches;
            const stageTop = parseFloat(getComputedStyle(stage).top) || 0;
            const L = (track.offsetHeight - stage.offsetHeight) / N;
            if (L <= 0) return;

            const s = stageTop - track.getBoundingClientRect().top;
            const p = Math.min(Math.max(s / L, 0), N);

            const i = Math.min(Math.floor(p), N - 1);
            const f = i === N - 1 ? 0 : p - i;
            const raw = clamp01((f - HOLD) / (1 - HOLD));
            const g = reduce ? (raw >= 0.5 ? 1 : 0) : raw;
            const o = smooth(clamp01(g * 2)); /* outgoing progress */
            const n = smooth(clamp01(g * 2 - 1)); /* incoming progress */

            slideRefs.current.forEach((el, k) => {
                if (!el) return;
                let y = 0;
                let op = 0;
                let sc = 1;
                if (k === i) {
                    y = -o * 45;
                    op = 1 - o;
                    sc = 1 - 0.04 * o;
                } else if (k === i + 1) {
                    y = (1 - n) * 45;
                    op = n;
                    sc = 0.96 + 0.04 * n;
                }
                el.style.opacity = String(op);
                el.style.visibility = op > 0.01 ? "visible" : "hidden";
                el.style.transform = reduce ? "none" : `translate3d(0, ${y}%, 0) scale(${sc})`;
            });

            copyRefs.current.forEach((el, k) => {
                if (!el) return;
                let y = 0;
                let op = 0;
                if (k === i) {
                    y = -o * 28;
                    op = 1 - o;
                } else if (k === i + 1) {
                    y = (1 - n) * 28;
                    op = n;
                }
                el.style.opacity = String(op);
                el.style.visibility = op > 0.01 ? "visible" : "hidden";
                el.style.transform = reduce ? "none" : `translate3d(0, ${y}px, 0)`;
            });

            const q = reduce ? (g >= 0.5 ? i + 1 : i) : i + smooth(g);
            if (markerRef.current) markerRef.current.style.transform = `translate3d(0, ${q * STRIDE}px, 0)`;
            if (olRef.current) olRef.current.style.setProperty("--p", String(q / (N - 1)));

            const act = g >= 0.5 ? Math.min(i + 1, N - 1) : i;
            if (act !== activeRef.current) {
                activeRef.current = act;
                setActive(act);
            }
        };

        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(apply);
        };

        apply();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        mqReduce.addEventListener("change", schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            mqReduce.removeEventListener("change", schedule);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    /* Clicking a step scrolls to the point where that step is held still */
    const goTo = (i) => {
        const track = trackRef.current;
        const stage = stageRef.current;
        if (!track || !stage) return;
        const stageTop = parseFloat(getComputedStyle(stage).top) || 0;
        const L = (track.offsetHeight - stage.offsetHeight) / STEPS.length;
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
            top: trackTop - stageTop + (i + 0.25) * L,
            behavior: reduce ? "auto" : "smooth",
        });
    };

    const num = (i) => String(i + 1).padStart(2, "0");

    return (
        <section id="how-it-works" className="hiw" aria-labelledby="hiw-title">
            <div className="hiw-wrap">
                <header className="hiw-intro">
                    <h2 id="hiw-title" className="hiw-title">How It Works</h2>
                    <p className="hiw-subtitle">From idea to live offer in minutes—without a developer</p>
                    <p className="hiw-lede">
                        PromoIQ gives marketing teams one place to create, test, launch, and
                        improve every discount. No code. No guesswork. No surprises at checkout.
                    </p>
                </header>

                {/* Desktop: pinned, scroll-driven stage */}
                <div className="hiw-track" ref={trackRef}>
                    <div className="hiw-stage" ref={stageRef}>
                        <nav className="hiw-stepper" aria-label="How it works steps">
                            <span className="hiw-marker" ref={markerRef} aria-hidden="true" />
                            <ol className="hiw-steps" ref={olRef}>
                                {STEPS.map((s, i) => {
                                    const state = i < active ? "is-done" : i === active ? "is-active" : "is-todo";
                                    return (
                                        <li key={s.id} className={`hiw-step ${state}`}>
                                            <button
                                                type="button"
                                                onClick={() => goTo(i)}
                                                aria-current={i === active ? "step" : undefined}
                                            >
                        <span className="hiw-dot">
                          {i < active ? <CheckIcon /> : num(i)}
                        </span>
                                                <span className="hiw-step-name">{s.title}</span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ol>
                        </nav>

                        <div className="hiw-copy-stack">
                            {STEPS.map((s, i) => (
                                <div
                                    key={s.id}
                                    className="hiw-copy"
                                    ref={(el) => (copyRefs.current[i] = el)}
                                    aria-hidden={i !== active}
                                >
                                    <p className="hiw-num" aria-hidden="true">{num(i)}</p>
                                    <p className="hiw-kicker">Step {num(i)} · {s.label}</p>
                                    <h3 className="hiw-h3">{s.title}</h3>
                                    {s.body.map((p) => (
                                        <p key={p} className="hiw-p">{p}</p>
                                    ))}
                                </div>
                            ))}
                        </div>

                        <div className="hiw-viewport">
                            {STEPS.map((s, i) => {
                                const V = s.Visual;
                                return (
                                    <div
                                        key={s.id}
                                        className="hiw-slide"
                                        ref={(el) => (slideRefs.current[i] = el)}
                                        aria-hidden={i !== active}
                                    >
                                        <div className="hiw-card">
                                            {/* remounting on activation replays the illustration's entrance */}
                                            <V key={i === active ? "on" : "off"} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Mobile and tablet: clean vertical step-by-step */}
                <ol className="hiw-list">
                    {STEPS.map((s, i) => {
                        const V = s.Visual;
                        return (
                            <li key={s.id} className="hiw-item">
                                <span className="hiw-dot is-on">{num(i)}</span>
                                <div className="hiw-item-body">
                                    <p className="hiw-kicker">Step {num(i)} · {s.label}</p>
                                    <h3 className="hiw-h3">{s.title}</h3>
                                    {s.body.map((p) => (
                                        <p key={p} className="hiw-p">{p}</p>
                                    ))}
                                    <div className="hiw-card">
                                        <V />
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Why PromoIQ                                                          */
/* ------------------------------------------------------------------ */
function Why() {
    return (
        <section id="why-promoiq" className="why" aria-labelledby="why-title">
            <div className="hiw-wrap">
                <h2 id="why-title" className="hiw-title">Why PromoIQ</h2>
                <ul className="why-grid">
                    {BENEFITS.map((b) => (
                        <li key={b.title} className="why-card">
              <span className="why-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {b.icon}
                </svg>
              </span>
                            <h3 className="why-h">{b.title}</h3>
                            <p className="why-p">{b.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                          */
/* ------------------------------------------------------------------ */
function ClosingCta() {
    return (
        <section id="demo" className="cta" aria-labelledby="cta-title">
            <div className="cta-panel">
                <h2 id="cta-title" className="cta-title">
                    Build your first offer in minutes. See exactly what it earns.
                </h2>
                <div className="cta-actions">
                    <a href="#trial" className="cta-btn cta-btn--primary">Start free trial</a>
                    <a href="#book-demo" className="cta-btn cta-btn--ghost">Book a demo</a>
                </div>
            </div>
        </section>
    );
}

export default function HowItWorks() {
    return (
        <>
            <Process />
            <Why />
            <ClosingCta />
        </>
    );
}