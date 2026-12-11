import type { RecipeSummary, RecipeDetail } from "@/types/recipe";
import { recipesResponseSchema, recipeDetailResponseSchema } from "@/schemas/recipeSchema";
import { serverEnv } from "@/lib/env";

const mealApiUrl = `${serverEnv.MEAL_API_URL}/${serverEnv.MEALDB_API_KEY}`;

export const getDesserts = async (): Promise<RecipeSummary[]> => {
  const response = await fetch(`${mealApiUrl}/filter.php?c=Dessert`);

  if (!response.ok) {
    throw new Error("Failed to fetch desserts");
  }

  const result = recipesResponseSchema.safeParse(await response.json());

  if (!result.success) {
    throw new Error("Invalid desserts data");
  }

  return result.data.meals ?? [];
};

export const getRecipeById = async (id: string): Promise<RecipeDetail | null> => {
  const response = await fetch(`${mealApiUrl}/lookup.php?i=${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch recipe");
  }

  const result = recipeDetailResponseSchema.safeParse(await response.json());

  if (!result.success) {
    throw new Error("Invalid recipe data");
  }

  return result.data.meals ? result.data.meals[0] : null;
};