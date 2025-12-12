import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need to provide water or electricity for mobile service?',
    answer: 'No! We bring everything we need including our own water supply and power. You just need to provide space for us to work.',
  },
  {
    question: 'How long does a typical detailing service take?',
    answer: 'Bronze packages take 2-3 hours, Silver packages 4-6 hours, and Gold packages can take a full day depending on the vehicle\'s condition. We never rush perfection.',
  },
  {
    question: 'What areas do you cover?',
    answer: 'We serve Southport and all surrounding areas including Formby, Ormskirk, and Preston. Contact us if you\'re unsure - we\'ll do our best to accommodate.',
  },
  {
    question: 'Can I watch while you work?',
    answer: 'Absolutely! Whether at our unit or mobile, you\'re welcome to watch the transformation. We love sharing our passion for detailing.',
  },
  {
    question: 'What if it rains on the day of my appointment?',
    answer: 'For mobile services in poor weather, we can reschedule or you can visit our covered unit. Your vehicle\'s protection is our priority.',
  },
  {
    question: 'Do you work on all vehicle types?',
    answer: 'Yes! From compact cars to luxury SUVs, classic cars to modern supercars - we have the expertise and equipment for all vehicles.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Frequently Asked <span className="text-red-600">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-900/50 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-red-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
