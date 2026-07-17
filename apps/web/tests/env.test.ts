import { describe, expect, it } from "vitest";
import { readClientEnv } from "@/lib/env/client";
import { readServerEnv } from "@/lib/env/server";

const validServerEnv = {
  DATABASE_URL: "postgresql://postgres:postgres@127.0.0.1:54322/postgres",
  SUPABASE_URL: "http://127.0.0.1:54321",
  SUPABASE_SERVICE_ROLE_KEY: "test-service-role",
  NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321",
  LLM_PROVIDER: "mock",
  GROQ_MODEL: "openai/gpt-oss-120b",
  OLLAMA_BASE_URL: "http://127.0.0.1:11434",
  OLLAMA_MODEL: "qwen3:4b",
  PUBLIC_LIVE_INFERENCE: "false",
  GLOBAL_DAILY_LIMIT: "20",
  VISITOR_DAILY_LIMIT: "3",
  IP_HASH_SALT: "test-only-salt-value",
};

describe("environment contract", () => {
  it("accepts explicit mock values in tests", () => {
    expect(readServerEnv(validServerEnv).LLM_PROVIDER).toBe("mock");
  });

  it("requires a Groq key only for the Groq provider", () => {
    expect(() => readServerEnv({ ...validServerEnv, LLM_PROVIDER: "groq" })).toThrow(
      "GROQ_API_KEY",
    );
  });

  it("exposes only the explicitly public Supabase URL to client validation", () => {
    expect(readClientEnv(validServerEnv)).toEqual({
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321",
    });
  });
});
