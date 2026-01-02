import { Link } from 'react-router-dom'
import { MapPin, Tag, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import type { Item } from '../types'

interface ItemCardProps {
  item: Item
}

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <Link
      to={`/items/${item.id}`}
      className="card hover:shadow-lg transition-shadow cursor-pointer"
    >
      {item.photo_url && (
        <div className="mb-3 -mx-4 -mt-4">
          <img
            src={item.photo_url}
            alt={item.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
        </div>
      )}

      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {item.name}
      </h3>

      {item.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {item.description}
        </p>
      )}

      <div className="space-y-1">
        {item.location && (
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{item.location}</span>
          </div>
        )}

        {item.category && (
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Tag className="w-4 h-4 mr-2" />
            <span>{item.category}</span>
          </div>
        )}

        <div className="flex items-center text-xs text-gray-400 dark:text-gray-500">
          <Calendar className="w-3 h-3 mr-2" />
          <span>Added {format(new Date(item.created_at), 'MMM d, yyyy')}</span>
        </div>
      </div>
    </Link>
  )
}
