"use server";

import { suggestSchema } from "@/schemas/suggestSchema";

export async function suggestDessert(prevState: string, formData: FormData) {
  const result = suggestSchema.safeParse({
    dessert: formData.get("dessert"),
  });

  if (!result.success) {
    return result.error.issues[0]?.message ?? "Invalid input";
  }

  const name = result.data.dessert;

  console.log("New dessert suggestion:", name);

  return `Thank you! "${name}" has been suggested`;
}