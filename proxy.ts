import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"

// Optimistic check only: confirms a session cookie decodes, nothing more.
// The allowlist (ADMIN_EMAIL) is enforced in app/(admin)/admin/layout.tsx.
export default auth((req) => {
  if (!req.auth) {
    return NextResponse.redirect(new URL("/login", req.nextUrl))
  }
})

export const config = {
  matcher: ["/admin/:path*"],
}
