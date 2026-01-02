export interface Item {
  id: string
  name: string
  description?: string
  category?: string
  location?: string
  photo_url?: string
  created_at: string
  updated_at: string
}

export interface CreateItemInput {
  name: string
  description?: string
  category?: string
  location?: string
  photo?: File
}

export interface UpdateItemInput {
  name?: string
  description?: string
  category?: string
  location?: string
  photo?: File
}

export interface AIRecognitionResult {
  suggestedName: string
  suggestedCategory?: string
  confidence: number
}
