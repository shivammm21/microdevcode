import Button from './ui/Button';
import HeroWave from './ui/HeroWave';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.heroSection}>
            <HeroWave />
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>
                        Coming Soon: Public Beta
                    </div>
                    <h1 className={styles.title}>
                        Practice Real Backend Systems.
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


            </div>
        </section>
    );
}
