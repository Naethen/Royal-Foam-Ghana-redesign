import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary-400">Royal Foam Ghana</h3>
              <p className="text-secondary-300 leading-relaxed">
                Ghana's premier furniture destination, offering premium quality furniture, 
                mattresses, and home decor for over 25 years.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <ul className="space-y-2">
                {['About Us', 'Products', 'Categories', 'Blog', 'Contact', 'Showrooms'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Categories</h4>
              <ul className="space-y-2">
                {['Sofas', 'Chairs', 'Tables', 'Beds', 'Storage', 'Lighting'].map((category) => (
                  <li key={category}>
                    <a href="#" className="text-secondary-300 hover:text-primary-400 transition-colors">
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                  <span className="text-secondary-300">
                    123 Independence Avenue<br />
                    Accra, Ghana
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-primary-400 flex-shrink-0" />
                  <span className="text-secondary-300">+233 123 456 789</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-primary-400 flex-shrink-0" />
                  <span className="text-secondary-300">info@royalfoamgh.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="border-t border-secondary-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
              <p className="text-secondary-300">Subscribe to get special offers and updates</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2 bg-secondary-800 border border-secondary-700 rounded-l-lg text-white placeholder-secondary-400 focus:outline-none focus:border-primary-500"
              />
              <button className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-r-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-secondary-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-secondary-400 text-sm">
              © {currentYear} Royal Foam Ghana. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                Return Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
