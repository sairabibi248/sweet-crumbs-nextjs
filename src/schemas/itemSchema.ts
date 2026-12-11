import { z } from "zod";

export const categorySchema = z.enum(["Cakes", "Donuts", "Macarons", "Cupcakes", "Cookies"]);

export const itemSchema = z.object({
  title: z.string().min(1, { message: "Name is required" }),
  category: categorySchema,
  price: z.number({ message: "Enter a price" }).min(1, { message: "Price must be at least 1" }),
  quantity: z.number({ message: "Enter a quantity" }).min(0, { message: "Quantity can not be negative" }),
  image: z.string().min(1, { message: "Select an image" }),
});

export type ItemFormFields = z.infer<typeof itemSchema>;

export const itemApiSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: categorySchema,
  price: z.number(),
  quantity: z.number(),
  image: z.string(),
});

export const itemsApiSchema = z.array(itemApiSchema);

export type Item = z.infer<typeof itemApiSchema>;