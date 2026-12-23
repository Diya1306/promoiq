import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaMicrosoft, FaShopify } from "react-icons/fa";

const icons = {
    Google: <FcGoogle />,
    Microsoft: <FaMicrosoft className="text-[#00A4EF]" />,
    Shopify: <FaShopify className="text-[#95BF47]" />,
};

const inputCls =
    "w-full rounded-lg bg-[#DEF2F1]/60 px-3 py-1.5 text-sm text-[#17252A] outline-none focus:ring-2 focus:ring-[#3AAFA9] dark:bg-white/10 dark:text-[#FEFFFF]";
const primaryCls =
    "w-full rounded-lg bg-[#2B7A78] py-2 text-sm font-semibold text-white hover:bg-[#17252A] dark:hover:bg-[#236462]";
const linkCls = "font-semibold text-[#2B7A78] underline dark:text-[#3AAFA9]";

function Field({ label, ...props }) {
    return (
        <label className="block text-xs font-medium">
            {label}
            <input className={`${inputCls} mt-1`} required {...props} />
        </label>
    );
}

function Password({ id, autoComplete, hint, aside }) {
    const [show, setShow] = useState(false);
    return (
        <div className="text-xs">
            <div className="mb-1 flex justify-between font-medium">
                <label htmlFor={id}>Password</label>
                {aside}
            </div>
            <div className="relative">
                <input id={id} name="password" type={show ? "text" : "password"}
                       autoComplete={autoComplete} minLength={hint ? 8 : undefined}
                       required className={`${inputCls} pr-14`} />
                <button type="button" onClick={() => setShow(!show)}
                        aria-label={show ? "Hide password" : "Show password"}
                        className={`absolute right-3 top-1.5 ${linkCls}`}>
                    {show ? "Hide" : "Show"}
                </button>
            </div>
            {hint && <p className="mt-1 opacity-70">{hint}</p>}
        </div>
    );
}

function Social({ verb, providers }) {
    return (
        <div className="flex justify-center gap-3">
            {providers.map((p) => (
                <button key={p} type="button" onClick={() => console.log("OAuth:", p)}
                        aria-label={`${verb} with ${p}`} title={`${verb} with ${p}`}
                        className="grid h-10 w-10 place-items-center rounded-lg border border-[#2B7A78]/40 text-xl hover:bg-[#DEF2F1] dark:hover:bg-white/10">
                    {icons[p]}
                </button>
            ))}
        </div>
    );
}

const Divider = ({ text }) => (
    <p className="text-center text-xs opacity-60">{text}</p>
);

export default function AuthPage({ startWithSignUp = false }) {
    const [isSignUp, setIsSignUp] = useState(startWithSignUp);

    const submit = (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        console.log(isSignUp ? "Sign up" : "Sign in", data); // call your API here
    };

    // Both forms sit in the left half and slide right for sign up
    const formCls = (active) =>
        `flex w-full flex-col justify-center gap-2 px-6 py-5 transition-all duration-700 motion-reduce:transition-none md:absolute md:inset-y-0 md:left-0 md:w-1/2 md:px-7 ${
            isSignUp ? "md:translate-x-full" : ""
        } ${active ? "opacity-100" : "max-md:hidden md:invisible md:opacity-0"}`;

    const switcher = (text, action) => (
        <p className="text-center text-xs">
            {text}{" "}
            <button type="button" className={linkCls} onClick={() => setIsSignUp(!isSignUp)}>
                {action}
            </button>
        </p>
    );

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#DEF2F1] p-4 dark:bg-[#17252A]">
            <div className="relative w-full max-w-[720px] overflow-hidden rounded-3xl bg-[#FEFFFF] text-[#17252A] shadow-2xl md:min-h-[580px] dark:bg-[#1d3037] dark:text-[#FEFFFF]">
                <form onSubmit={submit} className={formCls(!isSignUp)}>
                    <h1 className="text-center text-xl font-bold">Sign in to PromoIQ</h1>
                    <Social verb="Sign in" providers={["Google", "Microsoft", "Shopify"]} />
                    <Divider text="or sign in with email" />
                    <Field label="Email address" name="email" type="email" autoComplete="email" />
                    <Password id="signin-password" autoComplete="current-password"
                              aside={<a href="/forgot-password" className={linkCls}>Forgot password?</a>} />
                    <label className="flex items-center gap-2 text-xs">
                        <input type="checkbox" name="remember" className="accent-[#2B7A78]" />
                        Remember me
                    </label>
                    <button type="submit" className={primaryCls}>Sign in</button>
                    {switcher("New to PromoIQ?", "Create account")}
                </form>

                <form onSubmit={submit} className={formCls(isSignUp)}>
                    <h1 className="text-center text-xl font-bold">Create your account</h1>
                    <Social verb="Continue" providers={["Google", "Shopify"]} />
                    <Divider text="or sign up with email" />
                    <Field label="Work email" name="email" type="email" autoComplete="email" />
                    <Password id="signup-password" autoComplete="new-password" hint="Use at least 8 characters." />
                    <Field label="Full name" name="fullName" autoComplete="name" />
                    <Field label="Company or store name" name="company" autoComplete="organization" />
                    <label className="flex items-center gap-2 text-xs">
                        <input type="checkbox" name="marketing" className="accent-[#2B7A78]" />
                        Send me product updates (optional)
                    </label>
                    <button type="submit" className={primaryCls}>Create account</button>
                    <p className="text-center text-xs opacity-80">
                        By signing up, you agree to our <a href="/terms" className={linkCls}>Terms</a> and{" "}
                        <a href="/privacy" className={linkCls}>Privacy Policy</a>.
                    </p>
                    {switcher("Already have an account?", "Sign in")}
                </form>

                {/* Sliding colour panel (desktop only) */}
                <aside
                    className={`absolute inset-y-0 left-1/2 z-10 hidden w-1/2 flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#2B7A78] to-[#17252A] px-8 text-center text-white transition-all duration-700 motion-reduce:transition-none md:flex ${
                        isSignUp
                            ? "-translate-x-full rounded-r-[100px]"
                            : "rounded-l-[100px]"
                    }`}
                >
                    <h2 className="text-2xl font-bold">
                        {isSignUp ? "Welcome back" : "Know what your promotions earn"}
                    </h2>
                    <p className="text-sm">
                        {isSignUp
                            ? "Sign in to check your promotion performance and ROI."
                            : "Create a PromoIQ account to track promotion performance and ROI."}
                    </p>
                    <button type="button" onClick={() => setIsSignUp(!isSignUp)}
                            className="rounded-lg border border-white px-8 py-2 text-sm font-semibold hover:bg-white/10">
                        {isSignUp ? "Sign in" : "Sign up"}
                    </button>
                </aside>
            </div>
        </main>
    );
}