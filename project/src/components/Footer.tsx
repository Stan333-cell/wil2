import { Phone, Mail, MapPin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black border-t border-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">
              WILSON'S <span className="text-red-600">DETAILING</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Southport's premier automotive detailing specialists. Precision, passion, and perfection in every detail.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 tracking-wide">
              Contact Us
            </h4>
            <div className="space-y-3">
              <a
                href="tel:07375799265"
                className="flex items-center text-gray-400 hover:text-red-600 transition-colors"
              >
                <Phone className="w-5 h-5 mr-3" />
                07375 799265
              </a>
              <div className="flex items-center text-gray-400">
                <MapPin className="w-5 h-5 mr-3" />
                Southport & Surrounding Areas
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 tracking-wide">
              Follow Us
            </h4>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              <Instagram className="w-5 h-5 mr-2" />
              @wilsonsdetailing
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 Wilson's Detailing & Valeting Specialists. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <span>Fully Insured</span>
            <span className="text-gray-700">•</span>
            <span>Certified Detailers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
