import { z } from "zod";

const serverEnvSchema = z.object({
  MEAL_API_URL: z.string().url(),
  MEALDB_API_KEY: z.string().min(1),
});

export const serverEnv = serverEnvSchema.parse({
  MEAL_API_URL: process.env.MEAL_API_URL,
  MEALDB_API_KEY: process.env.MEALDB_API_KEY,
});