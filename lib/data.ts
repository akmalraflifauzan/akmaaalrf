import { cache } from "react"
import { prisma } from "@/lib/prisma"

// Deduped per-request: generateMetadata, icon, opengraph-image, and the
// page component all need the profile but must not each hit the database.
export const getProfile = cache(async () => {
  return prisma.profile.findFirst()
})
