import Link from "next/link";
import styles from "../legal.module.css";

export const metadata = {
    title: "Privacy Policy | MicroDevCode",
    description: "Learn how MicroDevCode collects, uses, and protects your personal data.",
};

export default function PrivacyPage() {
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <Link href="/" className={styles.back}>
                    ← Back to home
                </Link>

                <header className={styles.header}>
                    <div className={styles.badge}>Legal</div>
                    <h1 className={styles.title}>Privacy Policy</h1>
                    <p className={styles.meta}>Last updated: February 21, 2026</p>
                </header>

                <div className={styles.content}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Introduction</h2>
                        <p className={styles.sectionText}>
                            MicroDevCode (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to
                            protecting your personal information. This Privacy Policy explains what data we
                            collect, how we use it, and your rights regarding your data.
                        </p>
                        <div className={styles.highlight}>
                            We do not sell your personal data to third parties. We collect only what is needed
                            to operate and improve the platform.
                        </div>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Information We Collect</h2>
                        <p className={styles.sectionText}>We may collect the following types of information:</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <strong style={{ color: 'var(--text-primary)' }}>Account information</strong> — name, email address, and password (stored hashed)
                            </li>
                            <li className={styles.listItem}>
                                <strong style={{ color: 'var(--text-primary)' }}>OAuth data</strong> — if you sign in via Google, GitHub, or LinkedIn, we receive your name, email, and profile picture from those providers
                            </li>
                            <li className={styles.listItem}>
                                <strong style={{ color: 'var(--text-primary)' }}>Usage data</strong> — pages visited, challenges attempted, code submissions, and performance metrics
                            </li>
                            <li className={styles.listItem}>
                                <strong style={{ color: 'var(--text-primary)' }}>Device & log data</strong> — IP address, browser type, operating system, and access timestamps
                            </li>
                            <li className={styles.listItem}>
                                <strong style={{ color: 'var(--text-primary)' }}>Payment information</strong> — handled by our payment provider; we do not store card details
                            </li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>How We Use Your Information</h2>
                        <p className={styles.sectionText}>We use your information to:</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Create and manage your account</li>
                            <li className={styles.listItem}>Provide access to challenges, results, and personalised feedback</li>
                            <li className={styles.listItem}>Process payments and manage subscriptions</li>
                            <li className={styles.listItem}>Send transactional emails (e.g., account confirmation, password reset)</li>
                            <li className={styles.listItem}>Improve platform performance and fix bugs</li>
                            <li className={styles.listItem}>Detect and prevent fraud or abuse</li>
                            <li className={styles.listItem}>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Cookies & Tracking</h2>
                        <p className={styles.sectionText}>
                            We use cookies and similar tracking technologies to keep you logged in, remember
                            your preferences, and analyse how the platform is used. You can control cookie
                            settings in your browser, but disabling cookies may affect platform functionality.
                        </p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Essential cookies — required for authentication and core features</li>
                            <li className={styles.listItem}>Analytics cookies — help us understand user behaviour (anonymised)</li>
                            <li className={styles.listItem}>Preference cookies — remember your settings and theme preferences</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Sharing Your Information</h2>
                        <p className={styles.sectionText}>
                            We do not sell, rent, or trade your personal data. We may share data with trusted
                            third-party services only as needed to operate the platform:
                        </p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Cloud hosting providers (for infrastructure)</li>
                            <li className={styles.listItem}>Payment processors (for billing)</li>
                            <li className={styles.listItem}>Analytics services (anonymised data only)</li>
                            <li className={styles.listItem}>Law enforcement, when required by law</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Data Retention</h2>
                        <p className={styles.sectionText}>
                            We retain your personal data for as long as your account is active or as needed to
                            provide services. If you delete your account, we will delete your personal data
                            within 30 days, except where retention is required by law.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Your Rights</h2>
                        <p className={styles.sectionText}>Depending on your location, you may have the right to:</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Access the personal data we hold about you</li>
                            <li className={styles.listItem}>Request correction of inaccurate data</li>
                            <li className={styles.listItem}>Request deletion of your data (&quot;right to be forgotten&quot;)</li>
                            <li className={styles.listItem}>Object to or restrict certain processing activities</li>
                            <li className={styles.listItem}>Request a portable copy of your data</li>
                            <li className={styles.listItem}>Withdraw consent at any time where processing is based on consent</li>
                        </ul>
                        <p className={styles.sectionText} style={{ marginTop: '0.85rem' }}>
                            To exercise any of these rights, email us at{" "}
                            <Link href="mailto:privacy@microdevcode.com" className={styles.footerLink}>
                                privacy@microdevcode.com
                            </Link>.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Security</h2>
                        <p className={styles.sectionText}>
                            We implement industry-standard security measures including encryption in transit (TLS),
                            hashed passwords, and access controls. However, no system is completely secure.
                            We encourage you to use a strong, unique password and enable any available
                            two-factor authentication.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Children&apos;s Privacy</h2>
                        <p className={styles.sectionText}>
                            MicroDevCode is not directed at children under 13. We do not knowingly collect
                            personal data from children under 13. If you believe a child has provided us with
                            their data, please contact us immediately.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Changes to This Policy</h2>
                        <p className={styles.sectionText}>
                            We may update this Privacy Policy periodically. We will notify you of significant
                            changes via email or a notice on the platform. Your continued use of the platform
                            after changes are posted constitutes your acceptance.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Contact Us</h2>
                        <p className={styles.sectionText}>
                            If you have questions or concerns about this Privacy Policy, please reach out at{" "}
                            <Link href="mailto:privacy@microdevcode.com" className={styles.footerLink}>
                                privacy@microdevcode.com
                            </Link>.
                        </p>
                    </section>
                </div>

                <p className={styles.footerNote}>
                    For our usage rules, see the{" "}
                    <Link href="/terms" className={styles.footerLink}>Terms of Service</Link>.
                    <br />© {new Date().getFullYear()} MicroDevCode. All rights reserved.
                </p>
            </div>
        </main>
    );
}
