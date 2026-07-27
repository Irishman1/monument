import { NextResponse } from "next/server";
import { appendOrder, type Order } from "@/lib/orders-store";
import { isValidUaPhone, formatPhoneForStorage } from "@/lib/phone";

// CRM integration point: set CRM_WEBHOOK_URL env var to forward every new
// order (name, phone, items, total, source) to an external CRM/webhook.
async function forwardToCrm(order: Order) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
  } catch (err) {
    console.error("CRM webhook failed", err);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, phone, comment, items = [], total = 0, source = "checkout" } = body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ error: "invalid_name" }, { status: 400 });
  }
  if (!phone || !isValidUaPhone(phone)) {
    return NextResponse.json({ error: "invalid_phone" }, { status: 400 });
  }

  const order: Order = {
    id: `ord_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: Date.now(),
    name: name.trim(),
    phone: formatPhoneForStorage(phone),
    comment: typeof comment === "string" ? comment.trim() : undefined,
    source,
    items,
    total,
    status: "new",
  };

  await appendOrder(order);
  await forwardToCrm(order);

  return NextResponse.json({ ok: true, id: order.id });
}
