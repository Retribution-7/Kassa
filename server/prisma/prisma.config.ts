import { defineConfig } from "prisma/config";

export default defineConfig({
  migrations: {
    seed: "bunx tsx prisma/seed.ts",
  },
});
