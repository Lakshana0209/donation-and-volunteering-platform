import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function HeroBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-gradient-to-r from-[#0f172a] via-[#1e3a5f] to-[#064e3b] rounded-2xl overflow-hidden p-6 md:p-8 text-white"
    >
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #10b981 0%, transparent 60%)' }} />

      <div className="relative z-10 max-w-xl">
        <span className="inline-block bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          🌍 Making Impact Together
        </span>
        <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-2">
          Empower Change Through <span className="text-emerald-400">Giving & Volunteering</span>
        </h1>
        <p className="text-gray-300 text-sm mb-5 leading-relaxed">
          Join 3,240+ volunteers and donors creating real impact across 48 active campaigns worldwide.
        </p>
        <div className="flex flex-wrap gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
          >
            Start Donating <FiArrowRight size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
          >
            Volunteer Now
          </motion.button>
        </div>
      </div>

      <div className="absolute right-6 bottom-4 hidden lg:flex gap-4">
        {[
          { value: '$284K', label: 'Raised' },
          { value: '48', label: 'Campaigns' },
          { value: '3.2K', label: 'Volunteers' },
        ].map(({ value, label }) => (
          <div key={label} className="text-center bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
            <p className="text-xl font-bold text-emerald-300">{value}</p>
            <p className="text-xs text-gray-300">{label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
