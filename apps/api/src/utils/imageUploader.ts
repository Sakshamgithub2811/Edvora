import { v2 as cloudinary, type UploadApiOptions, type UploadApiResponse } from "cloudinary"

export interface UploadedFileLike {
  tempFilePath: string
}

export async function uploadImageToCloudinary(
  file: UploadedFileLike,
  folder: string,
  height?: number,
  quality?: number
): Promise<UploadApiResponse> {
  const options: UploadApiOptions = {
    folder,
    resource_type: "auto",
  }
  if (height) options.height = height
  if (quality) options.quality = quality

  return cloudinary.uploader.upload(file.tempFilePath, options)
}
