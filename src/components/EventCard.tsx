import { motion } from 'framer-motion';
import { FiMapPin, FiUsers } from 'react-icons/fi';
import type { Event } from '../services/types';

const typeColors: Record<string, string> = {
  Environment: 'bg-green-100 text-green-700',
  Fundraiser: 'bg-purple-100 text-purple-700',
  Education: 'bg-blue-100 text-blue-700',
};

export default function EventCard({ event }: { event: Event }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.1)' }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4"
    >
      <div className="bg-emerald-50 rounded-xl p-3 text-center min-w-[56px] flex flex-col items-center justify-center">
        <span className="text-emerald-600 font-bold text-lg leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
        <span className="text-emerald-500 text-xs font-medium">{event.date.split(' ')[0]}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">{event.title}</h3>
          <span className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[event.type] ?? 'bg-gray-100 text-gray-600'}`}>
            {event.type}
          </span>
        </div>
        <p className="flex items-center gap-1 text-xs text-gray-500 mb-2">
          <FiMapPin size={11} /> {event.location}
        </p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <FiUsers size={11} /> {event.spots} spots left
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xs font-semibold text-emerald-600 border border-emerald-500 px-3 py-1 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"
          >
            Join
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
