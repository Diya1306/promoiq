import { useEffect, useState } from "react";

/* Coordinate system for the lines and engine (viewBox units) */
const W = 440;
const H = 570;
const pctX = (v) => `${(v / W) * 100}%`;
const pctY = (v) => `${(v / H) * 100}%`;

const SRC_Y = 12;
const SRC_H = 84;
const SRC_W = 124;
const CX = 220;
const CY = 272;

const PATHS = {
    sales: "M72 96 C72 150 220 144 220 202",
    customer: "M220 96 L220 202",
    trade: "M368 96 C368 150 220 144 220 202",
    out: "M220 342 L220 436",
};

const icon = (d) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {d}
    </svg>
);

const SOURCES = [
    {
        label: "Sales data",
        x: 10,
        icon: icon(<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />),
    },
    {
        label: "Customer data",
        x: 158,
        icon: icon(
            <>
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.8.7 3 2.4 3.5 5.2" />
            </>
        ),
    },
    {
        label: "Trade spend",
        x: 306,
        icon: icon(
            <>
                <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
                <circle cx="7.5" cy="7.5" r="1.2" />
            </>
        ),
    },
];

const DECISIONS = [
    {
        title: "15% off multipack, weeks 2 to 4",
        detail: "Forecast lift +12%, margin +2.2 pts",
        verdict: "proceed",
    },
    {
        title: "Cut display discount from 25% to 18%",
        detail: "Same forecast lift, less trade spend",
        verdict: "revise",
    },
    {
        title: "Offer only to lapsed customers",
        detail: "Stops full-price buyers waiting for codes",
        verdict: "proceed",
    },
];

function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReduced(mq.matches);
        const onChange = (e) => setReduced(e.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);
    return reduced;
}

/* A glowing packet of data travelling along a path */
function Packet({ path, dur, begin }) {
    return (
        <g>
            <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={path} />
            <circle r="10" className="fill-leaf" opacity="0.25" />
            <circle r="4.5" className="fill-leaf" />
        </g>
    );
}

function Line({ d }) {
    return (
        <>
            <path d={d} fill="none" className="stroke-line" strokeWidth="2" />
            <path d={d} fill="none" className="flow-line stroke-brand" strokeWidth="2.5" strokeLinecap="round" />
        </>
    );
}

export default function PromoEngine() {
    const reduced = usePrefersReducedMotion();
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        if (reduced) return;
        const id = setInterval(() => setIdx((i) => (i + 1) % DECISIONS.length), 4600);
        return () => clearInterval(id);
    }, [reduced]);

    const d = DECISIONS[idx];
    const proceed = d.verdict === "proceed";

    return (
        <div
            className="relative mx-auto w-full"
            style={{
                aspectRatio: `${W} / ${H}`,
                /* never taller than the screen: fits in one view without scrolling */
                maxWidth: `min(420px, max(280px, calc((100svh - 170px) * ${W} / ${H})))`,
            }}
            role="group"
            aria-label="Sales, customer, and trade spend data flow into PromoIQ, which outputs an offer decision"
        >
            <svg
                viewBox={`0 0 ${W} ${H}`}
                className="absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="engine-fill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" style={{ stopColor: "rgb(var(--c-brand))" }} />
                        <stop offset="100%" style={{ stopColor: "rgb(var(--c-ink))" }} />
                    </linearGradient>
                    <radialGradient id="engine-glow">
                        <stop offset="0%" style={{ stopColor: "rgb(var(--c-leaf))", stopOpacity: 0.45 }} />
                        <stop offset="100%" style={{ stopColor: "rgb(var(--c-leaf))", stopOpacity: 0 }} />
                    </radialGradient>
                </defs>

                {/* connecting lines */}
                <Line d={PATHS.sales} />
                <Line d={PATHS.customer} />
                <Line d={PATHS.trade} />
                <Line d={PATHS.out} />
                <polygon points="213,424 227,424 220,436" className="fill-brand" />

                {/* data packets */}
                {!reduced && (
                    <>
                        <Packet path={PATHS.sales} dur="2.8s" begin="0s" />
                        <Packet path={PATHS.sales} dur="2.8s" begin="-1.4s" />
                        <Packet path={PATHS.customer} dur="2.4s" begin="-0.6s" />
                        <Packet path={PATHS.customer} dur="2.4s" begin="-1.8s" />
                        <Packet path={PATHS.trade} dur="3s" begin="-0.8s" />
                        <Packet path={PATHS.trade} dur="3s" begin="-2.3s" />
                        <Packet path={PATHS.out} dur="1.8s" begin="0s" />
                        <Packet path={PATHS.out} dur="1.8s" begin="-0.9s" />
                    </>
                )}

                {/* engine */}
                <circle cx={CX} cy={CY} r="120" fill="url(#engine-glow)" />
                <circle cx={CX} cy={CY} r="68" fill="none" className="pulse-ring stroke-brand" strokeWidth="2" />
                <circle cx={CX} cy={CY} r="68" fill="none" className="pulse-ring stroke-brand" strokeWidth="2" style={{ animationDelay: "-1.5s" }} />

                <g className="spin-slow">
                    <circle cx={CX} cy={CY} r="86" fill="none" className="stroke-leaf" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" />
                    <circle cx="306" cy="272" r="5" className="fill-leaf" />
                    <circle cx="177" cy="346.5" r="4" className="fill-brand" />
                    <circle cx="177" cy="197.5" r="4" className="fill-leaf" />
                </g>

                <circle cx={CX} cy={CY} r="66" fill="url(#engine-fill)" className="stroke-card" strokeWidth="5" />
                <rect x="207" y="260" width="6" height="10" rx="2" className="fill-on-brand" opacity="0.6" />
                <rect x="217" y="254" width="6" height="16" rx="2" className="fill-on-brand" opacity="0.8" />
                <rect x="227" y="248" width="6" height="22" rx="2" className="fill-on-brand" />
                <text x={CX} y="294" textAnchor="middle" className="fill-on-brand font-display" fontSize="16" fontWeight="700">
                    PromoIQ
                </text>
            </svg>

            {/* data sources */}
            {SOURCES.map((s) => (
                <div
                    key={s.label}
                    className="absolute flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-card px-1.5 text-center shadow-[0_14px_30px_-18px_rgb(var(--c-ink)/0.5)]"
                    style={{ left: pctX(s.x), top: pctY(SRC_Y), width: pctX(SRC_W), height: pctY(SRC_H) }}
                >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-sage text-brand">{s.icon}</span>
                    <span className="text-[12px] font-semibold leading-tight sm:text-sm">{s.label}</span>
                </div>
            ))}

            {/* offer decision */}
            <div
                key={idx}
                className="fade-in absolute flex flex-col justify-center rounded-2xl border border-line bg-card px-3.5 py-2 shadow-[0_24px_44px_-22px_rgb(var(--c-ink)/0.55)] sm:px-5"
                style={{ left: pctX(40), top: pctY(436), width: pctX(360), height: pctY(122) }}
            >
                <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-ink-soft sm:text-xs">Example decision</span>
                    <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold sm:text-xs ${
                            proceed ? "bg-brand text-on-brand" : "bg-signal text-[#17252A]"
                        }`}
                    >
            {proceed ? "Proceed" : "Revise"}
          </span>
                </div>
                <p className="mt-1 font-display text-sm font-bold leading-tight sm:text-lg">{d.title}</p>
                <p className="mt-0.5 text-[11px] text-ink-soft sm:text-sm">{d.detail}</p>
            </div>
        </div>
    );
}