import { db } from "@/lib/db";
import { TODAY } from "@/lib/dates";
import { applyAction } from "@/lib/transitions";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request, { params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  const body = await req.json().catch(() => null);
  const actor = String(body?.actor ?? "").trim();
  if (!actor) return fail("Your name is required", 400);

  const order = await db.order.findUnique({ where: { reference } });
  if (!order) return fail("Order not found", 404);
  if (body.expectedStage !== order.stage) return fail("Order has changed, please refresh", 409);

  let next;
  try {
    next = applyAction(order, body.action, String(body.reason ?? ""));
  } catch (e) {
    return fail((e as Error).message, 400);
  }

  const saved = await db.$transaction(async (tx) => {
    const result = await tx.order.updateMany({
      where: { reference, stage: order.stage },
      data: { ...next, stageSince: TODAY },
    });
    if (result.count === 0) return false;
    await tx.history.create({
      data: {
        orderRef: reference,
        actor,
        change: `${order.stage} -> ${next.stage}${next.holdReason ? `: ${next.holdReason}` : ""}`,
        at: new Date(`${TODAY}T${new Date().toISOString().slice(11)}`),
      },
    });
    return true;
  });

  return saved ? Response.json(next) : fail("Order has changed, please refresh", 409);
}
