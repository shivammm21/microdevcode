import styles from './WhyMicroDev.module.css';

export default function WhyMicroDev() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.grid}`}>
                <div>
                    <h2 className={styles.title}>
                        Why most developers fail <br />
                        backend interviews.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.7' }}>
                        Tutorials teach you syntax, but they don't teach you systems.
                        Building a Todo App doesn't prepare you for race conditions,
                        distributed transactions, or optimizing p99 latency.
                    </p>
                </div>

                <div>
                    <div className={`${styles.comparisonBox} ${styles.bad}`}>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <span className={styles.icon}>❌</span>
                                <span className={styles.badText}>Tutorials don't test real skills</span>
                            </li>
                            <li className={styles.listItem}>
                                <span className={styles.icon}>❌</span>
                                <span className={styles.badText}>DSA-only platforms ignore backend reality</span>
                            </li>
                            <li className={styles.listItem}>
                                <span className={styles.icon}>❌</span>
                                <span className={styles.badText}>No feedback on code quality or architecture</span>
                            </li>
                        </ul>
                    </div>

                    <div className={`${styles.comparisonBox} ${styles.good}`}>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <span className={styles.icon}>✅</span>
                                <span className={styles.goodText}>Real microservices & constraints</span>
                            </li>
                            <li className={styles.listItem}>
                                <span className={styles.icon}>✅</span>
                                <span className={styles.goodText}>Production-grade performance checks</span>
                            </li>
                            <li className={styles.listItem}>
                                <span className={styles.icon}>✅</span>
                                <span className={styles.goodText}>Automated architectural review</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
