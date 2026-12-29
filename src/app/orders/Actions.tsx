"use client";
import { useRouter } from "next/navigation";

export default function Actions({ reference, stage }: { reference: string; stage: string }) {
  const router = useRouter();

  async function send(action: string) {
    const actor = window.prompt("Your name", localStorage.getItem("actor") ?? "");
    if (!actor?.trim()) return;
    localStorage.setItem("actor", actor);
    const reason = action === "HOLD" ? window.prompt("Why is it on hold?") : "";
    if (reason === null) return;

    const res = await fetch(`/api/orders/${reference}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, actor, reason, expectedStage: stage }),
    });
    if (!res.ok) alert((await res.json()).error);
    router.refresh();
  }

  if (stage === "DELIVERED") return <>-</>;
  if (stage === "ON_HOLD") return <button onClick={() => send("RESUME")}>Take off hold</button>;
  return (
    <>
      <button onClick={() => send("NEXT")}>Next stage</button>{" "}
      <button onClick={() => send("HOLD")}>Hold</button>
    </>
  );
}