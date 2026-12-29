"use client";
import { useActionState } from "react";
import { checkStatus } from "./actions";

export default function Status() {
  const [result, action, pending] = useActionState(checkStatus, null);

  return (
    <main style={{ padding: 16 }}>
      <h1>Check your order</h1>
      <form action={action}>
        <input name="reference" placeholder="Order reference" required />{" "}
        <input name="email" type="email" placeholder="Email" required />{" "}
        <button disabled={pending}>Check</button>
      </form>
      {result?.error && <p>{result.error}</p>}
      {result?.view && (
        <div>
          <h2>{result.view.reference}</h2>
          <p>{result.view.message}</p>
          <p>{result.view.timing}</p>
        </div>
      )}
    </main>
  );
}