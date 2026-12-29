import { NextRequest, NextResponse } from "next/server";
import { TOKEN } from "@/lib/token";

export function proxy(req: NextRequest) {
  if (req.cookies.get("staff")?.value === TOKEN) return NextResponse.next();
  if (req.nextUrl.pathname.startsWith("/api")) {
    return NextResponse.json({ error: "Please log in" }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/login", req.url));
}

export const config = { matcher: ["/", "/orders/:path*", "/today/:path*", "/api/:path*"] };