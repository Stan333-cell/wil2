import { motion } from 'framer-motion';
import CompareSlider from './CompareSlider';

export default function BeforeAfter() {
  const beforeImage = 'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=1920';
  const afterImage = 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920';

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            See the <span className="text-red-600">Difference</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Slide to reveal the transformation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
        >
          <CompareSlider
            leftImage={beforeImage}
            rightImage={afterImage}
            sliderLineWidth={4}
            sliderLineColor="#DC2626"
            handleSize={50}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 mt-8"
        >
          <div className="bg-gray-900 px-6 py-3 rounded-lg border border-gray-800">
            <p className="text-gray-500 text-sm mb-1">Before</p>
            <p className="text-white font-bold">Neglected</p>
          </div>
          <div className="bg-gray-900 px-6 py-3 rounded-lg border border-red-600">
            <p className="text-gray-500 text-sm mb-1">After</p>
            <p className="text-white font-bold">Perfection</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
