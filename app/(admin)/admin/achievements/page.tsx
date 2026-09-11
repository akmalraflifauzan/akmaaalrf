import { prisma } from "@/lib/prisma"
import { AchievementsTable } from "@/components/admin/achievements/AchievementsTable"

export default async function AdminAchievementsPage() {
  const achievements = await prisma.achievement.findMany({
    orderBy: [{ order: "asc" }, { date: "desc" }],
  })

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold">Achievements</h1>
        <p className="text-sm text-muted-foreground">
          Manage certifications, awards, and other achievements.
        </p>
      </div>
      <AchievementsTable achievements={achievements} />
    </div>
  )
}
