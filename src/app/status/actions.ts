"use server";
import { db } from "@/lib/db";
import { customerView } from "@/lib/customer";

export async function checkStatus(_previous: unknown, form: FormData) {
  const reference = String(form.get("reference") ?? "").trim().toUpperCase();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const order = await db.order.findFirst({ where: { reference, email } });
  if (!order) return { error: "We could not find an order with those details." };
  return { view: customerView(order) };
}