import { z } from "zod"

const emptyToUndefined = (val: unknown) =>
  typeof val === "string" && val.trim() === "" ? undefined : val

const optionalUrl = z.preprocess(
  emptyToUndefined,
  z.url({ message: "Enter a valid URL." }).optional()
)

const optionalEmail = z.preprocess(
  emptyToUndefined,
  z.email({ message: "Enter a valid email address." }).optional()
)

const optionalString = z.preprocess(
  emptyToUndefined,
  z.string().trim().max(500).optional()
)

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(120),
  description: z.string().trim().min(1, "Description is required.").max(2000),
  techStack: z
    .array(z.string().trim().min(1).max(40))
    .max(20, "You can add up to 20 tech stack tags."),
  demoUrl: optionalUrl,
  repoUrl: optionalUrl,
  featured: z.coerce.boolean().default(false),
  order: z.coerce
    .number({ message: "Order must be a number." })
    .int("Order must be a whole number.")
    .default(0),
})

export type ProjectInput = z.infer<typeof projectSchema>

export const achievementSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(120),
  issuer: z.string().trim().min(1, "Issuer is required.").max(120),
  date: z.coerce.date({ message: "Enter a valid date." }),
  description: optionalString,
  category: optionalString,
  order: z.coerce
    .number({ message: "Order must be a number." })
    .int("Order must be a whole number.")
    .default(0),
})

export type AchievementInput = z.infer<typeof achievementSchema>

export const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  role: z.string().trim().min(1, "Role is required.").max(120),
  bio: z.string().trim().min(1, "Bio is required.").max(5000),
  email: optionalEmail,
  phone: optionalString,
  githubUrl: optionalUrl,
  instagramUrl: optionalUrl,
  linkedinUrl: optionalUrl,
})

export type ProfileInput = z.infer<typeof profileSchema>

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]

export const imageFileSchema = z
  .instanceof(File, { message: "Choose an image file." })
  .refine((file) => file.size > 0, "File is empty.")
  .refine(
    (file) => file.size <= MAX_IMAGE_BYTES,
    "Image must be 5MB or smaller."
  )
  .refine(
    (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
    "Unsupported image type. Use JPEG, PNG, WebP, or GIF."
  )

const MAX_CV_BYTES = 10 * 1024 * 1024

export const cvFileSchema = z
  .instanceof(File, { message: "Choose a PDF file." })
  .refine((file) => file.size > 0, "File is empty.")
  .refine((file) => file.size <= MAX_CV_BYTES, "CV must be 10MB or smaller.")
  .refine(
    (file) => file.type === "application/pdf",
    "CV must be a PDF file."
  )
