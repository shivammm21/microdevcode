import Button from './ui/Button';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.heroSection}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>
                        Coming Soon: Public Beta
                    </div>
                    <h1 className={styles.title}>
                        Practice Real Backend Systems. <br />
                        Not Toy Problems.
                    </h1>
                    <p className={styles.description}>
                        Build APIs, microservices, and high-performance systems just like production.
                        Master distributed systems through hands-on coding challenges.
                    </p>
                    <div className={styles.ctaGroup}>
                        <Button variant="primary">Start Practicing</Button>
                        <Button variant="secondary">View Challenges</Button>
                    </div>
                </div>

                <div className={styles.visual}>
                    <div className={styles.terminalHeader}>
                        <div className={`${styles.dot} ${styles.red}`}></div>
                        <div className={`${styles.dot} ${styles.yellow}`}></div>
                        <div className={`${styles.dot} ${styles.green}`}></div>
                    </div>
                    <div className={styles.codeBlock}>
                        <div><span className={styles.highlight}>GET</span> /api/v1/checkout <span className={styles.comment}># 42ms</span></div>
                        <div><span className={styles.highlight}>POST</span> /auth/verify-otp <span className={styles.comment}># 87ms</span></div>
                        <br />
                        <div>
                            <span className={styles.highlight}>func</span> HandleRequest(ctx) {"{"}
                        </div>
                        <div style={{ paddingLeft: '1rem' }}>
                            go <span className={styles.highlight}>ProcessPayment</span>(ctx)
                        </div>
                        <div style={{ paddingLeft: '1rem' }}>
                            <span className={styles.highlight}>await</span> Cache.Set(<span className={styles.string}>"user_123"</span>, data)
                        </div>
                        <div>{"}"}</div>
                    </div>

                    <div className={styles.nodeContainer}>
                        <div className={styles.serviceNode}>
                            <div className={styles.statusDot}></div>
                            <span>API GW</span>
                        </div>
                        <div className={styles.connectionLine}>
                            <div className={styles.connectionPacket}></div>
                        </div>
                        <div className={styles.serviceNode}>
                            <div className={styles.statusDot}></div>
                            <span>Auth</span>
                        </div>
                        <div className={styles.connectionLine}>
                            <div className={styles.connectionPacket} style={{ animationDelay: '0.5s' }}></div>
                        </div>
                        <div className={styles.serviceNode}>
                            <div className={styles.statusDot}></div>
                            <span>DB</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
