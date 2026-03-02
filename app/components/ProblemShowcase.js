import Button from './ui/Button';
import styles from './ProblemShowcase.module.css';

export default function ProblemShowcase() {
    const problems = [
        {
            title: "OTP Verification Service",
            difficulty: "Beginner",
            tags: ["REST API", "Redis", "Auth"],
            latency: "<100ms",
            rps: "500",
            difficultyClass: styles.beginner
        },
        {
            title: "High-Speed User API",
            difficulty: "Intermediate",
            tags: ["Microservices", "Optimization", "Database"],
            latency: "<50ms",
            rps: "2k",
            difficultyClass: styles.intermediate
        },
        {
            title: "JWT Auth with Rate Limiting",
            difficulty: "Advanced",
            tags: ["Security", "Distributed Systems", "Lua"],
            latency: "<20ms",
            rps: "10k",
            difficultyClass: styles.advanced
        }
    ];

    return (
        <section className={styles.section}>
            <div className={`container`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Real-World Challenges</h2>
                    <p className={styles.subtitle}>Hand-picked problems to test your limits.</p>
                </div>

                <div className={styles.grid}>
                    {problems.map((problem, idx) => (
                        <div key={idx} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={`${styles.difficulty} ${problem.difficultyClass}`}>
                                    {problem.difficulty}
                                </span>
                                <h3 className={styles.problemTitle}>{problem.title}</h3>
                            </div>

                            <div className={styles.cardBody}>
                                <div className={styles.tags}>
                                    {problem.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>

                                <div className={styles.metrics}>
                                    <div className={styles.metricItem}>
                                        <span className={styles.metricLabel}>Latency Target</span>
                                        <span className={styles.metricValue}>{problem.latency}</span>
                                    </div>
                                    <div className={styles.metricItem}>
                                        <span className={styles.metricLabel}>Throughput</span>
                                        <span className={styles.metricValue}>{problem.rps} req/s</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <Button variant="secondary">View All Challenges</Button>
                </div>
            </div>
        </section>
    );
}
