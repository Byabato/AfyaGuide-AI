import { z } from "zod";

const clientSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
});

export type ClientEnv = z.infer<typeof clientSchema>;

export function readClientEnv(input: Record<string, string | undefined>): ClientEnv {
  return clientSchema.parse({
    NEXT_PUBLIC_SUPABASE_URL: input.NEXT_PUBLIC_SUPABASE_URL,
  });
}
