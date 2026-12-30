import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { dueDate, getStatus, Service } from "@/lib/dates";

export const dynamic = "force-dynamic";

async function logout() {
  "use server";
  (await cookies()).delete("staff");
  redirect("/login");
}

export default async function Home() {
  const orders = await db.order.findMany();
  const statuses = orders.map((o) => getStatus(dueDate(o.receivedOn, o.service as Service), o.stage));
  const count = (s: string) => statuses.filter((x) => x === s).length;

  return (
    
    <main className="home">
      <section className="hero">
        <h1>PaperTrail</h1>
        <p>Track every document order and catch delays early.</p>
      </section>

      <section className="grid">
        <div className="stat"><b>{orders.length - count("DELIVERED")}</b>Open orders</div>
        <div className="stat LATE"><b>{count("LATE")}</b>Late</div>
        <div className="stat AT_RISK"><b>{count("AT_RISK")}</b>At risk</div>
      </section>

      <section className="grid">
        <Link className="card" href="/orders"><h2>📋 Orders</h2><p>View, filter and update orders.</p></Link>
        <Link className="card" href="/today"><h2>🎯 Today&apos;s 10</h2><p>See what to work on first.</p></Link>
        <Link className="card" href="/status"><h2>🔎 Customer status</h2><p>Check where an order stands.</p></Link>
      </section>
      <form action={logout} style={{ textAlign: "center", marginTop: 24 }}>
  <button>Log out</button>
</form>
    </main>
  );
}