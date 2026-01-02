import { supabase } from '../config/supabase.js'
import { v4 as uuidv4 } from 'uuid'

const BUCKET_NAME = 'items'

export async function uploadImage(file: Express.Multer.File): Promise<string> {
  const fileExt = file.originalname.split('.').pop()
  const fileName = `${uuidv4()}.${fileExt}`
  const filePath = `items/${fileName}`

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    })

  if (error) {
    throw new Error(`Failed to upload image: ${error.message}`)
  }

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath)

  return data.publicUrl
}

export async function deleteImage(url: string): Promise<void> {
  try {
    // Extract file path from URL
    const urlParts = url.split(`${BUCKET_NAME}/`)
    if (urlParts.length < 2) return

    const filePath = urlParts[1]

    await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath])
  } catch (error) {
    console.error('Error deleting image:', error)
    // Don't throw - image deletion is not critical
  }
}
