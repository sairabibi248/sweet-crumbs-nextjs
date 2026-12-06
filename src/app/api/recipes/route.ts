import { NextResponse } from "next/server";
import { getDesserts, getRecipeById } from "@/api/recipes";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  const [recipes, featured] = await Promise.all([
    getDesserts(),
    getRecipeById("52893"),
  ]);

  return NextResponse.json({
    count: recipes.length,
    featured: featured?.strMeal ?? null,
    generatedAt: new Date().toISOString(),
    recipes,
  });
}
