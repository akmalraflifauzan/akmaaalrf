"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  DashboardSquare01Icon,
  Folder02Icon,
  Award01Icon,
  UserCircleIcon,
  Doc01Icon,
  LogoutSquare01Icon,
} from "@hugeicons/core-free-icons"
import { cn } from "@/lib/utils"

const NAV_ITEMS: { href: string; label: string; icon: IconSvgElement }[] = [
  { href: "/admin", label: "Overview", icon: DashboardSquare01Icon },
  { href: "/admin/projects", label: "Projects", icon: Folder02Icon },
  { href: "/admin/achievements", label: "Achievements", icon: Award01Icon },
  { href: "/admin/profile", label: "Profile", icon: UserCircleIcon },
  { href: "/admin/cv", label: "CV", icon: Doc01Icon },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary/10 text-primary"
                : "text-foreground/80 hover:bg-muted hover:text-foreground"
            )}
          >
            <HugeiconsIcon icon={item.icon} strokeWidth={2} className="size-4" />
            {item.label}
          </Link>
        )
      })}

      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full page load is required so the route handler's Set-Cookie + redirect complete a real sign-out */}
      <a
        href="/api/auth/admin-signout"
        className="mt-4 flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <HugeiconsIcon icon={LogoutSquare01Icon} strokeWidth={2} className="size-4" />
        Sign out
      </a>
    </nav>
  )
}
