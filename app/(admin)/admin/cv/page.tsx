import { prisma } from "@/lib/prisma"
import { CvForm } from "@/components/admin/cv/CvForm"

export default async function AdminCvPage() {
  const profile = await prisma.profile.findFirst()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold">CV</h1>
        <p className="text-sm text-muted-foreground">
          Upload or replace the PDF resume shown on the public site.
        </p>
      </div>
      <CvForm cvUrl={profile?.cvUrl ?? null} />
    </div>
  )
}
