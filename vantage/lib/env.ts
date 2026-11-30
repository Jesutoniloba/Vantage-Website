import "server-only";

import { z } from "zod";

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  PAYSTACK_SECRET_KEY: z.string().min(1),
  CART_COOKIE_SECRET: z.string().min(32),
  EMAIL_API_KEY: z.string().min(1),
  EMAIL_FROM: z.email(),
  CRON_SECRET: z.string().min(16),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedServerEnv: ServerEnv | null = null;

/**
 * Validate and return server-only environment variables.
 *
 * Parsing is lazy so that builds and public pages do not require every
 * secret to be present until a feature actually needs it.
 */
export function getServerEnv(): ServerEnv {
  if (cachedServerEnv) {
    return cachedServerEnv;
  }

  const parsed = serverEnvSchema.safeParse(process.env);

  if (!parsed.success) {
    const invalidKeys = [
      ...new Set(parsed.error.issues.map((issue) => issue.path.join("."))),
    ];

    throw new Error(
      `Invalid server environment. Check vantage/.env.local. Invalid or missing: ${invalidKeys.join(", ")}`,
    );
  }

  cachedServerEnv = parsed.data;
  return cachedServerEnv;
}
