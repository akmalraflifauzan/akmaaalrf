"use client"

import Image from "next/image"
import type { Achievement } from "@prisma/client"
import { HugeiconsIcon } from "@hugeicons/react"
import { Award01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { AchievementDialog } from "@/components/admin/achievements/AchievementDialog"
import { deleteAchievement } from "@/app/(admin)/admin/achievements/actions"
import { DeleteButton } from "@/components/admin/DeleteButton"

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date)
}

export function AchievementsTable({ achievements }: { achievements: Achievement[] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {achievements.length} achievement{achievements.length === 1 ? "" : "s"}
        </p>
        <AchievementDialog />
      </div>

      {achievements.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-16 text-center">
          <HugeiconsIcon icon={Award01Icon} strokeWidth={1.5} className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No achievements yet.</p>
        </div>
      ) : (
        <div className="rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-14"></TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Issuer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {achievements.map((achievement) => (
                <TableRow key={achievement.id}>
                  <TableCell>
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-surface">
                      {achievement.imageUrl ? (
                        <Image
                          src={achievement.imageUrl}
                          alt={achievement.title}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <HugeiconsIcon
                          icon={Award01Icon}
                          strokeWidth={1.5}
                          className="absolute inset-0 m-auto size-4 text-muted-foreground"
                        />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-56">
                    <span className="truncate font-medium text-foreground">
                      {achievement.title}
                    </span>
                  </TableCell>
                  <TableCell className="max-w-40 truncate">{achievement.issuer}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(achievement.date)}
                  </TableCell>
                  <TableCell>
                    {achievement.category ? (
                      <Badge variant="secondary">{achievement.category}</Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>{achievement.order}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <AchievementDialog achievement={achievement} />
                      <DeleteButton
                        id={achievement.id}
                        itemLabel="Achievement"
                        action={deleteAchievement}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
