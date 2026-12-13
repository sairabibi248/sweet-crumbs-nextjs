import { z } from "zod";

export const orderStatusSchema = z.enum(["Pending", "Completed", "Cancelled"]);

export type OrderStatus = z.infer<typeof orderStatusSchema>;

export const orderSchema = z.object({
  customer: z.string().min(1, { message: "Customer name is required" }),
  product: z.string().min(1, { message: "Select a product" }),
  quantity: z.number({ message: "Enter a quantity" }).min(1, { message: "Quantity must be at least 1" }),
});

export type OrderFormFields = z.infer<typeof orderSchema>;

export const orderEntitySchema = orderSchema.extend({
  id: z.string(),
  status: orderStatusSchema,
});

export type Order = z.infer<typeof orderEntitySchema>;