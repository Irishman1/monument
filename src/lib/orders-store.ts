import { promises as fs } from "node:fs";
import path from "node:path";

export interface Order {
  id: string;
  createdAt: number;
  name: string;
  phone: string;
  comment?: string;
  source: "checkout" | "quick-order" | "configurator" | "contact";
  items: { productId?: string; name: string; price: number; quantity: number }[];
  total: number;
  status: "new" | "processed";
}

const filePath = path.join(process.cwd(), "src", "data", "orders.json");

export async function readOrders(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function appendOrder(order: Order) {
  const orders = await readOrders();
  orders.unshift(order);
  await fs.writeFile(filePath, JSON.stringify(orders, null, 2), "utf-8");
  return order;
}
