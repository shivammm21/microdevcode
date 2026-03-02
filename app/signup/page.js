"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

function PasswordStrength({ password }) {
    const score = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) =>
        r.test(password)
    ).length;
    const labels = ["", "Weak", "Fair", "Good", "Strong"];
    const colors = ["", styles.weak, styles.fair, styles.good, styles.strong];
    if (!password) return null;
    return (
        <div className={styles.strengthWrapper}>
            <div className={styles.strengthBars}>
                {[1, 2, 3, 4].map((i) => (
                    <span
                        key={i}
                        className={`${styles.strengthBar} ${i <= score ? colors[score] : ""}`}
                    />
                ))}
            </div>
            <span className={`${styles.strengthLabel} ${colors[score]}`}>
                {labels[score]}
            </span>
        </div>
    );
}

export default function SignupPage() {
    const router = useRouter();
    const [form, setForm] = useState({ name: "", email: "", username: "", password: "", confirm: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirm) {
            setError("Passwords do not match.");
            return;
        }
        if (!agreed) {
            setError("Please accept the Terms of Service and Privacy Policy.");
            return;
        }
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim(),
                    username: form.username.trim() || undefined,
                    password: form.password,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Sign up failed.");
                setLoading(false);
                return;
            }
            router.push("/login?registered=1");
            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        }
        setLoading(false);
    };

    return (
        <main className={styles.page}>
            <div className={styles.grid} aria-hidden="true" />

            <div className={styles.card}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoAccent}>&gt;</span> microdevcode
                </Link>

                <h1 className={styles.heading}>Create your account</h1>
                <p className={styles.subheading}>
                    Free forever. No credit card required.
                </p>

                {/* Social OAuth */}
                <div className={styles.socialGroup}>
                    <button className={styles.socialBtn} id="signup-google" type="button">
                        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google
                    </button>

                    <button className={styles.socialBtn} id="signup-github" type="button">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                        Continue with GitHub
                    </button>

                    <button className={styles.socialBtn} id="signup-linkedin" type="button">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                        Continue with LinkedIn
                    </button>
                </div>

                {/* Divider */}
                <div className={styles.divider}>
                    <span className={styles.dividerLine} />
                    <span className={styles.dividerText}>or sign up with email</span>
                    <span className={styles.dividerLine} />
                </div>

                {/* Form */}
                {error && (
                    <div className={styles.errorBlock} role="alert">
                        {error}
                    </div>
                )}
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <div className={styles.field}>
                        <label htmlFor="name" className={styles.label}>Full name</label>
                        <input
                            id="name"
                            type="text"
                            className={styles.input}
                            placeholder="John Doe"
                            value={form.name}
                            onChange={set("name")}
                            required
                            autoComplete="name"
                            disabled={loading}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="email" className={styles.label}>Email address</label>
                        <input
                            id="email"
                            type="email"
                            className={styles.input}
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={set("email")}
                            required
                            autoComplete="email"
                            disabled={loading}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="username" className={styles.label}>Username <span className={styles.optional}>(optional)</span></label>
                        <input
                            id="username"
                            type="text"
                            className={styles.input}
                            placeholder="johndoe"
                            value={form.username}
                            onChange={set("username")}
                            autoComplete="username"
                            disabled={loading}
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="password" className={styles.label}>Password</label>
                        <div className={styles.passwordWrapper}>
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                className={styles.input}
                                placeholder="Min. 8 characters"
                            value={form.password}
                            onChange={set("password")}
                            required
                            autoComplete="new-password"
                            disabled={loading}
                            />
                            <button
                                type="button"
                                className={styles.eyeBtn}
                                onClick={() => setShowPassword((v) => !v)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                                        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                                        <line x1="1" y1="1" x2="23" y2="23" />
                                    </svg>
                                ) : (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        <PasswordStrength password={form.password} />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="confirm" className={styles.label}>Confirm password</label>
                        <input
                            id="confirm"
                            type={showPassword ? "text" : "password"}
                            className={`${styles.input} ${form.confirm && form.confirm !== form.password ? styles.inputError : ""
                                }`}
                            placeholder="Re-enter password"
                            value={form.confirm}
                            onChange={set("confirm")}
                            required
                            autoComplete="new-password"
                            disabled={loading}
                        />
                        {form.confirm && form.confirm !== form.password && (
                            <span className={styles.errorMsg}>Passwords do not match</span>
                        )}
                    </div>

                    {/* Terms */}
                    <label className={styles.checkboxLabel}>
                        <input
                            type="checkbox"
                            className={styles.checkbox}
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            id="terms"
                        />
                        <span>
                            I agree to the{" "}
                            <Link href="/terms" className={styles.termLink}>Terms of Service</Link>{" "}
                            and{" "}
                            <Link href="/privacy" className={styles.termLink}>Privacy Policy</Link>
                        </span>
                    </label>

                    <button type="submit" className={styles.submitBtn} id="signup-submit" disabled={loading}>
                        {loading ? "Creating account…" : "Create Account"}
                    </button>
                </form>

                <p className={styles.loginText}>
                    Already have an account?{" "}
                    <Link href="/login" className={styles.loginLink}>Sign in</Link>
                </p>
            </div>
        </main>
    );
}
