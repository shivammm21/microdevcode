import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { findUserById } from "@/lib/db";
import { verifyToken, getCookieName } from "@/lib/auth";

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(getCookieName())?.value;
        if (!token) {
            return NextResponse.json({ user: null });
        }

        const payload = await verifyToken(token);
        if (!payload || !payload.userId) {
            return NextResponse.json({ user: null });
        }

        const user = await findUserById(payload.userId);
        if (!user) {
            return NextResponse.json({ user: null });
        }

        return NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                username: user.username,
            },
        });
    } catch (err) {
        console.error("Session error:", err);
        return NextResponse.json({ user: null });
    }
}
