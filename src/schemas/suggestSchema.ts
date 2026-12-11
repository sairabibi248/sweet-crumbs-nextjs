import { z } from "zod";

export const suggestSchema = z.object({
  dessert: z
    .string({ message: "Please write a dessert name" })
    .trim()
    .min(1, { message: "Please write a dessert name" }),
});