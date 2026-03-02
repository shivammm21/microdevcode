"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from './ui/Button';
import styles from './Navbar.module.css';

// ── Auth state from API session ───────────────────────────────────────────────
function useAuth() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isHydrated, setIsHydrated] = useState(false);

    const fetchUser = async () => {
        try {
            console.log("Fetching user from /api/auth/session...");
            console.log("Document cookies:", document.cookie);
            const res = await fetch("/api/auth/session", { 
                credentials: "include",
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            console.log("Session response status:", res.status);
            const data = await res.json();
            console.log("Session response data:", data);
            setUser(data.user || null);
        } catch (error) {
            console.error("Auth fetch error:", error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setIsHydrated(true);
        fetchUser();
    }, []);

    // Listen for storage events to refresh auth state when login/logout happens in other tabs
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'auth-refresh') {
                console.log("Storage auth-refresh event received, refetching user...");
                fetchUser();
            }
        };
        
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Listen for custom auth events within the same tab
    useEffect(() => {
        const handleAuthChange = () => {
            console.log("Custom auth-change event received, refetching user...");
            fetchUser();
        };
        
        window.addEventListener('auth-change', handleAuthChange);
        return () => window.removeEventListener('auth-change', handleAuthChange);
    }, []);

    const logout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
        } finally {
            setUser(null);
            // Trigger auth refresh in other components/tabs
            localStorage.setItem('auth-refresh', Date.now().toString());
            window.dispatchEvent(new CustomEvent('auth-change'));
        }
    };

    return { user, logout, loading, isHydrated };
}

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, logout, isHydrated } = useAuth();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        if (!menuOpen) return;
        const handler = () => setMenuOpen(false);
        window.addEventListener('click', handler);
        return () => window.removeEventListener('click', handler);
    }, [menuOpen]);

    // Close mobile menu on route change or body scroll lock when open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileMenuOpen]);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    const initials = user
        ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
        : '';

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${mobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
            <div className={styles.navContainer}>
                <Link href="/" className={styles.logo} onClick={closeMobileMenu}>
                    <span className={styles.logoAccent}>&gt;</span>
                    microdevcode
                </Link>

                {/* Desktop nav */}
                <nav className={styles.navLinks}>
                    <Link href="/problems" className={styles.navLink}>Problems</Link>
                    <Link href="/about" className={styles.navLink}>About</Link>
                </nav>

                <div className={styles.actions}>
                    {!isHydrated ? (
                        // Show loading state during hydration to prevent mismatch
                        <>
                            <div style={{ width: '60px', height: '36px' }}></div>
                            <div style={{ width: '100px', height: '36px' }}></div>
                        </>
                    ) : user ? (
                        <div
                            className={styles.avatarWrapper}
                            onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
                        >
                            <div className={styles.avatar}>{initials}</div>
                            {menuOpen && (
                                <div className={styles.dropdown}>
                                    <div className={styles.dropdownUser}>
                                        <span className={styles.dropdownName}>{user.name}</span>
                                        <span className={styles.dropdownEmail}>{user.email}</span>
                                    </div>
                                    <hr className={styles.dropdownDivider} />
                                    <Link href="/profile" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Profile</Link>
                                    <Link href="/submissions" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Submissions</Link>
                                    <hr className={styles.dropdownDivider} />
                                    <button className={styles.dropdownLogout} onClick={logout}>
                                        Log Out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link href="/login"><Button variant="ghost">Log In</Button></Link>
                            <Link href="/signup"><Button variant="primary">Get Started</Button></Link>
                        </>
                    )}
                </div>

                {/* Mobile hamburger */}
                <button
                    type="button"
                    className={styles.hamburger}
                    onClick={() => setMobileMenuOpen((v) => !v)}
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileMenuOpen}
                >
                    <span className={styles.hamburgerLine} />
                    <span className={styles.hamburgerLine} />
                    <span className={styles.hamburgerLine} />
                </button>
            </div>

            {/* Mobile menu overlay */}
            <div className={styles.mobileMenu} aria-hidden={!mobileMenuOpen}>
                <div className={styles.mobileMenuContent}>
                    <Link href="/problems" className={styles.mobileNavLink} onClick={closeMobileMenu}>Problems</Link>
                    <Link href="/about" className={styles.mobileNavLink} onClick={closeMobileMenu}>About</Link>
                    {!isHydrated ? (
                        <div style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Loading...</div>
                    ) : user ? (
                        <>
                            <div className={styles.mobileUser}>
                                <div className={styles.avatar}>{initials}</div>
                                <div>
                                    <span className={styles.mobileUserName}>{user.name}</span>
                                    <span className={styles.mobileUserEmail}>{user.email}</span>
                                </div>
                            </div>
                            <Link href="/profile" className={styles.mobileNavLink} onClick={closeMobileMenu}>Profile</Link>
                            <Link href="/submissions" className={styles.mobileNavLink} onClick={closeMobileMenu}>Submissions</Link>
                            <button type="button" className={styles.mobileLogout} onClick={() => { logout(); closeMobileMenu(); }}>
                                Log Out
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                                <Button variant="ghost" className={styles.mobileBtn}>Log In</Button>
                            </Link>
                            <Link href="/signup" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                                <Button variant="primary" className={styles.mobileBtn}>Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
