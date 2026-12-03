import "server-only";
import { cookies } from "next/headers";
import { connection } from "next/server";
import crypto from "node:crypto";
import { getDb } from "./db";
import { SESSION_DAYS } from "./constants/auth";
import { isAdminEmail } from "./admin";

const COOKIE = "mt_session";

export type Role = "cliente" | "admin";
export type User = { id: number; name: string; email: string; role: Role };

/**
 * Solo un administrador entra a /admin y cambia productos. Se decide en el
 * servidor por ADMIN_EMAILS; la columna `role` ya no da acceso.
 */
export function isAdmin(user: User | null): user is User {
  return user !== null && isAdminEmail(user.email);
}

// ---- Contraseñas (scrypt con sal aleatoria) --------------------------------

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  return crypto.timingSafeEqual(expected, actual);
}

// ---- Sesiones ---------------------------------------------------------------
// La cookie guarda un token aleatorio; la base solo guarda su hash SHA-256.

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/** Crea la sesión y fija la cookie. Solo desde Server Actions. */
export async function startSession(userId: number) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  getDb().prepare("DELETE FROM sessions WHERE expires_at < datetime('now')").run();
  getDb().prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
  ).run(hashToken(token), userId, expires.toISOString().replace("T", " ").slice(0, 19));

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function endSession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
  store.delete(COOKIE);
}

/** Usuario actual o null. Lee la cookie, así que va dentro de <Suspense>. */
export async function getCurrentUser(): Promise<User | null> {
  await connection();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const row = getDb()
    .prepare(
      `SELECT u.id, u.name, u.email, u.role FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > datetime('now')`,
    )
    .get(hashToken(token)) as User | undefined;
  return row ? { id: row.id, name: row.name, email: row.email, role: row.role } : null;
}

// ---- Usuarios ---------------------------------------------------------------

export function findUserByEmail(email: string) {
  return getDb()
    .prepare("SELECT id, name, email, role, password_hash FROM users WHERE email = ?")
    .get(email) as (User & { password_hash: string }) | undefined;
}

export function createUser(name: string, email: string, password: string): number {
  const row = getDb()
    .prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING id")
    .get(name, email, hashPassword(password)) as { id: number };
  return row.id;
}
