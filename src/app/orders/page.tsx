import { db } from "@/lib/db";
import { dueDate, getStatus, Service } from "@/lib/dates";
import { STAGES } from "@/lib/transitions";
import Actions from "./Actions";

export const dynamic = "force-dynamic";

export default async function Orders({ searchParams }: { searchParams: Promise<{ stage?: string; status?: string }> }) {
  const { stage, status } = await searchParams;
  const all = await db.order.findMany({ include: { history: { orderBy: { id: "asc" } } } });

  const rows = all
    .map((o) => {
      const due = dueDate(o.receivedOn, o.service as Service);
      const duplicate = all.some((x) => x.reference !== o.reference && x.email === o.email && x.service === o.service && x.receivedOn === o.receivedOn);
      return { ...o, due, status: getStatus(due, o.stage), duplicate };
    })
    .filter((o) => (!stage || o.stage === stage) && (!status || o.status === status))
    .sort((a, b) => a.due.localeCompare(b.due));

  return (
    <main className="home">
  <section className="hero"><h1>📋 Orders</h1><p>View, filter and update orders.</p></section>
      <form className="panel">
        <select name="stage" defaultValue={stage ?? ""}>
          <option value="">All stages</option>
          {[...STAGES, "ON_HOLD"].map((s) => <option key={s}>{s}</option>)}
        </select>{" "}
        <select name="status" defaultValue={status ?? ""}>
          <option value="">All statuses</option>
          <option value="LATE">Late</option>
          <option value="AT_RISK">At risk</option>
        </select>{" "}
        <button>Filter</button> <a href="/orders">Clear</a>
      </form>

      <table border={1} cellPadding={6} style={{ marginTop: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr><th>Order</th><th>Customer</th><th>Stage</th><th>Due</th><th>Needed by</th><th>Status</th><th>Actions</th><th>History</th></tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.reference}>
              <td>{o.reference}{o.duplicate && <div>Possible duplicate</div>}</td>
              <td>{o.customerName}</td>
              <td>{o.stage}{o.stage === "ON_HOLD" && <div>{o.holdReason ?? "Reason missing"}</div>}</td>
              <td>{o.due}</td>
              <td>{o.neededBy ?? "-"}</td>
              <td><span className={`badge ${o.status}`}>{o.status.replace("_", " ")}</span></td>
              <td><Actions reference={o.reference} stage={o.stage} /></td>
              <td>
                <details>
                  <summary>{o.history.length} changes</summary>
                  {o.history.map((h) => (
                    <div key={h.id}>{h.at.toISOString().slice(0, 16).replace("T", " ")} UTC, {h.actor}: {h.change}</div>
                  ))}
                </details>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}