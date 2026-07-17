export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NODE_ENV === "production") {
    const { readServerEnv } = await import("./lib/env/server");
    readServerEnv(process.env);
  }
}
