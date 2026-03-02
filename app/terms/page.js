import Link from "next/link";
import styles from "../legal.module.css";

export const metadata = {
    title: "Terms of Service | MicroDevCode",
    description: "Read the terms and conditions for using MicroDevCode.",
};

export default function TermsPage() {
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <Link href="/" className={styles.back}>
                    ← Back to home
                </Link>

                <header className={styles.header}>
                    <div className={styles.badge}>Legal</div>
                    <h1 className={styles.title}>Terms of Service</h1>
                    <p className={styles.meta}>Last updated: February 21, 2026</p>
                </header>

                <div className={styles.content}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Agreement to Terms</h2>
                        <p className={styles.sectionText}>
                            By accessing or using MicroDevCode (&quot;the Platform&quot;), you agree to be
                            bound by these Terms of Service. If you do not agree to these terms, please
                            do not use the Platform.
                        </p>
                        <div className={styles.highlight}>
                            These terms apply to all visitors, users, and others who access or use the Platform.
                        </div>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Use of the Platform</h2>
                        <p className={styles.sectionText}>You agree to use MicroDevCode only for lawful purposes. You must not:</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Attempt to gain unauthorised access to any part of the Platform</li>
                            <li className={styles.listItem}>Upload or distribute malicious code, exploits, or harmful content</li>
                            <li className={styles.listItem}>Abuse, harass, or harm other users</li>
                            <li className={styles.listItem}>Scrape or automate excessive requests against our infrastructure</li>
                            <li className={styles.listItem}>Impersonate any person, company, or entity</li>
                            <li className={styles.listItem}>Use the Platform in violation of any applicable law or regulation</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Accounts</h2>
                        <p className={styles.sectionText}>
                            When you create an account, you are responsible for maintaining the confidentiality
                            of your credentials and for all activities that occur under your account. You agree
                            to notify us immediately at <Link href="mailto:support@microdevcode.com" className={styles.footerLink}>support@microdevcode.com</Link> of
                            any unauthorised use.
                        </p>
                        <p className={styles.sectionText}>
                            We reserve the right to terminate or suspend accounts that violate these terms
                            without prior notice.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Intellectual Property</h2>
                        <p className={styles.sectionText}>
                            All content on MicroDevCode — including challenges, problem sets, editorial solutions,
                            platform code, and branding — is owned by MicroDevCode or its licensors and is protected
                            by copyright and intellectual property laws.
                        </p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>You may not reproduce, distribute, or create derivative works from our content without permission</li>
                            <li className={styles.listItem}>Code you write as part of challenge submissions remains yours</li>
                            <li className={styles.listItem}>By submitting solutions, you grant us a limited licence to display your code for educational purposes</li>
                        </ul>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Subscriptions & Payments</h2>
                        <p className={styles.sectionText}>
                            Some features of MicroDevCode may require a paid subscription. All payments are
                            processed securely through third-party providers. Subscription fees are non-refundable
                            except where required by applicable law. We reserve the right to change pricing with
                            30 days&apos; notice.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Disclaimer of Warranties</h2>
                        <p className={styles.sectionText}>
                            The Platform is provided &quot;as is&quot; without warranties of any kind, express or implied.
                            We do not warrant that the Platform will be uninterrupted, error-free, or free of
                            viruses. Your use of the Platform is at your own risk.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Limitation of Liability</h2>
                        <p className={styles.sectionText}>
                            To the maximum extent permitted by law, MicroDevCode shall not be liable for any
                            indirect, incidental, special, consequential, or punitive damages arising from your
                            use of, or inability to use, the Platform.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Changes to These Terms</h2>
                        <p className={styles.sectionText}>
                            We may update these Terms of Service from time to time. We will notify registered
                            users of material changes via email or a prominent notice on the Platform. Continued
                            use of the Platform after changes constitutes your acceptance of the new terms.
                        </p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Contact Us</h2>
                        <p className={styles.sectionText}>
                            If you have any questions about these Terms, please contact us at{" "}
                            <Link href="mailto:legal@microdevcode.com" className={styles.footerLink}>
                                legal@microdevcode.com
                            </Link>.
                        </p>
                    </section>
                </div>

                <p className={styles.footerNote}>
                    By using MicroDevCode you agree to these Terms of Service and our{" "}
                    <Link href="/privacy" className={styles.footerLink}>Privacy Policy</Link>.
                    <br />© {new Date().getFullYear()} MicroDevCode. All rights reserved.
                </p>
            </div>
        </main>
    );
}
