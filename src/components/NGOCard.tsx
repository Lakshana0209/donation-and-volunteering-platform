import { motion } from 'framer-motion';
import { FiStar, FiUsers } from 'react-icons/fi';
import type { NGO } from '../services/types';

export default function NGOCard({ ngo }: { ngo: NGO }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.1)' }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4"
    >
      <img src={ngo.logo} alt={ngo.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm truncate">{ngo.name}</h3>
        <p className="text-xs text-gray-500 mb-1">{ngo.focus}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><FiUsers size={11} /> {ngo.volunteers.toLocaleString()}</span>
          <span className="flex items-center gap-1 text-amber-500"><FiStar size={11} /> {ngo.rating}</span>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="shrink-0 text-xs font-semibold bg-gray-50 hover:bg-emerald-500 hover:text-white text-gray-700 px-3 py-1.5 rounded-lg transition-all border border-gray-200 hover:border-emerald-500"
      >
        Profile
      </motion.button>
    </motion.div>
  );
}
