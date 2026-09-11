import { signOut } from "@/lib/auth"

// Clears a session that no longer matches ADMIN_EMAIL. Cookie mutation
// requires a Route Handler or Server Action, so app/(admin)/admin/layout.tsx
// redirects here instead of calling signOut() during render.
export async function GET() {
  await signOut({ redirectTo: "/login?error=unauthorized" })
}
