import { db } from "@/lib/db";
import { pickTen } from "@/lib/priority";

export const dynamic = "force-dynamic";

export default async function Today() {
  const all = await db.order.findMany();
  const held = all.filter((o) => o.stage === "ON_HOLD");

  return (
    <main className="home">
  <section className="hero"><h1>🎯 Today&apos;s 10</h1><p>What to work on first.</p></section>
      <ol>
        {pickTen(all).map((o) => (
          <li key={o.reference}>{o.reference}, {o.customerName}, {o.stage}: {o.why} (target {o.target})</li>
        ))}
      </ol>
      <h2>On hold, follow up separately</h2>
      <ul>
        {held.map((o) => <li key={o.reference}>{o.reference}: {o.holdReason ?? "Reason missing"}</li>)}
      </ul>
    </main>
  );
}