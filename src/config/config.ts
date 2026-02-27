import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  UPS_CLIENT_ID: z.string().min(1),
  UPS_CLIENT_SECRET: z.string().min(1),
  UPS_BASE_URL: z.string().url(),
  UPS_OAUTH_URL: z.string().url(),
  HTTP_TIMEOUT_MS: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    throw new Error("Invalid environment configuration");
}

export const config = {
    ups: {
        clientId: parsed.data.UPS_CLIENT_ID,
        clientSecret: parsed.data.UPS_CLIENT_SECRET,
        baseUrl: parsed.data.UPS_BASE_URL,
        oauthUrl: parsed.data.UPS_OAUTH_URL,
    },
    http: {
        timeoutMs: parsed.data.HTTP_TIMEOUT_MS ? Number(parsed.data.HTTP_TIMEOUT_MS) : 5000
    }
};
