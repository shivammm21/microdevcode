import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo}>
                        <span className={styles.logoAccent}>{">"}</span>
                        microdevcode
                    </Link>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} MicroDevCode. <br />
                        All rights reserved.
                    </p>
                </div>

                <div className={styles.column}>
                    <span className={styles.columnTitle}>Product</span>
                    <Link href="#" className={styles.link}>Problems</Link>
                    <Link href="#" className={styles.link}>Challenges</Link>
                    <Link href="#" className={styles.link}>Pricing</Link>
                </div>

                <div className={styles.column}>
                    <span className={styles.columnTitle}>Resources</span>
                    <Link href="#" className={styles.link}>Docs</Link>
                    <Link href="#" className={styles.link}>Blog</Link>
                    <Link href="#" className={styles.link}>Community</Link>
                </div>

                <div className={styles.column}>
                    <span className={styles.columnTitle}>Company</span>
                    <Link href="/about" className={styles.link}>About</Link>
                    <Link href="#" className={styles.link}>GitHub</Link>
                    <Link href="#" className={styles.link}>Twitter</Link>
                </div>
            </div>
        </footer>
    );
}
