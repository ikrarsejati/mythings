import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Sparkles, Loader2 } from 'lucide-react'
import { useCreateItem, useRecognizeImage } from '../hooks/useItems'
import CameraCapture from '../components/CameraCapture'
import type { CreateItemInput } from '../types'

export default function AddItemPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<CreateItemInput>({
    name: '',
    description: '',
    category: '',
    location: '',
  })
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [showCamera, setShowCamera] = useState(false)

  const createItem = useCreateItem()
  const recognizeImage = useRecognizeImage()

  const handlePhotoSelect = (file: File) => {
    setPhoto(file)
    setPhotoPreview(URL.createObjectURL(file))
    setShowCamera(false)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handlePhotoSelect(file)
    }
  }

  const handleAIRecognition = async () => {
    if (!photo) return

    try {
      const result = await recognizeImage.mutateAsync(photo)
      setFormData((prev) => ({
        ...prev,
        name: result.suggestedName || prev.name,
        category: result.suggestedCategory || prev.category,
      }))
    } catch (error) {
      console.error('AI recognition failed:', error)
      alert('AI recognition failed. Please enter details manually.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      alert('Please enter an item name')
      return
    }

    try {
      await createItem.mutateAsync({
        ...formData,
        photo: photo || undefined,
      })
      navigate('/')
    } catch (error) {
      console.error('Error creating item:', error)
      alert('Failed to create item. Please try again.')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Add New Item
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Section */}
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Photo
          </h2>

          {photoPreview ? (
            <div className="space-y-4">
              <img
                src={photoPreview}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg"
              />

              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={handleAIRecognition}
                  disabled={recognizeImage.isPending}
                  className="flex-1 btn btn-primary flex items-center justify-center space-x-2"
                >
                  {recognizeImage.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>AI Recognize</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPhoto(null)
                    setPhotoPreview(null)
                  }}
                  className="btn btn-secondary"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : showCamera ? (
            <CameraCapture
              onCapture={handlePhotoSelect}
              onCancel={() => setShowCamera(false)}
            />
          ) : (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowCamera(true)}
                className="w-full btn btn-primary"
              >
                Take Photo
              </button>

              <label className="w-full btn btn-secondary flex items-center justify-center space-x-2 cursor-pointer">
                <Upload className="w-5 h-5" />
                <span>Upload Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>

        {/* Item Details */}
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Item Details
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="input"
              placeholder="e.g., Car Keys, Laptop Charger"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
              className="input"
              rows={3}
              placeholder="Additional details about the item"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                className="input"
                placeholder="e.g., Electronics, Tools"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, location: e.target.value }))
                }
                className="input"
                placeholder="e.g., Living Room, Drawer"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={createItem.isPending}
            className="flex-1 btn btn-primary"
          >
            {createItem.isPending ? 'Saving...' : 'Add Item'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
