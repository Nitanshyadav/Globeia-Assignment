import Actions from "../orders/Actions";
import { db } from "@/lib/db";
import { pickTen } from "@/lib/priority";

export const dynamic = "force-dynamic";
export default async function Today() {
  const all = await db.order.findMany();
  const held = all.filter((o) => o.stage === "ON_HOLD");

  return (
    <main className="home">
      <section className="hero"><h1>🎯 Today&apos;s 10</h1><p>What to work on first.</p></section>

      <table cellPadding={6} style={{ marginTop: 20, borderCollapse: "collapse" }}>
        <thead>
          <tr><th>#</th><th>Order</th><th>Customer</th><th>Stage</th><th>Target date</th><th>Why picked</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {pickTen(all).map((o, i) => (
            <tr key={o.reference}>
              <td>{i + 1}</td>
              <td>{o.reference}</td>
              <td>{o.customerName}</td>
              <td>{o.stage}</td>
              <td>{o.target}</td>
              <td>{o.why}</td>
              <td><Actions reference={o.reference} stage={o.stage} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>On hold, follow up separately</h2>
      <table cellPadding={6} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr><th>Order</th><th>Customer</th><th>Reason</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {held.map((o) => (
            <tr key={o.reference}>
              <td>{o.reference}</td>
              <td>{o.customerName}</td>
              <td>{o.holdReason ?? "Reason missing"}</td>
              <td><Actions reference={o.reference} stage={o.stage} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}