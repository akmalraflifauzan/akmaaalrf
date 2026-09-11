import Image from "next/image";
import type { Achievement } from "@prisma/client";
import { HugeiconsIcon } from "@hugeicons/react";
import { Award01Icon, Calendar01Icon, Download01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StaggerGrid } from "@/components/animations/StaggerGrid";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <Card className="flex-row gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface">
        {achievement.imageUrl ? (
          <Image
            src={achievement.imageUrl}
            alt={achievement.title}
            width={64}
            height={64}
            className="size-full object-cover"
          />
        ) : (
          <HugeiconsIcon
            icon={Award01Icon}
            strokeWidth={1.5}
            className="size-6 text-muted-foreground"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <CardHeader className="p-0">
          <CardTitle className="text-sm">{achievement.title}</CardTitle>
        </CardHeader>
        <p className="text-xs text-muted-foreground">{achievement.issuer}</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <HugeiconsIcon icon={Calendar01Icon} strokeWidth={2} className="size-3" />
          {formatDate(achievement.date)}
        </div>
        {achievement.description && (
          <CardContent className="p-0 pt-1">
            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {achievement.description}
            </p>
          </CardContent>
        )}
        {achievement.category && (
          <Badge variant="secondary" className="mt-1 w-fit">
            {achievement.category}
          </Badge>
        )}
      </div>
    </Card>
  );
}

export function Achievements({
  achievements,
  cvUrl,
}: {
  achievements: Achievement[];
  cvUrl: string | null;
}) {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Achievements
        </h2>
        <Button
          size="lg"
          disabled={!cvUrl}
          title={cvUrl ? undefined : "CV has not been uploaded yet"}
          render={cvUrl ? <a href={cvUrl} target="_blank" rel="noopener noreferrer" download /> : undefined}
        >
          <HugeiconsIcon icon={Download01Icon} strokeWidth={2} />
          Download CV
        </Button>
      </div>

      {achievements.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center">
          <HugeiconsIcon
            icon={Award01Icon}
            strokeWidth={1.5}
            className="size-8 text-muted-foreground"
          />
          <p className="text-sm text-muted-foreground">
            No achievements have been added yet.
          </p>
        </div>
      ) : (
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </StaggerGrid>
      )}
    </section>
  );
}
