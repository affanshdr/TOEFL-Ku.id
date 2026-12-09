import { cookies } from "next/headers";
import { randomUUID } from "crypto";

export const SESSION_COOKIE_NAME = "toeflku_session";

export async function getSessionKey(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
}

export async function getOrCreateSessionKey(): Promise<string> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (existing) return existing;

  const nextKey = randomUUID();
  cookieStore.set(SESSION_COOKIE_NAME, nextKey, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return nextKey;
}
