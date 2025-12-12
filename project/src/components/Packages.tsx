import { motion } from 'framer-motion';
import { Check, Phone } from 'lucide-react';

const packages = [
  {
    name: 'Bronze',
    price: '£75',
    features: [
      'Exterior hand wash',
      'Wheel cleaning',
      'Tyre shine',
      'Interior vacuum',
      'Dashboard wipe down',
    ],
    popular: false,
  },
  {
    name: 'Silver',
    price: '£150',
    features: [
      'Everything in Bronze',
      'Full interior deep clean',
      'Leather conditioning',
      'Engine bay clean',
      'Wax protection',
      'Glass polish',
    ],
    popular: true,
  },
  {
    name: 'Gold',
    price: '£350',
    features: [
      'Everything in Silver',
      'Paint correction',
      'Ceramic coating application',
      'Headlight restoration',
      'Premium fabric protection',
      '6-month protection guarantee',
    ],
    popular: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Our <span className="text-red-600">Packages</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Choose the perfect treatment for your vehicle
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold tracking-wide shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}
              <div
                className={`bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border-2 h-full transition-all duration-300 hover:scale-105 ${
                  pkg.popular
                    ? 'border-red-600 shadow-2xl shadow-red-600/20'
                    : 'border-gray-800 hover:border-red-600'
                }`}
              >
                <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">
                  {pkg.name}
                </h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-red-600">{pkg.price}</span>
                  <span className="text-gray-400 ml-2">starting from</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="tel:07375799265"
                  className="block w-full bg-red-600 hover:bg-red-700 text-white text-center px-6 py-4 rounded-lg font-bold tracking-wide transition-all hover:shadow-lg hover:shadow-red-600/50"
                >
                  <Phone className="w-4 h-4 inline mr-2" />
                  Book This Package
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400">
            Custom packages available. Call us to discuss your specific needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
