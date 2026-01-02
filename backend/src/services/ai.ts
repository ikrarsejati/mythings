import { genAI } from '../config/gemini.js'

export interface AIRecognitionResult {
  suggestedName: string
  suggestedCategory?: string
  confidence: number
}

export async function recognizeItemFromImage(
  imageBuffer: Buffer,
  mimeType: string
): Promise<AIRecognitionResult> {
  if (!genAI) {
    throw new Error('Gemini AI is not configured')
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const prompt = `Analyze this image and identify the object.
    Provide the response in the following JSON format:
    {
      "name": "specific name of the item (e.g., 'Wireless Mouse', 'Coffee Mug')",
      "category": "general category (e.g., 'Electronics', 'Kitchen', 'Clothing')",
      "confidence": 0.95
    }

    Only return valid JSON, nothing else.`

    const imagePart = {
      inlineData: {
        data: imageBuffer.toString('base64'),
        mimeType,
      },
    }

    const result = await model.generateContent([prompt, imagePart])
    const response = await result.response
    const text = response.text()

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response')
    }

    const parsed = JSON.parse(jsonMatch[0])

    return {
      suggestedName: parsed.name || 'Unknown Item',
      suggestedCategory: parsed.category || undefined,
      confidence: parsed.confidence || 0.5,
    }
  } catch (error) {
    console.error('AI recognition error:', error)
    throw new Error('Failed to recognize item from image')
  }
}
