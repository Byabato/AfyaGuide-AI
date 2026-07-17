import { z } from "zod";

const booleanString = z.enum(["true", "false"]).transform((value) => value === "true");

const baseSchema = z.object({
  DATABASE_URL: z.string().min(1),
  SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  LLM_PROVIDER: z.enum(["groq", "ollama", "mock"]),
  GROQ_MODEL: z.string().min(1).default("openai/gpt-oss-120b"),
  OLLAMA_BASE_URL: z.string().url().default("http://127.0.0.1:11434"),
  OLLAMA_MODEL: z.string().min(1).default("qwen3:4b"),
  PUBLIC_LIVE_INFERENCE: booleanString,
  GLOBAL_DAILY_LIMIT: z.coerce.number().int().positive(),
  VISITOR_DAILY_LIMIT: z.coerce.number().int().positive(),
  IP_HASH_SALT: z.string().min(16),
  GROQ_API_KEY: z.string().optional(),
});

export type ServerEnv = z.infer<typeof baseSchema>;

export function readServerEnv(input: Record<string, string | undefined>): ServerEnv {
  const env = baseSchema.parse(input);

  if (env.LLM_PROVIDER === "groq" && !env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is required when LLM_PROVIDER=groq");
  }

  if (env.VISITOR_DAILY_LIMIT > env.GLOBAL_DAILY_LIMIT) {
    throw new Error("VISITOR_DAILY_LIMIT cannot exceed GLOBAL_DAILY_LIMIT");
  }

  return env;
}
