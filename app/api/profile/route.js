import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { cookies } from "next/headers";
import { findUserById, getSubmissionsByUserId } from "@/lib/db";
import { verifyToken, getCookieName } from "@/lib/auth";

async function getProblems() {
    const path = join(process.cwd(), "app/data/problems.json");
    const raw = await readFile(path, "utf-8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
}

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(getCookieName())?.value;
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const payload = await verifyToken(token);
        if (!payload || !payload.userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await findUserById(payload.userId);
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const [submissions, problems] = await Promise.all([
            getSubmissionsByUserId(user.id),
            getProblems(),
        ]);

        const problemMap = Object.fromEntries(problems.map((p) => [p.id, p]));

        // Stats: count accepted per difficulty (each problem counted once, by latest submission)
        const acceptedByProblem = {};
        for (const sub of submissions) {
            if (sub.status !== "accepted") continue;
            const prev = acceptedByProblem[sub.problemId];
            if (!prev || new Date(sub.submittedAt) > new Date(prev.submittedAt)) {
                acceptedByProblem[sub.problemId] = sub;
            }
        }
        const easy = Object.values(acceptedByProblem).filter(
            (s) => problemMap[s.problemId]?.difficulty === "Easy"
        ).length;
        const medium = Object.values(acceptedByProblem).filter(
            (s) => problemMap[s.problemId]?.difficulty === "Medium"
        ).length;
        const hard = Object.values(acceptedByProblem).filter(
            (s) => problemMap[s.problemId]?.difficulty === "Hard"
        ).length;
        const total = easy + medium + hard;

        const submissionsWithProblem = submissions.slice(0, 50).map((s) => {
            const problem = problemMap[s.problemId];
            return {
                id: s.id,
                problemId: s.problemId,
                title: problem?.title ?? "Unknown",
                difficulty: problem?.difficulty ?? "Easy",
                status: s.status,
                submittedAt: s.submittedAt,
            };
        });

        return NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                username: user.username,
            },
            stats: { easy, medium, hard, total },
            submissions: submissionsWithProblem,
        });
    } catch (err) {
        console.error("Profile error:", err);
        return NextResponse.json(
            { error: "Something went wrong." },
            { status: 500 }
        );
    }
}
