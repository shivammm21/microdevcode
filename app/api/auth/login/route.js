import { NextResponse } from "next/server";
import { findUserByEmailOrUsername } from "@/lib/db";
import { verifyPassword, createToken, getCookieName, getCookieMaxAge } from "@/lib/auth";

export async function POST(request) {
    try {
        const body = await request.json();
        const { emailOrUsername, password } = body;

        if (!emailOrUsername || typeof emailOrUsername !== "string" || !emailOrUsername.trim()) {
            return NextResponse.json(
                { error: "Email or username is required." },
                { status: 400 }
            );
        }
        if (!password || typeof password !== "string") {
            return NextResponse.json(
                { error: "Password is required." },
                { status: 400 }
            );
        }

        const user = await findUserByEmailOrUsername(emailOrUsername.trim());
        if (!user) {
            return NextResponse.json(
                { error: "Invalid email/username or password." },
                { status: 401 }
            );
        }

        const valid = await verifyPassword(password, user.passwordHash);
        if (!valid) {
            return NextResponse.json(
                { error: "Invalid email/username or password." },
                { status: 401 }
            );
        }

        const token = await createToken(user);
        console.log("Generated token:", token ? "Token created successfully" : "Token creation failed");
        console.log("Cookie name:", getCookieName());
        console.log("Cookie max age:", getCookieMaxAge());
        
        const response = NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                username: user.username,
            },
        });

        response.cookies.set(getCookieName(), token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: getCookieMaxAge(),
            path: "/",
        });

        console.log("Cookie set with name:", getCookieName());
        console.log("NODE_ENV:", process.env.NODE_ENV);
        console.log("Secure flag:", process.env.NODE_ENV === "production");

        return response;
    } catch (err) {
        console.error("Login error:", err);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}
