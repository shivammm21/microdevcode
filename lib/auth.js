import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const SALT_ROUNDS = 10;
const COOKIE_NAME = "mdc_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getSecret() {
    const secret = process.env.AUTH_SECRET || "microdevcode-dev-secret-change-in-production";
    return new TextEncoder().encode(secret);
}

export async function hashPassword(password) {
    return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password, hash) {
    return bcrypt.compare(password, hash);
}

/**
 * Create a JWT for the user. Payload: { userId, email, exp }.
 */
export async function createToken(user) {
    const secret = getSecret();
    return new SignJWT({
        userId: user.id,
        email: user.email,
    })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("7d")
        .setIssuedAt()
        .sign(secret);
}

/**
 * Verify JWT and return payload or null.
 */
export async function verifyToken(token) {
    try {
        const secret = getSecret();
        const { payload } = await jwtVerify(token, secret);
        return payload;
    } catch {
        return null;
    }
}

export function getCookieName() {
    return COOKIE_NAME;
}

export function getCookieMaxAge() {
    return COOKIE_MAX_AGE;
}
