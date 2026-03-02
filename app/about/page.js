import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import styles from "./page.module.css";

export const metadata = {
    title: "About | MicroDevCode",
    description: "Learn about MicroDevCode — the platform for practicing real backend systems. Meet the team and our mission.",
};

// Replace with your real team/owner info and image paths
const FOUNDER = {
    name: "Shivam Thorat",
    role: "Founder & Lead",
    bio: "Building tools that help developers master backend engineering through real-world challenges. Previously worked on distributed systems and developer platforms.",
    image: "/founder.png",
    email: "shivamthorat2103@gmail.com",
    twitter: "microdevcode",
    github: "microdevcode",
    linkedin: "microdevcode",
};

const VALUES = [
    {
        title: "Real skills, not toy problems",
        description: "Every challenge mirrors production: APIs, databases, caching, and performance constraints.",
    },
    {
        title: "Framework-agnostic practice",
        description: "Use Express, FastAPI, Spring Boot, Go, or Rust. We evaluate behavior, not stack.",
    },
    {
        title: "Transparent evaluation",
        description: "Get clear feedback on correctness, latency, and architecture — not just pass/fail.",
    },
];

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className={styles.container}>
                    <Link href="/" className={styles.back}>
                        ← Back to home
                    </Link>

                    {/* Hero — What is MicroDevCode */}
                    <header className={styles.hero}>
                        <span className={styles.badge}>About</span>
                        <h1 className={styles.title}>
                            What is <span className={styles.accent}>MicroDevCode</span>?
                        </h1>
                        <p className={styles.lead}>
                            MicroDevCode is a practice platform for backend engineers. We focus on real systems:
                            APIs, microservices, databases, caching, and performance — the skills that matter in
                            interviews and on the job. No toy problems; just production-style challenges with
                            automated evaluation and clear feedback.
                        </p>
                    </header>

                    {/* Mission */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Our mission</h2>
                        <p className={styles.sectionText}>
                            Most developers learn syntax from tutorials but struggle when asked to design a rate limiter,
                            an OTP service, or a high-throughput API. We built MicroDevCode to close that gap: practice
                            the same kinds of problems you&apos;ll see in system design and backend interviews, with
                            real code, real constraints, and real feedback.
                        </p>
                    </section>

                    {/* Team / Owner */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Who we are</h2>
                        <div className={styles.teamCard}>
                            <div className={styles.photoWrapper}>
                                {FOUNDER.image ? (
                                    <Image
                                        src={FOUNDER.image}
                                        alt={FOUNDER.name}
                                        width={160}
                                        height={160}
                                        className={styles.photo}
                                        priority
                                    />
                                ) : (
                                    <div className={styles.photoPlaceholder} aria-hidden="true">
                                        {FOUNDER.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)
                                            .toUpperCase()}
                                    </div>
                                )}
                            </div>
                            <div className={styles.teamInfo}>
                                <h3 className={styles.teamName}>{FOUNDER.name}</h3>
                                <p className={styles.teamRole}>{FOUNDER.role}</p>
                                <p className={styles.teamBio}>{FOUNDER.bio}</p>
                                <div className={styles.socials}>
                                    {FOUNDER.email && (
                                        <a href={`mailto:${FOUNDER.email}`} className={styles.socialLink} aria-label="Email">
                                            Email
                                        </a>
                                    )}
                                    {FOUNDER.twitter && (
                                        <a
                                            href={`https://twitter.com/${FOUNDER.twitter}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.socialLink}
                                            aria-label="Twitter"
                                        >
                                            Twitter
                                        </a>
                                    )}
                                    {FOUNDER.github && (
                                        <a
                                            href={`https://github.com/${FOUNDER.github}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.socialLink}
                                            aria-label="GitHub"
                                        >
                                            GitHub
                                        </a>
                                    )}
                                    {FOUNDER.linkedin && (
                                        <a
                                            href={`https://linkedin.com/in/${FOUNDER.linkedin}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.socialLink}
                                            aria-label="LinkedIn"
                                        >
                                            LinkedIn
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Values */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>What we believe</h2>
                        <ul className={styles.valuesList}>
                            {VALUES.map((item, i) => (
                                <li key={i} className={styles.valueItem}>
                                    <h4 className={styles.valueTitle}>{item.title}</h4>
                                    <p className={styles.valueText}>{item.description}</p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Contact / CTA */}
                    <section className={styles.ctaSection}>
                        <p className={styles.ctaText}>
                            Have questions or feedback? We&apos;d love to hear from you.
                        </p>
                        <Link href="mailto:hello@microdevcode.com" className={styles.ctaLink}>
                            hello@microdevcode.com
                        </Link>
                    </section>

                    <p className={styles.footerNote}>
                        <Link href="/" className={styles.footerLink}>Home</Link>
                        {" · "}
                        <Link href="/problems" className={styles.footerLink}>Problems</Link>
                        {" · "}
                        <Link href="/terms" className={styles.footerLink}>Terms</Link>
                        {" · "}
                        <Link href="/privacy" className={styles.footerLink}>Privacy</Link>
                        <br />
                        © {new Date().getFullYear()} MicroDevCode. All rights reserved.
                    </p>
                </div>
            </main>
        </>
    );
}
