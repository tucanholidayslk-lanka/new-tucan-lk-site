export const ADMIN_SESSION_COOKIE = "tucan_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const DEFAULT_FALLBACK_PASSWORD = "TucanLK@2027";

export function getAdminPassword(): string {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  return configured && configured.length > 0 ? configured : DEFAULT_FALLBACK_PASSWORD;
}

function getSigningSecret(): string {
  const customSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  return customSecret && customSecret.length > 0
    ? `${customSecret}::${getAdminPassword()}`
    : `tucan-lk-ops-v1::${getAdminPassword()}`;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return bytesToHex(new Uint8Array(sig));
}

export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  const expected = getAdminPassword();
  const [candHash, expHash] = await Promise.all([
    hmacSha256Hex("tucan-pw-check", candidate),
    hmacSha256Hex("tucan-pw-check", expected),
  ]);
  return constantTimeEqual(candHash, expHash);
}

export async function createAdminSessionToken(): Promise<string> {
  const expiresAt = Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000;
  const payload = `admin:${expiresAt}`;
  const signature = await hmacSha256Hex(getSigningSecret(), payload);
  return `${expiresAt}.${signature}`;
}

export async function verifyAdminSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [expRaw, providedSig] = parts;
  const expiresAt = Number(expRaw);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    return false;
  }
  const expectedSig = await hmacSha256Hex(getSigningSecret(), `admin:${expiresAt}`);
  return constantTimeEqual(providedSig, expectedSig);
}
