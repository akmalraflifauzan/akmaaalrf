import { prisma } from "@/lib/prisma"
import { ProfileForm } from "@/components/admin/profile/ProfileForm"

export default async function AdminProfilePage() {
  const profile = await prisma.profile.findFirst()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold">Profile</h1>
        <p className="text-sm text-muted-foreground">
          Edit the name, role, bio, portrait, and contact links shown on the
          public site.
        </p>
      </div>
      <div className="max-w-2xl">
        <ProfileForm profile={profile} />
      </div>
    </div>
  )
}
