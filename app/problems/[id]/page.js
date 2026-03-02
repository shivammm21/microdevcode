"use client";
import { useState, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import CodeMirror from "@uiw/react-codemirror";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { go } from "@codemirror/lang-go";
import { rust } from "@codemirror/lang-rust";
import styles from "./page.module.css";
import problemsData from "../../data/problems.json";
import codeTemplatesModule from "../../data/codeTemplates";

// Support both ESM default and CommonJS interop
const codeTemplates = codeTemplatesModule?.default ?? codeTemplatesModule;

// Build a lookup map { id: { ...metadata, files: templates[id] } }
const problemsList = Array.isArray(problemsData) ? problemsData : (problemsData?.default ?? []);
const PROBLEMS = Object.fromEntries(
    problemsList.map((p) => [
        p.id,
        { ...p, files: (codeTemplates && codeTemplates[p.id]) || {} },
    ])
);

const FALLBACK = {
    id: 0,
    title: "Problem Not Found",
    difficulty: "Easy",
    tags: [],
    acceptance: 0,
    description: "This problem does not exist yet. Check back soon.",
    examples: [],
    constraints: [],
    files: {
        express: {
            controller: "// No starter code available.",
            service: "// No starter code available.",
            repository: "// No starter code available.",
        },
    },
};

const FRAMEWORKS = [
    { id: "express", label: "Express.js", lang: "Node.js", color: "#68a063" },
    { id: "fastapi", label: "FastAPI", lang: "Python", color: "#009485" },
    { id: "flask", label: "Flask", lang: "Python", color: "#3c7dd9" },
    { id: "django", label: "Django REST", lang: "Python", color: "#092e20" },
    { id: "spring", label: "Spring Boot", lang: "Java", color: "#6aad3d" },
    { id: "gin", label: "Gin", lang: "Go", color: "#00acd7" },
    { id: "fiber", label: "Fiber", lang: "Go", color: "#00acd7" },
    { id: "actix", label: "Actix Web", lang: "Rust", color: "#ce412b" },
    { id: "laravel", label: "Laravel", lang: "PHP", color: "#ff2d20" },
];

// CodeMirror language extension per framework (PHP falls back to JavaScript)
const LANG_BY_FRAMEWORK = {
    express: javascript,
    fastapi: python,
    flask: python,
    django: python,
    spring: java,
    gin: go,
    fiber: go,
    actix: rust,
    laravel: javascript,
};

const diffClass = { Easy: styles.easy, Medium: styles.medium, Hard: styles.hard };

const CONSOLE_PLACEHOLDER = `// Output will appear here after you click Run
`;

export default function ProblemPage() {
    const params = useParams();
    const id = params?.id;
    const problem = PROBLEMS[parseInt(id, 10)] || FALLBACK;
    const [framework, setFramework] = useState(FRAMEWORKS[0]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [activeFile, setActiveFile] = useState("controller");
    const getCode = (fw, file) =>
        (problem.files?.[fw.id]?.[file]) || "// No starter code for this framework yet.";
    const [code, setCode] = useState(() => getCode(FRAMEWORKS[0], "controller"));
    const [activeTab, setActiveTab] = useState("description");
    const [consoleOutput, setConsoleOutput] = useState("");
    const [running, setRunning] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [consoleOpen, setConsoleOpen] = useState(true);

    // ── Resize state ─────────────────────────────────────────────────────────
    const [leftWidth, setLeftWidth] = useState(42);          // % of layout
    const [consoleHeight, setConsoleHeight] = useState(160); // px
    const layoutRef = useRef(null);
    const rightPanelRef = useRef(null);

    // Vertical drag (left ↔ right)
    const startVerticalDrag = useCallback((e) => {
        e.preventDefault();
        const startX = e.clientX;
        const startWidth = leftWidth;
        const totalWidth = layoutRef.current?.getBoundingClientRect().width || 1;

        const onMove = (mv) => {
            const delta = mv.clientX - startX;
            const newPct = Math.min(70, Math.max(20, startWidth + (delta / totalWidth) * 100));
            setLeftWidth(newPct);
        };
        const onUp = () => {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseup", onUp);
        };
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
    }, [leftWidth]);

    // Horizontal drag (console up ↕ down)
    const startHorizontalDrag = useCallback((e) => {
        e.preventDefault();
        const startY = e.clientY;
        const startH = consoleHeight;
        const panelH = rightPanelRef.current?.getBoundingClientRect().height || 1;

        const onMove = (mv) => {
            const delta = startY - mv.clientY;
            const newH = Math.min(panelH - 100, Math.max(60, startH + delta));
            setConsoleHeight(newH);
        };
        const onUp = () => {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseup", onUp);
        };
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
    }, [consoleHeight]);

    const handleFrameworkChange = (fw) => {
        setFramework(fw);
        setDropdownOpen(false);
        setCode(getCode(fw, activeFile));
    };

    const handleFileChange = (file) => {
        setActiveFile(file);
        setCode(getCode(framework, file));
    };

    // CodeMirror syntax highlighting: pick language by framework
    const codeMirrorExtensions = useMemo(() => {
        const langFn = LANG_BY_FRAMEWORK[framework.id] || javascript;
        return [langFn()];
    }, [framework.id]);

    // Close dropdown on outside click
    const closeDropdown = () => setDropdownOpen(false);

    const handleRun = async () => {
        setRunning(true);
        setConsoleOpen(true);
        setConsoleOutput("▶  Running test cases...\n");
        await new Promise((r) => setTimeout(r, 1200));
        setConsoleOutput(
            `▶  Running test cases...\n\n✓  Test 1 passed  (42ms)\n✗  Test 2 failed\n   Expected: { "verified": true }\n   Got:      { "verified": false }\n\n1 / 2 test cases passed`
        );
        setRunning(false);
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        setConsoleOpen(true);
        setConsoleOutput("⟳  Submitting solution...\n");
        await new Promise((r) => setTimeout(r, 1800));
        // Mock result: in a real app this would come from the judge
        const accepted = false;
        setConsoleOutput(
            `⟳  Submitting solution...\n\n✗  Wrong Answer\n   0 / 5 test cases passed\n   Hint: Make sure your OTP is stored with the correct TTL in Redis.`
        );
        // Record submission for profile (only when logged in)
        try {
            await fetch("/api/submissions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ problemId: id, status: accepted }),
            });
        } catch { /* ignore */ }
        setSubmitting(false);
    };

    return (
        <>
            {/* ── Top action bar ── */}
            <div className={styles.topBar}>
                {/* Left: back + logo */}
                <div className={styles.topLeft}>
                    <Link href="/problems" className={styles.backLink}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        Problems
                    </Link>
                    <span className={styles.topDivider}>|</span>
                    <Link href="/" className={styles.topLogo}>
                        <span className={styles.topLogoAccent}>&gt;</span> microdevcode
                    </Link>
                </div>

                {/* Center: Run + Submit */}
                <div className={styles.topCenter}>
                    <button
                        className={`${styles.runBtn} ${running ? styles.loading : ""}`}
                        onClick={handleRun}
                        disabled={running || submitting}
                    >
                        {running ? "Running…" : "▶  Run"}
                    </button>
                    <button
                        className={`${styles.submitBtn} ${submitting ? styles.loading : ""}`}
                        onClick={handleSubmit}
                        disabled={running || submitting}
                    >
                        {submitting ? "Submitting…" : "Submit"}
                    </button>
                </div>

                {/* Right: Log In */}
                <div className={styles.topRight}>
                    <Link href="/login" className={styles.loginLink}>Log In</Link>
                    <Link href="/signup" className={styles.signupLink}>Sign Up</Link>
                </div>
            </div>

            {/* ── Main split layout ── */}
            <div className={styles.layout} ref={layoutRef}>

                {/* ── LEFT PANEL ── */}
                <div className={styles.leftPanel} style={{ width: `${leftWidth}%` }}>
                    {/* Tabs */}
                    <div className={styles.tabs}>
                        {["description", "submissions", "hints"].map((t) => (
                            <button
                                key={t}
                                className={`${styles.tab} ${activeTab === t ? styles.tabActive : ""}`}
                                onClick={() => setActiveTab(t)}
                            >
                                {t.charAt(0).toUpperCase() + t.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className={styles.leftContent}>
                        {activeTab === "description" && (
                            <>
                                {/* Header */}
                                <div className={styles.problemHeader}>
                                    <h1 className={styles.problemName}>{problem.title}</h1>
                                    <div className={styles.metaRow}>
                                        <span className={`${styles.badge} ${diffClass[problem.difficulty]}`}>
                                            {problem.difficulty}
                                        </span>
                                        <span className={styles.acceptance}>
                                            {problem.acceptance}% acceptance
                                        </span>
                                    </div>
                                    <div className={styles.tagRow}>
                                        {problem.tags.map((t) => (
                                            <span key={t} className={styles.tag}>{t}</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Description */}
                                <div className={styles.section}>
                                    <p className={styles.descText}>{problem.description}</p>
                                </div>

                                {/* Examples */}
                                {problem.examples.map((ex, i) => (
                                    <div key={i} className={styles.section}>
                                        <h3 className={styles.sectionLabel}>Example {i + 1} — {ex.label}</h3>
                                        <div className={styles.codeBlock}>
                                            <span className={styles.codeLabel}>Input</span>
                                            <pre className={styles.pre}>{ex.input}</pre>
                                            <span className={styles.codeLabel}>Output</span>
                                            <pre className={styles.pre}>{ex.output}</pre>
                                        </div>
                                    </div>
                                ))}

                                {/* Constraints */}
                                <div className={styles.section}>
                                    <h3 className={styles.sectionLabel}>Constraints</h3>
                                    <ul className={styles.constraintList}>
                                        {problem.constraints.map((c, i) => (
                                            <li key={i} className={styles.constraintItem}>{c}</li>
                                        ))}
                                    </ul>
                                </div>
                            </>
                        )}

                        {activeTab === "submissions" && (
                            <div className={styles.emptyTab}>
                                <p>No submissions yet. Solve the problem to see your history.</p>
                            </div>
                        )}

                        {activeTab === "hints" && (
                            <div className={styles.hintsTab}>
                                <div className={styles.hint}>
                                    <strong>Hint 1</strong>
                                    <p>Use <code>crypto.randomInt(100000, 999999)</code> to generate a 6-digit OTP.</p>
                                </div>
                                <div className={styles.hint}>
                                    <strong>Hint 2</strong>
                                    <p>Store the OTP in Redis as <code>otp:{"<requestId>"}</code> with <code>EX 300</code> (5 minutes TTL).</p>
                                </div>
                                <div className={styles.hint}>
                                    <strong>Hint 3</strong>
                                    <p>Use a separate Redis key to track retry attempts and <code>INCR</code> it on each failed attempt.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── VERTICAL SPLITTER ── */}
                <div className={styles.vSplitter} onMouseDown={startVerticalDrag}>
                    <div className={styles.vSplitterHandle} />
                </div>

                {/* ── RIGHT PANEL ── */}
                <div className={styles.rightPanel} ref={rightPanelRef}>
                    {/* Editor toolbar */}
                    <div className={styles.editorToolbar}>
                        {/* Custom framework dropdown */}
                        <div className={styles.dropdownWrapper}>
                            <button
                                className={styles.dropdownTrigger}
                                onClick={(e) => { e.stopPropagation(); setDropdownOpen((v) => !v); }}
                            >
                                <span
                                    className={styles.frameworkDot}
                                    style={{ background: framework.color }}
                                />
                                <span className={styles.frameworkLabel}>{framework.label}</span>
                                <span className={styles.frameworkLang}>{framework.lang}</span>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>

                            {dropdownOpen && (
                                <>
                                    {/* Backdrop to close */}
                                    <div className={styles.dropdownBackdrop} onClick={closeDropdown} />
                                    <div className={styles.dropdownMenu}>
                                        <div className={styles.dropdownHeader}>Select Framework</div>
                                        {FRAMEWORKS.map((fw) => (
                                            <button
                                                key={fw.id}
                                                className={`${styles.dropdownOption} ${framework.id === fw.id ? styles.dropdownOptionActive : ""}`}
                                                onClick={() => handleFrameworkChange(fw)}
                                            >
                                                <span
                                                    className={styles.frameworkDot}
                                                    style={{ background: fw.color }}
                                                />
                                                <span className={styles.dropdownOptionLabel}>{fw.label}</span>
                                                <span className={styles.dropdownOptionLang}>{fw.lang}</span>
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        <button
                            className={styles.resetBtn}
                            onClick={() => setCode(getCode(framework, activeFile))}
                            title="Reset to starter code"
                        >
                            Reset
                        </button>
                    </div>

                    {/* File tabs — Controller / Service / Repository */}
                    <div className={styles.fileTabs}>
                        {["controller", "service", "repository"].map((file) => {
                            const icons = { controller: "⚡", service: "⚙", repository: "🗄" };
                            const exts = { controller: ".js", service: ".js", repository: ".js" };
                            return (
                                <button
                                    key={file}
                                    className={`${styles.fileTab} ${activeFile === file ? styles.fileTabActive : ""}`}
                                    onClick={() => handleFileChange(file)}
                                >
                                    <span className={styles.fileTabIcon}>{icons[file]}</span>
                                    <span>otp.{file}{exts[file]}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Code editor with syntax highlighting */}
                    <div className={styles.editorWrapper}>
                        <CodeMirror
                            value={code}
                            height="100%"
                            theme={vscodeDark}
                            extensions={codeMirrorExtensions}
                            onChange={(value) => setCode(value)}
                            basicSetup={{
                                lineNumbers: true,
                                highlightActiveLineGutter: true,
                                highlightActiveLine: true,
                                foldGutter: true,
                                bracketMatching: true,
                                indentOnInput: true,
                                tabSize: 4,
                            }}
                            style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.875rem" }}
                        />
                    </div>

                    {/* Horizontal splitter */}
                    <div className={styles.hSplitter} onMouseDown={startHorizontalDrag}>
                        <div className={styles.hSplitterHandle} />
                    </div>

                    {/* Console */}
                    <div className={styles.console} style={{ height: `${consoleHeight}px` }}>
                        <div className={styles.consoleHeader}>
                            <span>Console</span>
                        </div>
                        <pre className={styles.consoleOutput}>
                            {consoleOutput || CONSOLE_PLACEHOLDER}
                        </pre>
                    </div>
                </div>
            </div>
        </>
    );
}
