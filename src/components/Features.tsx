import { Truck, Shield, Clock, Award, Headphones, CreditCard } from 'lucide-react'

const features = [
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'Free delivery on orders over GHS 1000 across Ghana'
  },
  {
    icon: Shield,
    title: '2-Year Warranty',
    description: 'Comprehensive warranty on all furniture items'
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer service and support'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Handcrafted furniture with premium materials'
  },
  {
    icon: Headphones,
    title: 'Expert Consultation',
    description: 'Free interior design consultation service'
  },
  {
    icon: CreditCard,
    title: 'Flexible Payment',
    description: 'Multiple payment options and installment plans'
  }
]

export default function Features() {
  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 rounded-xl hover:bg-secondary-50 transition-colors duration-200"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Icon size={24} className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
