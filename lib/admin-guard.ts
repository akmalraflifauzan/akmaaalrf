import "server-only"

import { auth } from "@/lib/auth"

// Every admin Server Action must call this before touching Prisma or
// Cloudinary. The (admin) layout already blocks page navigation, but
// Server Actions are callable directly and need their own session check.
export async function requireAdmin() {
  const session = await auth()

  if (!session?.user || session.user.email !== process.env.ADMIN_EMAIL) {
    throw new Error("Unauthorized")
  }

  return session
}
