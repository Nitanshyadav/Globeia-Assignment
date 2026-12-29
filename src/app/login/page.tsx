import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PASSWORD, TOKEN } from "@/lib/token";

async function login(form: FormData) {
  "use server";
  if (form.get("password") !== PASSWORD) redirect("/login?error=1");
  (await cookies()).set("staff", TOKEN, { httpOnly: true, sameSite: "lax" });
  redirect("/");
}

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="home login">
      <section className="hero"><h1>Staff login</h1></section>
      <form action={login} className="panel">
        <input name="password" type="password" placeholder="Password" required />{" "}
        <button>Log in</button>
        {error && <p>Wrong password</p>}
        <p><a href="/status">Customer? Check your order</a></p>
      </form>
    </main>
  );
}