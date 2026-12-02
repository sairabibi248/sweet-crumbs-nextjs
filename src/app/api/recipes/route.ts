import { NextResponse } from "next/server";
import { getDesserts } from "@/api/recipes";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  const recipes = await getDesserts();
  return NextResponse.json({
    count: recipes.length,
    generatedAt: new Date().toISOString(),
    recipes,
  });
}