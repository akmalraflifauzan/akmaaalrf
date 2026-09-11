"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/admin-guard"
import { deleteAsset, uploadImage } from "@/lib/cloudinary"
import { profileSchema, imageFileSchema } from "@/lib/validations"
import {
  fieldErrorsFromZod,
  type ActionState,
} from "@/lib/action-state"

function revalidateProfilePaths() {
  revalidatePath("/")
  revalidatePath("/admin/profile")
  revalidatePath("/admin")
}

export async function updateProfile(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin()

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    role: formData.get("role"),
    bio: formData.get("bio"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    githubUrl: formData.get("githubUrl"),
    instagramUrl: formData.get("instagramUrl"),
    linkedinUrl: formData.get("linkedinUrl"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: fieldErrorsFromZod(parsed.error),
    }
  }

  const photoEntry = formData.get("photo")
  let photo: { secureUrl: string; publicId: string } | null = null

  if (photoEntry instanceof File && photoEntry.size > 0) {
    const photoParsed = imageFileSchema.safeParse(photoEntry)
    if (!photoParsed.success) {
      return {
        status: "error",
        message: photoParsed.error.issues[0]?.message ?? "Invalid image.",
      }
    }
    photo = await uploadImage(photoParsed.data, { folder: "portfolio/profile" })
  }

  const existing = await prisma.profile.findFirst()

  try {
    if (existing) {
      await prisma.profile.update({
        where: { id: existing.id },
        data: {
          ...parsed.data,
          ...(photo ? { photoUrl: photo.secureUrl, photoId: photo.publicId } : {}),
        },
      })
    } else {
      await prisma.profile.create({
        data: {
          ...parsed.data,
          photoUrl: photo?.secureUrl,
          photoId: photo?.publicId,
        },
      })
    }
  } catch {
    if (photo) await deleteAsset(photo.publicId, "image").catch(() => {})
    return { status: "error", message: "Failed to save profile." }
  }

  if (photo && existing?.photoId) {
    await deleteAsset(existing.photoId, "image").catch(() => {})
  }

  revalidateProfilePaths()
  return { status: "success", message: "Profile updated." }
}
