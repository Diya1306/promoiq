import { useEffect, useRef, useState } from "react";
import "./Problem.css";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView() {
    const ref = useRef(null);
    const [seen, setSeen] = useState(false);
    useEffect(() => {
        if (!("IntersectionObserver" in window)) return setSeen(true);
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                setSeen(true);
                io.disconnect();
            }
        }, { threshold: 0.15 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, []);
    return [ref, seen];
}

function Reveal({ className = "", children }) {
    const [ref, seen] = useInView();
    return <div ref={ref} className={`reveal ${seen ? "is-visible" : ""} ${className}`}>{children}</div>;
}

const Card = ({ className = "", children }) => (
    <div className={`lift rounded-2xl border border-line bg-card p-4 shadow-[0_18px_34px_-22px_rgb(var(--c-ink)/0.55)] ${className}`}>
        {children}
    </div>
);

const Chip = ({ children, solid }) => (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${solid ? "bg-brand text-on-brand" : "bg-sage text-ink"}`}>
        {children}
    </span>
);

function Developer() {
    return (
        <div className="w-full">
            <svg viewBox="0 0 220 130" className="mx-auto w-4/5" aria-hidden="true">
                <circle cx="110" cy="24" r="16" className="fill-ink" />
                <path d="M78 80c0-50 64-50 64 0z" className="fill-leaf" />
                <rect x="55" y="62" width="110" height="58" rx="7" className="fill-ink" />
                <path d="M68 78h40M76 90h58M76 102h30" className="stroke-leaf" strokeWidth="4" strokeLinecap="round" />
                <path d="M38 122h144" className="stroke-brand" strokeWidth="7" strokeLinecap="round" />
            </svg>
            <Card className="ml-auto mt-3 w-3/4">
                <p className="mb-2 text-sm font-bold">Coupon: FESTIVE20</p>
                <Chip>Edit code</Chip> <Chip>Test</Chip> <Chip solid>Deploy</Chip>
            </Card>
        </div>
    );
}

function Mistake() {
    return (
        <Card className="w-full max-w-xs">
            <div className="flex items-center justify-between text-3xl font-extrabold">
                <span className="text-ink-soft line-through">10%</span>
                <span aria-hidden="true">→</span>
                <span>50% off</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink text-lg">!</span>
            </div>
            <p className="mt-4 text-sm font-bold">Change history</p>
            {["Who changed it?", "What changed?", "When?"].map((t) => (
                <p key={t} className="mt-2 flex justify-between rounded-lg bg-sage px-3 py-2 text-xs">
                    <span>{t}</span><span className="font-bold">Unknown</span>
                </p>
            ))}
        </Card>
    );
}

function Collision() {
    return (
        <div className="w-full max-w-xs">
            {["Welcome coupon", "Category sale", "Loyalty reward"].map((t, i) => (
                <Card key={t} className={`relative -mb-3 w-4/5 text-sm font-bold ${["", "ml-[20%]", "ml-[8%]"][i]}`}>{t}</Card>
            ))}
            <Card className="relative mt-8 text-sm">
                <p className="flex justify-between"><span>Customer sees</span><b>Price A</b></p>
                <p className="flex justify-between"><span>System calculates</span><b>Price B</b></p>
                <p className="mt-2 text-center"><Chip solid>Pricing conflict</Chip></p>
            </Card>
        </div>
    );
}

function Counter() {
    const [ref, seen] = useInView();
    const [count, setCount] = useState(70);
    useEffect(() => {
        if (!seen) return;
        if (reducedMotion()) return setCount(112);
        const id = setInterval(() => setCount((c) => {
            if (c >= 111) clearInterval(id);
            return Math.min(c + 1, 112);
        }), 60);
        return () => clearInterval(id);
    }, [seen]);
    const over = count > 100;
    return (
        <div ref={ref} className="w-full max-w-xs">
            <Card>
                <p className="text-sm font-bold">Example coupon redemptions</p>
                <p className="mt-2 text-5xl font-extrabold tabular-nums">{count}<span className="text-xl text-ink-soft"> / 100</span></p>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-sage">
                    <div className={`h-full ${over ? "bg-ink" : "bg-brand"}`} style={{ width: `${Math.min(count, 100)}%` }} />
                </div>
                <p className="mt-3"><Chip solid={over}>{over ? "Limit exceeded" : "Approaching limit"}</Chip></p>
            </Card>
        </div>
    );
}

function Abandoned() {
    return (
        <div className="w-full max-w-xs text-center">
            <svg viewBox="0 0 120 90" className="mx-auto w-3/5 stroke-brand" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 12h16l12 46h52l12-34H31" />
                <circle cx="46" cy="76" r="6" />
                <circle cx="82" cy="76" r="6" />
            </svg>
            <Card className="mt-4 text-left">
                <p className="flex items-center justify-between text-sm font-bold">ONE-TIME <Chip solid>Redeemed</Chip></p>
                <p className="mt-2 text-xs text-ink-soft">Payment not completed. No order placed.</p>
            </Card>
        </div>
    );
}

function SameDiscount() {
    return (
        <div className="grid w-full max-w-sm gap-3">
            {["Loyal, pays full price", "Buys only during sales", "Occasional shopper"].map((t) => (
                <Card key={t} className="flex items-center gap-3">
                    <svg width="32" height="32" viewBox="0 0 24 24" className="shrink-0 fill-leaf" aria-hidden="true">
                        <circle cx="12" cy="7" r="5" />
                        <path d="M2 23c0-13 20-13 20 0z" />
                    </svg>
                    <span className="flex-1 text-sm font-semibold">{t}</span>
                    <Chip solid>20% off</Chip>
                </Card>
            ))}
        </div>
    );
}

const PROBLEMS = [
    {
        title: "Every new offer needs a developer",
        text: "Want to launch a festive sale or change a coupon? Someone has to edit the code, test it, and deploy it. A five-minute marketing change turns into a multi-day wait, and every release brings the risk of breaking something else.",
        Visual: Developer,
        alt: "Developer coding on a laptop beside a coupon configuration card",
    },
    {
        title: "One small mistake can cost a fortune",
        text: "A single extra zero can turn a 10% discount into 50% off. Without a clear history of what changed, who changed it, and when, nobody can find the mistake quickly—and rolling it back feels risky.",
        Visual: Mistake,
        alt: "Discount changed from 10% to 50%, with a warning and an unclear change history",
    },
    {
        title: "Offers collide at checkout",
        text: "A cart can qualify for a welcome coupon, a category sale, and a loyalty reward at the same time. Without clear stacking rules, the customer sees one price, the system calculates another, and support has to fix the mess after the order is placed.",
        Visual: Collision,
        alt: "Overlapping coupons causing a checkout pricing conflict",
    },
    {
        title: "Limited coupons don't stay limited",
        text: "When hundreds of shoppers use a limited coupon at the same moment, the limit can break. The coupon gets redeemed more times than planned, and the budget disappears before the campaign is supposed to end.",
        Visual: Counter,
        alt: "Example redemption counter exceeding its limit of 100",
    },
    {
        title: "Unpaid carts burn through coupons",
        text: "A shopper applies a one-time coupon, reaches checkout, and then leaves without paying. The coupon is marked as used even though no order was placed—so the customer cannot use it later, and the offer is wasted.",
        Visual: Abandoned,
        alt: "Abandoned cart with a coupon wrongly marked as redeemed",
    },
    {
        title: "The same discount goes to everyone",
        text: "Loyal customers who pay full price receive the same 20% off as people who only buy during sales. The store gives away discounts it did not need to give—and slowly trains customers to wait for the next offer.",
        Visual: SameDiscount,
        alt: "Different customer profiles receiving the same 20% discount",
    },
];

export default function Problem() {
    return (
        <section id="problem" aria-labelledby="problem-title" className="scroll-mt-[72px] overflow-hidden bg-page py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <Reveal className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-bold tracking-widest text-brand">THE PROBLEM</p>
                    <h2 id="problem-title" className="mt-3 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        Discounts should grow your business—not create chaos
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
                        Online stores run dozens of offers every month: welcome coupons, seasonal sales, loyalty rewards, flash deals, and bundle discounts. But most discount systems were never built to handle this many rules. The result is a trail of manual work, lost revenue, and frustrated customers.
                    </p>
                </Reveal>

                {PROBLEMS.map(({ title, text, Visual, alt }, i) => (
                    <Reveal key={title} className="mt-16 grid items-center gap-8 sm:mt-24 lg:grid-cols-2 lg:gap-16">
                        <div className={i % 2 ? "" : "lg:order-2"}>
                            <h3 className="font-display text-2xl font-extrabold leading-snug sm:text-3xl">
                                <span className="mb-2 block text-base text-brand">{String(i + 1).padStart(2, "0")}.</span>
                                {title}
                            </h3>
                            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{text}</p>
                        </div>
                        <div role="img" aria-label={alt} className={`flex min-h-[340px] items-center justify-center rounded-[2rem] bg-sage/60 p-5 sm:p-8 ${i % 2 ? "" : "lg:order-1"}`}>
                            <Visual />
                        </div>
                    </Reveal>
                ))}

                <Reveal className="mt-20 rounded-[2rem] bg-brand px-6 py-12 text-center text-on-brand sm:mt-28 sm:px-12 sm:py-16">
                    <h3 className="font-display text-3xl font-extrabold sm:text-5xl">The real cost</h3>
                    <p className="mx-auto mt-5 max-w-3xl text-lg font-semibold leading-relaxed sm:text-xl">
                        Behind every promotion is a system held together by manual edits, scattered rules, and hope. Marketing moves slowly, finance cannot see what each offer actually earned, and customers get inconsistent prices. PromoIQ replaces that fragile setup with clear rules, safe controls, and discounts that are measured by profit—not guesswork.
                    </p>
                </Reveal>
            </div>
        </section>
    );
}