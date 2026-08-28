import type { Config } from "drizzle-kit";

export default {
  schema: "./src/db/schema.ts",
  out: "./src/drizzle",
  dialect: "sqlite",
  driver: "expo", // Ensures compatibility with Expo SQLite
} satisfies Config;
