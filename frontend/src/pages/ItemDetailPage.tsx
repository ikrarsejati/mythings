import { useParams, useNavigate } from 'react-router-dom'
import { MapPin, Tag, Calendar, Trash2, ArrowLeft, Loader2 } from 'lucide-react'
import { format } from 'date-fns'
import { useItem, useDeleteItem } from '../hooks/useItems'

export default function ItemDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: item, isLoading, error } = useItem(id!)
  const deleteItem = useDeleteItem()

  const handleDelete = async () => {
    if (!item || !window.confirm('Are you sure you want to delete this item?')) {
      return
    }

    try {
      await deleteItem.mutateAsync(item.id)
      navigate('/')
    } catch (error) {
      console.error('Error deleting item:', error)
      alert('Failed to delete item. Please try again.')
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-600 dark:text-red-400">
            Item not found or error loading item.
          </p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="mt-4 btn btn-secondary flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="btn btn-secondary flex items-center space-x-2"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Item Card */}
      <div className="card">
        {item.photo_url && (
          <div className="mb-6 -mx-4 -mt-4">
            <img
              src={item.photo_url}
              alt={item.name}
              className="w-full h-96 object-cover rounded-t-lg"
            />
          </div>
        )}

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {item.name}
        </h1>

        {item.description && (
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {item.description}
          </p>
        )}

        <div className="space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4">
          {item.location && (
            <div className="flex items-center text-gray-700 dark:text-gray-300">
              <MapPin className="w-5 h-5 mr-3 text-primary-600" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                <p className="font-medium">{item.location}</p>
              </div>
            </div>
          )}

          {item.category && (
            <div className="flex items-center text-gray-700 dark:text-gray-300">
              <Tag className="w-5 h-5 mr-3 text-primary-600" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                <p className="font-medium">{item.category}</p>
              </div>
            </div>
          )}

          <div className="flex items-center text-gray-700 dark:text-gray-300">
            <Calendar className="w-5 h-5 mr-3 text-primary-600" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Added</p>
              <p className="font-medium">
                {format(new Date(item.created_at), 'MMMM d, yyyy')}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleDelete}
            disabled={deleteItem.isPending}
            className="btn bg-red-600 text-white hover:bg-red-700 flex items-center space-x-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>{deleteItem.isPending ? 'Deleting...' : 'Delete Item'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
