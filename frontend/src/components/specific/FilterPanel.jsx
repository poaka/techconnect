import { useState } from 'react'
import { Star, X, ChevronDown } from 'lucide-react'

export default function FilterPanel({ filters, onFilterChange, onClearFilters }) {
  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'plumbing', name: 'Plumbing' },
    { id: 'electrical', name: 'Electrical' },
    { id: 'carpentry', name: 'Carpentry' },
    { id: 'ac', name: 'AC Repair' },
    { id: 'painting', name: 'Painting' },
    { id: 'cleaning', name: 'Cleaning' },
    { id: 'it', name: 'IT Support' }
  ]

  const handleCategoryChange = (categoryId) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(c => c !== categoryId)
      : [...filters.categories, categoryId]
    
    // If "all" is selected, clear others
    if (categoryId === 'all') {
      onFilterChange({ ...filters, categories: ['all'] })
    } else {
      onFilterChange({ ...filters, categories: newCategories.filter(c => c !== 'all') })
    }
  }

  const handleRatingChange = (rating) => {
    onFilterChange({ ...filters, minRating: rating === filters.minRating ? 0 : rating })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1"
        >
          <X size={16} />
          <span>Clear all</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(category.id)}
                onChange={() => handleCategoryChange(category.id)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-gray-700">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Price Range (XAF)</h4>
        <div className="flex space-x-3">
          <div className="flex-1">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) => onFilterChange({ ...filters, minPrice: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="flex-1">
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) => onFilterChange({ ...filters, maxPrice: e.target.value })}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Minimum Rating Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Minimum Rating</h4>
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingChange(rating)}
              className={`p-1 rounded ${
                rating <= filters.minRating
                  ? 'text-yellow-400'
                  : 'text-gray-300 hover:text-yellow-400'
              } transition-colors`}
            >
              <Star size={24} className={rating <= filters.minRating ? 'fill-current' : ''} />
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          {filters.minRating > 0 ? `${filters.minRating}+ stars` : 'Any rating'}
        </p>
      </div>

      {/* Availability Filter */}
      <div className="mb-6">
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => onFilterChange({ ...filters, availableOnly: e.target.checked })}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <span className="text-gray-700">Available Now</span>
        </label>
      </div>

      {/* Apply Filters Button (Mobile) */}
      <button className="w-full btn-primary md:hidden">
        Apply Filters
      </button>
    </div>
  )
}
