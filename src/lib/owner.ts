// Who is responsible for the site, read from the environment variables.
// Used by server/owner.ts, and on its own by the tests.

const NEEDED = ["IMPRESSUM_NAME", "IMPRESSUM_STREET", "IMPRESSUM_CITY", "IMPRESSUM_EMAIL"] as const;
type Env = Record<string, string | undefined>;

/** Throws on the live site if something is missing, which stops the build. Everywhere else a placeholder says so. */
export function ownerFrom(env: Env) {
  const missing = NEEDED.filter((name) => !env[name]?.trim());
  if (missing.length && env.VERCEL_ENV === "production") {
    throw new Error(`Missing environment variable: ${missing.join(", ")}. Add it in Vercel under Settings, Environment Variables, for Production, and deploy again.`);
  }
  const [name, street, city, email] = NEEDED.map((key) => env[key]?.trim() || `[${key} is missing]`) as [string, string, string, string];
  return { name, street, city, email, reachable: !missing.includes("IMPRESSUM_EMAIL") };
}
