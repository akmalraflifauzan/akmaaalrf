"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/admin-guard"
import { deleteAsset, uploadImage } from "@/lib/cloudinary"
import { projectSchema, imageFileSchema } from "@/lib/validations"
import {
  fieldErrorsFromZod,
  type ActionState,
} from "@/lib/action-state"

function parseTechStack(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== "string") return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : []
  } catch {
    return []
  }
}

function parseProjectForm(formData: FormData) {
  return projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    techStack: parseTechStack(formData.get("techStack")),
    demoUrl: formData.get("demoUrl"),
    repoUrl: formData.get("repoUrl"),
    featured: formData.get("featured") === "on",
    order: formData.get("order"),
  })
}

function revalidateProjectPaths() {
  revalidatePath("/")
  revalidatePath("/admin/projects")
  revalidatePath("/admin")
}

export async function createProject(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin()

  const parsed = parseProjectForm(formData)
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: fieldErrorsFromZod(parsed.error),
    }
  }

  const imageEntry = formData.get("image")
  let image: { secureUrl: string; publicId: string } | null = null

  if (imageEntry instanceof File && imageEntry.size > 0) {
    const imageParsed = imageFileSchema.safeParse(imageEntry)
    if (!imageParsed.success) {
      return {
        status: "error",
        message: imageParsed.error.issues[0]?.message ?? "Invalid image.",
      }
    }
    image = await uploadImage(imageParsed.data, { folder: "portfolio/projects" })
  }

  try {
    await prisma.project.create({
      data: {
        ...parsed.data,
        imageUrl: image?.secureUrl,
        imageId: image?.publicId,
      },
    })
  } catch {
    if (image) await deleteAsset(image.publicId, "image").catch(() => {})
    return { status: "error", message: "Failed to create project." }
  }

  revalidateProjectPaths()
  return { status: "success", message: "Project created." }
}

export async function updateProject(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin()

  const id = formData.get("id")
  if (typeof id !== "string" || !id) {
    return { status: "error", message: "Missing project id." }
  }

  const existing = await prisma.project.findUnique({ where: { id } })
  if (!existing) {
    return { status: "error", message: "Project not found." }
  }

  const parsed = parseProjectForm(formData)
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: fieldErrorsFromZod(parsed.error),
    }
  }

  const imageEntry = formData.get("image")
  let image: { secureUrl: string; publicId: string } | null = null

  if (imageEntry instanceof File && imageEntry.size > 0) {
    const imageParsed = imageFileSchema.safeParse(imageEntry)
    if (!imageParsed.success) {
      return {
        status: "error",
        message: imageParsed.error.issues[0]?.message ?? "Invalid image.",
      }
    }
    image = await uploadImage(imageParsed.data, { folder: "portfolio/projects" })
  }

  try {
    await prisma.project.update({
      where: { id },
      data: {
        ...parsed.data,
        ...(image ? { imageUrl: image.secureUrl, imageId: image.publicId } : {}),
      },
    })
  } catch {
    if (image) await deleteAsset(image.publicId, "image").catch(() => {})
    return { status: "error", message: "Failed to update project." }
  }

  if (image && existing.imageId) {
    await deleteAsset(existing.imageId, "image").catch(() => {})
  }

  revalidateProjectPaths()
  return { status: "success", message: "Project updated." }
}

export async function deleteProject(
  id: string
): Promise<{ status: "success" | "error"; message?: string }> {
  await requireAdmin()

  const existing = await prisma.project.findUnique({ where: { id } })
  if (!existing) {
    return { status: "error", message: "Project not found." }
  }

  await prisma.project.delete({ where: { id } })

  if (existing.imageId) {
    await deleteAsset(existing.imageId, "image").catch(() => {})
  }

  revalidateProjectPaths()
  return { status: "success" }
}
