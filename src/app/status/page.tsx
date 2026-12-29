"use client";
import { useActionState } from "react";
import { checkStatus } from "./actions";

export default function Status() {
  const [result, action, pending] = useActionState(checkStatus, null);

  return (
    <main className="home">
  <section className="hero"><h1>🔎 Check your order</h1><p>Enter your reference and email.</p></section>
      <form action={action} className="panel">
        <input name="reference" placeholder="Order reference" required />{" "}
        <input name="email" type="email" placeholder="Email" required />{" "}
        <button disabled={pending}>Check</button>
      </form>
      {result?.error && <p>{result.error}</p>}
      {result?.view && (
        <div className="panel">
          <h2>{result.view.reference}</h2>
          <p>{result.view.message}</p>
          <p>{result.view.timing}</p>
        </div>
      )}
    </main>
  );
}