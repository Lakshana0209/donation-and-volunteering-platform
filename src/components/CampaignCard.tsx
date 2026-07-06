import { motion } from 'framer-motion';
import { FiUsers } from 'react-icons/fi';
import type { Campaign } from '../services/types';

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
      />
    </div>
  );
}

export default function CampaignCard({ campaign }: { campaign: Campaign }) {
  const pct = Math.round((campaign.raised / campaign.goal) * 100);
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col"
    >
      <div className="relative overflow-hidden h-44">
        <img src={campaign.image} alt={campaign.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-semibold text-emerald-700 px-2.5 py-1 rounded-full">
          {campaign.category}
        </span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-3 line-clamp-2">{campaign.title}</h3>
        <div className="mb-2">
          <ProgressBar value={pct} />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mb-4">
          <span><span className="font-bold text-emerald-600">${campaign.raised.toLocaleString()}</span> raised</span>
          <span>{pct}% of ${campaign.goal.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <FiUsers size={12} /> {campaign.donors} donors
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Donate Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
