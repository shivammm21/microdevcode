import Link from 'next/link';
import Button from './ui/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.navContainer}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoAccent}>{">"}</span>
                    microdevcode
                </Link>

                {/* Optional Nav Links - can add later if needed */}
                {/* <div className={styles.navLinks}>
          <Link href="#features" className={styles.navLink}>Features</Link>
          <Link href="#pricing" className={styles.navLink}>Pricing</Link>
        </div> */}

                <div className={styles.actions}>
                    <Button variant="ghost">Log In</Button>
                    <Button variant="primary">Get Started</Button>
                </div>
            </div>
        </nav>
    );
}
