import { Product } from '@/types'
import { Button } from './ui/Button'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { formatPrice, calculateDiscount } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-xl shadow-sm border border-secondary-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-sm font-medium px-2 py-1 rounded-md">
            -{product.discount}%
          </div>
        )}

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute top-3 right-3 bg-secondary-800 text-white text-sm font-medium px-2 py-1 rounded-md">
            Sold Out
          </div>
        )}

        {/* Quick Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <button className="p-2 bg-white rounded-full hover:bg-secondary-50 transition-colors">
            <Eye size={18} className="text-secondary-700" />
          </button>
          <button className="p-2 bg-white rounded-full hover:bg-secondary-50 transition-colors">
            <Heart size={18} className="text-secondary-700" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <div>
          <p className="text-sm text-secondary-500 font-medium">{product.category}</p>
          <h3 className="font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-secondary-600 mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-secondary-900">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-secondary-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button 
          className="w-full group"
          disabled={!product.inStock}
          variant={product.inStock ? 'primary' : 'secondary'}
        >
          {product.inStock ? (
            <>
              <ShoppingCart size={16} className="mr-2" />
              Add to Cart
            </>
          ) : (
            'Out of Stock'
          )}
        </Button>
      </div>
    </div>
  )
}
