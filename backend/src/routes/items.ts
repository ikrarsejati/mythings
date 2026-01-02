import express from 'express'
import { supabase } from '../config/supabase.js'
import { upload } from '../middleware/upload.js'
import { uploadImage, deleteImage } from '../services/storage.js'
import { recognizeItemFromImage } from '../services/ai.js'
import type { CreateItemInput, UpdateItemInput } from '../types/index.js'

const router = express.Router()

// Get all items with optional search
router.get('/', async (req, res, next) => {
  try {
    const { search } = req.query

    let query = supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false })

    if (search && typeof search === 'string') {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,category.ilike.%${search}%,location.ilike.%${search}%`)
    }

    const { data, error } = await query

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
})

// Get item by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params

    const { data, error } = await supabase
      .from('items')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    if (!data) {
      return res.status(404).json({ error: 'Item not found' })
    }

    res.json(data)
  } catch (error) {
    next(error)
  }
})

// Create new item
router.post('/', upload.single('photo'), async (req, res, next) => {
  try {
    const input: CreateItemInput = {
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      location: req.body.location,
    }

    let photoUrl: string | undefined

    if (req.file) {
      photoUrl = await uploadImage(req.file)
    }

    const { data, error } = await supabase
      .from('items')
      .insert({
        ...input,
        photo_url: photoUrl,
      })
      .select()
      .single()

    if (error) throw error

    res.status(201).json(data)
  } catch (error) {
    next(error)
  }
})

// Update item
router.put('/:id', upload.single('photo'), async (req, res, next) => {
  try {
    const { id } = req.params
    const input: UpdateItemInput = {
      name: req.body.name,
      description: req.body.description,
      category: req.body.category,
      location: req.body.location,
    }

    // Get existing item
    const { data: existingItem } = await supabase
      .from('items')
      .select('photo_url')
      .eq('id', id)
      .single()

    let photoUrl = existingItem?.photo_url

    // Handle new photo upload
    if (req.file) {
      // Delete old photo if exists
      if (photoUrl) {
        await deleteImage(photoUrl)
      }
      photoUrl = await uploadImage(req.file)
    }

    const { data, error } = await supabase
      .from('items')
      .update({
        ...input,
        photo_url: photoUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
})

// Delete item
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params

    // Get item to delete photo
    const { data: item } = await supabase
      .from('items')
      .select('photo_url')
      .eq('id', id)
      .single()

    if (item?.photo_url) {
      await deleteImage(item.photo_url)
    }

    const { error } = await supabase
      .from('items')
      .delete()
      .eq('id', id)

    if (error) throw error

    res.status(204).send()
  } catch (error) {
    next(error)
  }
})

// AI image recognition
router.post('/recognize', upload.single('photo'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No photo provided' })
    }

    const result = await recognizeItemFromImage(
      req.file.buffer,
      req.file.mimetype
    )

    res.json(result)
  } catch (error) {
    next(error)
  }
})

export default router
