import type { OrderStatus } from "@/schemas/orderSchema";

export type { OrderStatus };

export type Order = {
  id: string;
  customer: string;
  product: string;
  quantity: number;
  status: OrderStatus;
};