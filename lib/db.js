import { readFile, writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";

const DATA_DIR = join(process.cwd(), ".data");
const USERS_FILE = join(DATA_DIR, "users.json");
const SUBMISSIONS_FILE = join(DATA_DIR, "submissions.json");

async function ensureDataDir() {
    await mkdir(DATA_DIR, { recursive: true });
}

async function readUsers() {
    await ensureDataDir();
    try {
        const raw = await readFile(USERS_FILE, "utf-8");
        const data = JSON.parse(raw);
        return Array.isArray(data.users) ? data.users : [];
    } catch {
        return [];
    }
}

async function writeUsers(users) {
    await ensureDataDir();
    await writeFile(USERS_FILE, JSON.stringify({ users }, null, 2), "utf-8");
}

/**
 * Create a new user. Returns { user } or { error }.
 * @param {{ email: string, username?: string, name: string, passwordHash: string }}
 */
export async function createUser({ email, username, name, passwordHash }) {
    const users = await readUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return { error: "An account with this email already exists." };
    }
    const normalizedUsername = username ? username.trim().toLowerCase() : null;
    if (normalizedUsername && users.some((u) => u.username && u.username.toLowerCase() === normalizedUsername)) {
        return { error: "This username is already taken." };
    }
    const user = {
        id: randomUUID(),
        email: normalizedEmail,
        username: normalizedUsername || null,
        name: (name || "").trim() || normalizedEmail.split("@")[0],
        passwordHash,
        createdAt: new Date().toISOString(),
    };
    users.push(user);
    await writeUsers(users);
    return { user };
}

/**
 * Find user by email (case-insensitive).
 */
export async function findUserByEmail(email) {
    const users = await readUsers();
    const normalized = (email || "").trim().toLowerCase();
    return users.find((u) => u.email.toLowerCase() === normalized) || null;
}

/**
 * Find user by username (case-insensitive).
 */
export async function findUserByUsername(username) {
    const users = await readUsers();
    const normalized = (username || "").trim().toLowerCase();
    return users.find((u) => u.username && u.username.toLowerCase() === normalized) || null;
}

/**
 * Find user by email or username (case-insensitive).
 */
export async function findUserByEmailOrUsername(emailOrUsername) {
    const users = await readUsers();
    const normalized = (emailOrUsername || "").trim().toLowerCase();
    return users.find(
        (u) =>
            u.email.toLowerCase() === normalized ||
            (u.username && u.username.toLowerCase() === normalized)
    ) || null;
}

/**
 * Get user by id.
 */
export async function findUserById(id) {
    const users = await readUsers();
    return users.find((u) => u.id === id) || null;
}

// ── Submissions ─────────────────────────────────────────────────────────────

async function readSubmissions() {
    await ensureDataDir();
    try {
        const raw = await readFile(SUBMISSIONS_FILE, "utf-8");
        const data = JSON.parse(raw);
        return Array.isArray(data.submissions) ? data.submissions : [];
    } catch {
        return [];
    }
}

async function writeSubmissions(submissions) {
    await ensureDataDir();
    await writeFile(SUBMISSIONS_FILE, JSON.stringify({ submissions }, null, 2), "utf-8");
}

/**
 * Create a submission. status: 'accepted' | 'wrong_answer' | 'time_limit' | etc.
 */
export async function createSubmission({ userId, problemId, status }) {
    const submissions = await readSubmissions();
    const sub = {
        id: randomUUID(),
        userId,
        problemId: Number(problemId),
        status: status || "wrong_answer",
        submittedAt: new Date().toISOString(),
    };
    submissions.push(sub);
    await writeSubmissions(submissions);
    return sub;
}

/**
 * Get all submissions for a user, newest first.
 */
export async function getSubmissionsByUserId(userId) {
    const submissions = await readSubmissions();
    return submissions
        .filter((s) => s.userId === userId)
        .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
}
