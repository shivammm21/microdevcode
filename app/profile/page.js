"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import styles from "./page.module.css";

export default function ProfilePage() {
    const router = useRouter();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/profile", { credentials: "include" })
            .then((res) => {
                if (res.status === 401) {
                    router.replace("/login?redirect=/profile");
                    return null;
                }
                return res.json();
            })
            .then((json) => {
                if (json) setData(json);
            })
            .catch(() => setData(null))
            .finally(() => setLoading(false));
    }, [router]);

    if (loading) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className={styles.loading}>Loading profile…</div>
                </main>
            </>
        );
    }

    if (!data) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className={styles.loading}>Redirecting to login…</div>
                </main>
            </>
        );
    }

    const { user, stats, submissions } = data;

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>
                            Welcome, <span className={styles.name}>{user.name}</span>
                        </h1>
                        <p className={styles.email}>{user.email}</p>
                    </header>

                    {/* Stats: Easy, Medium, Hard, Total */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Problem progress</h2>
                        <div className={styles.statsGrid}>
                            <div className={styles.statCard}>
                                <span className={styles.statValue}>{stats.easy}</span>
                                <span className={`${styles.statLabel} ${styles.easy}`}>Easy solved</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.statValue}>{stats.medium}</span>
                                <span className={`${styles.statLabel} ${styles.medium}`}>Medium solved</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.statValue}>{stats.hard}</span>
                                <span className={`${styles.statLabel} ${styles.hard}`}>Hard solved</span>
                            </div>
                            <div className={`${styles.statCard} ${styles.statCardTotal}`}>
                                <span className={styles.statValue}>{stats.total}</span>
                                <span className={styles.statLabel}>Total solved</span>
                            </div>
                        </div>
                    </section>

                    {/* Submissions list */}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Recent submissions</h2>
                            <Link href="/problems" className={styles.viewAll}>View all problems</Link>
                        </div>

                        {submissions.length === 0 ? (
                            <div className={styles.empty}>
                                <p>No submissions yet.</p>
                                <Link href="/problems" className={styles.emptyLink}>Start solving →</Link>
                            </div>
                        ) : (
                            <div className={styles.tableWrapper}>
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th>Problem</th>
                                            <th>Difficulty</th>
                                            <th>Status</th>
                                            <th>Submitted</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {submissions.map((sub) => (
                                            <tr key={sub.id}>
                                                <td>
                                                    <Link href={`/problems/${sub.problemId}`} className={styles.problemLink}>
                                                        {sub.title}
                                                    </Link>
                                                </td>
                                                <td>
                                                    <span className={`${styles.badge} ${styles[sub.difficulty.toLowerCase()]}`}>
                                                        {sub.difficulty}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={sub.status === "accepted" ? styles.accepted : styles.rejected}>
                                                        {sub.status === "accepted" ? "Accepted" : "Wrong answer"}
                                                    </span>
                                                </td>
                                                <td className={styles.date}>
                                                    {new Date(sub.submittedAt).toLocaleDateString(undefined, {
                                                        month: "short",
                                                        day: "numeric",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </>
    );
}
