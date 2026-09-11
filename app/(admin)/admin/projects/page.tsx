import { prisma } from "@/lib/prisma"
import { ProjectsTable } from "@/components/admin/projects/ProjectsTable"

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
  })

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg font-semibold">Projects</h1>
        <p className="text-sm text-muted-foreground">
          Manage the projects shown on the public site.
        </p>
      </div>
      <ProjectsTable projects={projects} />
    </div>
  )
}
