import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  Folder02Icon,
  Award01Icon,
  UserCircleIcon,
  Doc01Icon,
  CheckmarkCircle02Icon,
  Alert02Icon,
} from "@hugeicons/core-free-icons"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function SummaryCard({
  href,
  icon,
  label,
  value,
}: {
  href: string
  icon: IconSvgElement
  label: string
  value: string
}) {
  return (
    <Link href={href}>
      <Card className="transition-colors hover:bg-muted/50">
        <CardHeader className="flex-row items-center gap-3 space-y-0">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <HugeiconsIcon icon={icon} strokeWidth={2} className="size-4.5" />
          </div>
          <div>
            <CardTitle className="text-xs font-medium text-muted-foreground">
              {label}
            </CardTitle>
            <p className="text-lg font-semibold text-foreground">{value}</p>
          </div>
        </CardHeader>
      </Card>
    </Link>
  )
}

export default async function AdminDashboardPage() {
  const [projectCount, achievementCount, profile] = await Promise.all([
    prisma.project.count(),
    prisma.achievement.count(),
    prisma.profile.findFirst(),
  ])

  const profileComplete = Boolean(
    profile?.name && profile?.role && profile?.bio && profile?.email
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Signed in as the site owner. Manage content from the sections below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          href="/admin/projects"
          icon={Folder02Icon}
          label="Projects"
          value={String(projectCount)}
        />
        <SummaryCard
          href="/admin/achievements"
          icon={Award01Icon}
          label="Achievements"
          value={String(achievementCount)}
        />
        <SummaryCard
          href="/admin/profile"
          icon={UserCircleIcon}
          label="Profile"
          value={profileComplete ? "Complete" : "Incomplete"}
        />
        <SummaryCard
          href="/admin/cv"
          icon={Doc01Icon}
          label="CV"
          value={profile?.cvUrl ? "Uploaded" : "Missing"}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Checklist</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <ChecklistItem
            done={profileComplete}
            label="Profile has a name, role, bio, and email"
            href="/admin/profile"
          />
          <ChecklistItem
            done={Boolean(profile?.photoUrl)}
            label="Portrait photo uploaded"
            href="/admin/profile"
          />
          <ChecklistItem
            done={Boolean(profile?.cvUrl)}
            label="CV uploaded"
            href="/admin/cv"
          />
          <ChecklistItem
            done={projectCount > 0}
            label="At least one project added"
            href="/admin/projects"
          />
          <ChecklistItem
            done={achievementCount > 0}
            label="At least one achievement added"
            href="/admin/achievements"
          />
        </CardContent>
      </Card>
    </div>
  )
}

function ChecklistItem({
  done,
  label,
  href,
}: {
  done: boolean
  label: string
  href: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md px-2 py-1.5">
      <div className="flex items-center gap-2 text-sm">
        <HugeiconsIcon
          icon={done ? CheckmarkCircle02Icon : Alert02Icon}
          strokeWidth={2}
          className={done ? "size-4 text-primary" : "size-4 text-muted-foreground"}
        />
        <span className={done ? "text-foreground" : "text-muted-foreground"}>
          {label}
        </span>
      </div>
      {!done && (
        <Button variant="outline" size="sm" render={<Link href={href} />}>
          Fix
        </Button>
      )}
    </div>
  )
}
