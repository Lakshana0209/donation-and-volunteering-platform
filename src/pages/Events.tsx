import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';
import { events } from '../services/mockData';
import type { Event } from '../services/types';

const allEvents: Event[] = [
  ...events,
  { id: 4, title: 'Blood Donation Camp', date: 'Mar 05, 2025', location: 'City Hospital, Boston', type: 'Healthcare', spots: 200 },
  { id: 5, title: 'Beach Cleanup Drive', date: 'Mar 15, 2025', location: 'Marina Beach, Miami', type: 'Environment', spots: 80 },
];

const typeColors: Record<string, string> = {
  Environment: 'bg-green-100 text-green-700',
  Fundraiser: 'bg-purple-100 text-purple-700',
  Education: 'bg-blue-100 text-blue-700',
  Healthcare: 'bg-red-100 text-red-700',
};

export default function Events() {
  const [search, setSearch] = useState('');
  const filtered = allEvents.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Upcoming Events</h1>
          <p className="text-sm text-gray-500">{filtered.length} events scheduled</p>
        </div>
        <div className="relative max-w-xs w-full">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search events..."
            className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((event, i) => (
          <motion.div key={event.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.1)' }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[event.type] ?? 'bg-gray-100 text-gray-600'}`}>
                {event.type}
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-400 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-medium">
                <FiCalendar size={11} /> {event.date}
              </div>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{event.title}</h3>
            <p className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
              <FiMapPin size={13} className="text-emerald-500" /> {event.location}
            </p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm text-gray-400">
                <FiUsers size={13} /> <span className="font-medium text-gray-700">{event.spots}</span> spots available
              </span>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors">
                Join Event
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
