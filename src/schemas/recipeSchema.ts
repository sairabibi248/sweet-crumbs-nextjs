import { z } from "zod";

export const recipeSummarySchema = z.object({
  idMeal: z.string(),
  strMeal: z.string(),
  strMealThumb: z.string(),
});

export const recipesResponseSchema = z.object({
  meals: z.array(recipeSummarySchema).nullable(),
});

export type RecipeSummary = z.infer<typeof recipeSummarySchema>;

const textField = z
  .union([z.string(), z.number(), z.boolean(), z.null()])
  .transform((value) => (value === null ? null : String(value)));

export const recipeDetailSchema = z
  .object({
    idMeal: z.string(),
    strMeal: z.string(),
    strMealThumb: z.string(),
    strArea: z.string().nullable().transform((value) => value ?? ""),
    strInstructions: z.string().nullable().transform((value) => value ?? ""),
  })
  .catchall(textField);

export const recipeDetailResponseSchema = z.object({
  meals: z.array(recipeDetailSchema).nullable(),
});

export type RecipeDetail = z.infer<typeof recipeDetailSchema>;