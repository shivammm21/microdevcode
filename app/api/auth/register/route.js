import { NextResponse } from "next/server";
import { createUser } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

export async function POST(request) {
    try {
        const body = await request.json();
        const { name, email, username, password } = body;

        if (!email || typeof email !== "string" || !email.trim()) {
            return NextResponse.json(
                { error: "Email is required." },
                { status: 400 }
            );
        }
        if (!password || typeof password !== "string") {
            return NextResponse.json(
                { error: "Password is required." },
                { status: 400 }
            );
        }
        if (password.length < 8) {
            return NextResponse.json(
                { error: "Password must be at least 8 characters." },
                { status: 400 }
            );
        }

        const passwordHash = await hashPassword(password);
        const result = await createUser({
            email: email.trim(),
            username: username ? username.trim() : null,
            name: name ? name.trim() : "",
            passwordHash,
        });

        if (result.error) {
            return NextResponse.json({ error: result.error }, { status: 400 });
        }

        const { passwordHash: _, ...userWithoutPassword } = result.user;
        return NextResponse.json({
            message: "Account created successfully.",
            user: {
                id: userWithoutPassword.id,
                name: userWithoutPassword.name,
                email: userWithoutPassword.email,
                username: userWithoutPassword.username,
            },
        });
    } catch (err) {
        console.error("Register error:", err);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
