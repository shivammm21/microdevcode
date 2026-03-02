import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createSubmission } from "@/lib/db";
import { verifyToken, getCookieName } from "@/lib/auth";

export async function POST(request) {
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

        const body = await request.json();
        const { problemId, status } = body;
        if (!problemId || status === undefined) {
            return NextResponse.json(
                { error: "problemId and status are required." },
                { status: 400 }
            );
        }

        const sub = await createSubmission({
            userId: payload.userId,
            problemId: Number(problemId),
            status: status ? "accepted" : "wrong_answer",
        });

        return NextResponse.json({
            submission: {
                id: sub.id,
                problemId: sub.problemId,
                status: sub.status,
                submittedAt: sub.submittedAt,
            },
        });
    } catch (err) {
        console.error("Submissions POST error:", err);
        return NextResponse.json(
            { error: "Something went wrong." },
            { status: 500 }
        );
    }
}
