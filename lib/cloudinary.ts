import "server-only";

import {
  v2 as cloudinary,
  type UploadApiOptions,
  type UploadApiResponse,
} from "cloudinary";

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
  process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  throw new Error(
    "Missing Cloudinary environment variables (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)."
  );
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
  secure: true,
});

export type UploadResult = {
  secureUrl: string;
  publicId: string;
};

export type CloudinaryResourceType = "image" | "raw";

async function toBuffer(file: File | Buffer): Promise<Buffer> {
  if (Buffer.isBuffer(file)) return file;
  return Buffer.from(await file.arrayBuffer());
}

function uploadBuffer(
  buffer: Buffer,
  options: UploadApiOptions
): Promise<UploadApiResponse> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => {
        if (error) return reject(error);
        if (!result) return reject(new Error("Cloudinary returned no result."));
        resolve(result);
      })
      .end(buffer);
  });
}

export async function uploadImage(
  file: File | Buffer,
  options: { folder?: string } = {}
): Promise<UploadResult> {
  const buffer = await toBuffer(file);
  const result = await uploadBuffer(buffer, {
    resource_type: "image",
    folder: options.folder ?? "portfolio/images",
    overwrite: true,
    invalidate: true,
    transformation: [{ fetch_format: "auto", quality: "auto" }],
  });

  return { secureUrl: result.secure_url, publicId: result.public_id };
}

export async function uploadRaw(
  file: File | Buffer,
  options: { folder?: string } = {}
): Promise<UploadResult> {
  const buffer = await toBuffer(file);
  const result = await uploadBuffer(buffer, {
    resource_type: "raw",
    folder: options.folder ?? "portfolio/cv",
    overwrite: true,
    invalidate: true,
  });

  return { secureUrl: result.secure_url, publicId: result.public_id };
}

export async function deleteAsset(
  publicId: string,
  resourceType: CloudinaryResourceType = "image"
): Promise<void> {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
    invalidate: true,
  });
}
