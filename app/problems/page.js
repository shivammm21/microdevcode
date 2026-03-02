"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import styles from "./page.module.css";
import problemsData from "../data/problems.json";

// Single source of truth: list and detail both use app/data/problems.json
// Handle both direct array and { default: array } from bundler
const rawProblems = Array.isArray(problemsData) ? problemsData : (problemsData?.default ?? []);
const BASE_PROBLEMS = rawProblems.map((p) => ({
    ...p,
    solved: false, // Default to unsolved, will be updated based on user data
    tags: p.tags || [],
}));

const ALL_TAGS = [...new Set(BASE_PROBLEMS.flatMap((p) => p.tags))].sort();
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const STATUSES = ["All", "Solved", "Unsolved"];

const diffClass = { Easy: styles.easy, Medium: styles.medium, Hard: styles.hard };

export default function ProblemsPage() {
    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState("All");
    const [status, setStatus] = useState("All");
    const [selectedTag, setSelectedTag] = useState("All");
    const [problems, setProblems] = useState(BASE_PROBLEMS);
    const [isHydrated, setIsHydrated] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Fetch user's solved problems on component mount
    useEffect(() => {
        async function fetchUserProgress() {
            try {
                const response = await fetch('/api/profile');
                if (response.ok) {
                    const data = await response.json();
                    setIsLoggedIn(true);
                    // Get accepted submissions and mark problems as solved
                    const solvedProblemIds = new Set();
                    data.submissions?.forEach(sub => {
                        if (sub.status === 'accepted') {
                            solvedProblemIds.add(sub.problemId);
                        }
                    });

                    // Update problems with user's solved status
                    const updatedProblems = BASE_PROBLEMS.map(p => ({
                        ...p,
                        solved: solvedProblemIds.has(p.id)
                    }));
                    setProblems(updatedProblems);
                } else {
                    // User not logged in, use base problems (all unsolved)
                    setIsLoggedIn(false);
                    setProblems(BASE_PROBLEMS);
                }
            } catch (error) {
                console.error('Failed to fetch user progress:', error);
                setIsLoggedIn(false);
                setProblems(BASE_PROBLEMS);
            } finally {
                setIsHydrated(true);
            }
        }

        fetchUserProgress();
    }, []);

    const filtered = useMemo(() => {
        return problems.filter((p) => {
            const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
            const matchDiff = difficulty === "All" || p.difficulty === difficulty;
            const matchStatus = status === "All" ||
                (status === "Solved" && p.solved) ||
                (status === "Unsolved" && !p.solved);
            const matchTag = selectedTag === "All" || p.tags.includes(selectedTag);
            return matchSearch && matchDiff && matchStatus && matchTag;
        });
    }, [problems, search, difficulty, status, selectedTag]);

    const stats = useMemo(() => ({
        easy: problems.filter((p) => p.difficulty === "Easy").length,
        medium: problems.filter((p) => p.difficulty === "Medium").length,
        hard: problems.filter((p) => p.difficulty === "Hard").length,
        solved: problems.filter((p) => p.solved).length,
    }), [problems]);

    // Prevent hydration mismatch by not rendering dynamic content until hydrated
    if (!isHydrated) {
        return (
            <>
                <Navbar />
                <div className={styles.page}>
                    <aside className={styles.sidebar}>
                        <div className={styles.statsCard}>
                            <h3 className={styles.statsTitle}>Progress</h3>
                            <div className={styles.statRow}>
                                <span className={styles.statLabel}>Solved</span>
                                <span className={styles.statValue}>0 / {BASE_PROBLEMS.length}</span>
                            </div>
                            <div className={styles.progressBar}>
                                <div className={styles.progressFill} style={{ width: "0%" }} />
                            </div>
                            <div className={styles.diffStats}>
                                <div className={styles.diffStat}>
                                    <span className={styles.easy}>Easy</span>
                                    <span>{BASE_PROBLEMS.filter((p) => p.difficulty === "Easy").length}</span>
                                </div>
                                <div className={styles.diffStat}>
                                    <span className={styles.medium}>Medium</span>
                                    <span>{BASE_PROBLEMS.filter((p) => p.difficulty === "Medium").length}</span>
                                </div>
                                <div className={styles.diffStat}>
                                    <span className={styles.hard}>Hard</span>
                                    <span>{BASE_PROBLEMS.filter((p) => p.difficulty === "Hard").length}</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.filterCard}>
                            <h3 className={styles.filterTitle}>Topics</h3>
                            <div className={styles.tagCloud}>
                                <button className={`${styles.tagBtn} ${styles.tagActive}`}>All</button>
                                {ALL_TAGS.map((tag) => (
                                    <button key={tag} className={styles.tagBtn}>{tag}</button>
                                ))}
                            </div>
                        </div>
                    </aside>
                    <main className={styles.main}>
                        <div className={styles.topBar}>
                            <div className={styles.searchWrapper}>
                                <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <input
                                    type="search"
                                    className={styles.search}
                                    placeholder="Search problems..."
                                    value=""
                                    onChange={() => { }}
                                    disabled
                                />
                            </div>
                            <div className={styles.filters}>
                                <select className={styles.select} disabled>
                                    <option>All</option>
                                </select>
                                <select className={styles.select} disabled>
                                    <option>All</option>
                                </select>
                            </div>
                        </div>
                        <p className={styles.resultCount}>
                            Loading problems...
                        </p>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr className={styles.tableHead}>
                                        <th className={styles.thStatus}></th>
                                        <th className={styles.thId}>#</th>
                                        <th className={styles.thTitle}>Title</th>
                                        <th className={styles.thTags}>Tags</th>
                                        <th className={styles.thDiff}>Difficulty</th>
                                        <th className={styles.thAcc}>Acceptance</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colSpan={6} className={styles.empty}>Loading...</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </main>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className={styles.page}>
                {/* Sidebar */}
                <aside className={styles.sidebar}>
                    {isLoggedIn && (
                        <div className={styles.statsCard}>
                            <h3 className={styles.statsTitle}>Progress</h3>
                            <div className={styles.statRow}>
                                <span className={styles.statLabel}>Solved</span>
                                <span className={styles.statValue}>{stats.solved} / {problems.length}</span>
                            </div>
                            <div className={styles.progressBar}>
                                <div
                                    className={styles.progressFill}
                                    style={{ width: `${(stats.solved / problems.length) * 100}%` }}
                                />
                            </div>
                            <div className={styles.diffStats}>
                                <div className={styles.diffStat}>
                                    <span className={styles.easy}>Easy</span>
                                    <span>{stats.easy}</span>
                                </div>
                                <div className={styles.diffStat}>
                                    <span className={styles.medium}>Medium</span>
                                    <span>{stats.medium}</span>
                                </div>
                                <div className={styles.diffStat}>
                                    <span className={styles.hard}>Hard</span>
                                    <span>{stats.hard}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={styles.filterCard}>
                        <h3 className={styles.filterTitle}>Topics</h3>
                        <div className={styles.tagCloud}>
                            <button
                                className={`${styles.tagBtn} ${selectedTag === "All" ? styles.tagActive : ""}`}
                                onClick={() => setSelectedTag("All")}
                            >All</button>
                            {ALL_TAGS.map((tag) => (
                                <button
                                    key={tag}
                                    className={`${styles.tagBtn} ${selectedTag === tag ? styles.tagActive : ""}`}
                                    onClick={() => setSelectedTag(tag === selectedTag ? "All" : tag)}
                                >{tag}</button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main content */}
                <main className={styles.main}>
                    {/* Top bar */}
                    <div className={styles.topBar}>
                        <div className={styles.searchWrapper}>
                            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="search"
                                className={styles.search}
                                placeholder="Search problems..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className={styles.filters}>
                            <select
                                className={styles.select}
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                            >
                                {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
                            </select>
                            <select
                                className={styles.select}
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                {STATUSES.map((s) => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Count */}
                    <p className={styles.resultCount}>
                        Showing <strong>{filtered.length}</strong> of {problems.length} problems
                    </p>

                    {/* Table */}
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr className={styles.tableHead}>
                                    <th className={styles.thStatus}></th>
                                    <th className={styles.thId}>#</th>
                                    <th className={styles.thTitle}>Title</th>
                                    <th className={styles.thTags}>Tags</th>
                                    <th className={styles.thDiff}>Difficulty</th>
                                    <th className={styles.thAcc}>Acceptance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className={styles.empty}>No problems match your filters.</td>
                                    </tr>
                                ) : (
                                    filtered.map((p) => (
                                        <tr key={p.id} className={styles.row}>
                                            <td className={styles.tdStatus}>
                                                {p.solved && (
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                )}
                                            </td>
                                            <td className={styles.tdId}>{p.id}</td>
                                            <td className={styles.tdTitle}>
                                                <Link href={`/problems/${p.id}`} className={styles.problemLink}>
                                                    {p.title}
                                                </Link>
                                            </td>
                                            <td className={styles.tdTags}>
                                                <div className={styles.tagRow}>
                                                    {p.tags.slice(0, 2).map((t) => (
                                                        <span key={t} className={styles.tag}>{t}</span>
                                                    ))}
                                                    {p.tags.length > 2 && (
                                                        <span className={styles.tagMore}>+{p.tags.length - 2}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className={styles.tdDiff}>
                                                <span className={`${styles.diffBadge} ${diffClass[p.difficulty]}`}>
                                                    {p.difficulty}
                                                </span>
                                            </td>
                                            <td className={styles.tdAcc}>
                                                <span className={styles.acceptance}>{p.acceptance}%</span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
        </>
    );
}
