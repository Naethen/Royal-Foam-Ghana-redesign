'use client'

import { Button } from './ui/Button'
import { ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-secondary-50 to-primary-50 overflow-hidden">
      <div className="container-custom py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary-600">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium">Trusted by 10,000+ customers</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-secondary-900 leading-tight">
                Transform Your Space with 
                <span className="text-primary-500"> Premium Furniture</span>
              </h1>
              
              <p className="text-lg text-secondary-600 leading-relaxed">
                Discover our exquisite collection of handcrafted furniture, luxury mattresses, 
                and home decor. Quality craftsmanship meets modern design to create the perfect 
                living spaces for your home and office.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group">
                Shop Now
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Catalog
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-secondary-200">
              <div>
                <div className="text-2xl font-bold text-secondary-900">25+</div>
                <div className="text-sm text-secondary-600">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary-900">500+</div>
                <div className="text-sm text-secondary-600">Products</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary-900">10k+</div>
                <div className="text-sm text-secondary-600">Happy Customers</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
                alt="Premium furniture showcase"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 z-20">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-primary-600 font-bold">🛋️</span>
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">Premium Quality</div>
                  <div className="text-sm text-secondary-600">Handcrafted Excellence</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 z-20">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">Free Delivery</div>
                  <div className="text-sm text-secondary-600">Orders over GHS 1000</div>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-100/20 to-secondary-100/20 rounded-2xl -rotate-3 scale-105"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
