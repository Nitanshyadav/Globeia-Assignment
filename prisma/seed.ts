import { PrismaClient } from "@prisma/client";
import orders from "../data/orders.json";

const db = new PrismaClient();

async function main() {
  for (const o of orders) {
    const data = { ...o, email: o.email.trim().toLowerCase() };
    await db.order.upsert({ where: { reference: o.reference }, update: {}, create: data });
  }
  console.log(`Orders in database: ${await db.order.count()}`);
}

main().finally(() => db.$disconnect());
