import { categories } from '@/lib/data'
import { ArrowRight } from 'lucide-react'

export default function Categories() {
  return (
    <section className="py-16 bg-secondary-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Explore our extensive range of furniture categories to find exactly what you need 
            for your home or office.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer bg-white rounded-xl shadow-sm border border-secondary-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-secondary-500 mt-1">
                  {category.productCount} items
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
