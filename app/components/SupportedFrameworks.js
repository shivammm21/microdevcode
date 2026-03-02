import Link from "next/link";
import Image from "next/image";
import styles from "./SupportedFrameworks.module.css";

// Simple Icons CDN: https://cdn.simpleicons.org/{slug}/{color}
const FRAMEWORKS = [
    { id: "express", label: "Express.js", lang: "Node.js", color: "#68a063", icon: "express" },
    { id: "fastapi", label: "FastAPI", lang: "Python", color: "#009485", icon: "fastapi" },
    { id: "flask", label: "Flask", lang: "Python", color: "#3c7dd9", icon: "flask" },
    { id: "django", label: "Django REST", lang: "Python", color: "#092e20", icon: "django" },
    { id: "spring", label: "Spring Boot", lang: "Java", color: "#6aad3d", icon: "springboot" },
    { id: "gin", label: "Gin", lang: "Go", color: "#00acd7", icon: "go" },
    { id: "fiber", label: "Fiber", lang: "Go", color: "#00acd7", icon: "go" },
    { id: "actix", label: "Actix Web", lang: "Rust", color: "#ce412b", icon: "rust" },
    { id: "laravel", label: "Laravel", lang: "PHP", color: "#ff2d20", icon: "laravel" },
];

function logoUrl(slug, color) {
    const hex = color.replace("#", "");
    return `https://cdn.simpleicons.org/${slug}/${hex}`;
}

export default function SupportedFrameworks() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Frameworks we support</h2>
                    <p className={styles.subtitle}>
                        Practice in your preferred stack. We provide starter code and evaluate your solution regardless of framework.
                    </p>
                </div>

                <div className={styles.grid}>
                    {FRAMEWORKS.map((fw) => (
                        <div key={fw.id} className={styles.card}>
                            <div className={styles.logo}>
                                <Image
                                    src={logoUrl(fw.icon, fw.color)}
                                    alt=""
                                    width={32}
                                    height={32}
                                    className={styles.logoImg}
                                    unoptimized
                                />
                            </div>
                            <div className={styles.cardContent}>
                                <span className={styles.label}>{fw.label}</span>
                                <span className={styles.lang}>{fw.lang}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <Link href="/problems" className={styles.ctaLink}>
                        View challenges →
                    </Link>
                </div>
            </div>
        </section>
    );
}
