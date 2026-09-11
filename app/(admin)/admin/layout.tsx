import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { AdminNav } from "@/components/admin/AdminNav"

export default async function AdminLayout({
  children,
}: LayoutProps<"/admin">) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.email !== process.env.ADMIN_EMAIL) {
    redirect("/api/auth/admin-signout")
  }

  return (
    <div className="mx-auto flex min-h-full w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
      <aside className="shrink-0 md:w-52">
        <div className="mb-4 px-3 md:mb-6">
          <p className="text-sm font-semibold text-foreground">Admin</p>
          <p className="truncate text-xs text-muted-foreground">
            {session.user.email}
          </p>
        </div>
        <AdminNav />
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
