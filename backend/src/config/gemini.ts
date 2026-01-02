import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = process.env.GEMINI_API_KEY

if (!apiKey) {
  console.warn('Warning: GEMINI_API_KEY not set. AI features will be disabled.')
}

export const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null
