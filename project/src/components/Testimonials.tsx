import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'James Thompson',
    vehicle: 'BMW M3',
    text: 'Absolutely exceptional service. My M3 has never looked better. The attention to detail is incredible and the team really knows their craft.',
    rating: 5,
  },
  {
    name: 'Sarah Mitchell',
    vehicle: 'Range Rover Sport',
    text: 'Wilson\'s transformed my Range Rover. The ceramic coating is phenomenal - water beads off like magic. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Michael Roberts',
    vehicle: 'Porsche 911',
    text: 'Professional, reliable, and the results speak for themselves. The paint correction removed years of swirls. Looks brand new!',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            What Our <span className="text-red-600">Clients Say</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Don't just take our word for it
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-red-600/20" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <p className="text-white font-bold">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.vehicle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
