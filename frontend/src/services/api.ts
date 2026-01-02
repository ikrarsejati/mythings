import axios from 'axios'
import type { Item, CreateItemInput, UpdateItemInput, AIRecognitionResult } from '../types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Items API
export const itemsApi = {
  getAll: async (search?: string): Promise<Item[]> => {
    const { data } = await api.get('/items', {
      params: search ? { search } : undefined,
    })
    return data
  },

  getById: async (id: string): Promise<Item> => {
    const { data } = await api.get(`/items/${id}`)
    return data
  },

  create: async (input: CreateItemInput): Promise<Item> => {
    const formData = new FormData()
    formData.append('name', input.name)
    if (input.description) formData.append('description', input.description)
    if (input.category) formData.append('category', input.category)
    if (input.location) formData.append('location', input.location)
    if (input.photo) formData.append('photo', input.photo)

    const { data } = await api.post('/items', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return data
  },

  update: async (id: string, input: UpdateItemInput): Promise<Item> => {
    const formData = new FormData()
    if (input.name) formData.append('name', input.name)
    if (input.description) formData.append('description', input.description)
    if (input.category) formData.append('category', input.category)
    if (input.location) formData.append('location', input.location)
    if (input.photo) formData.append('photo', input.photo)

    const { data } = await api.put(`/items/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/items/${id}`)
  },

  recognizeImage: async (photo: File): Promise<AIRecognitionResult> => {
    const formData = new FormData()
    formData.append('photo', photo)

    const { data } = await api.post('/items/recognize', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return data
  },
}

export default api
