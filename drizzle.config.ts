import { config } from 'dotenv';
import { defineConfig } from "drizzle-kit";

// Force Drizzle to look at .env.local specifically
config({ path: '.env.local' });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});