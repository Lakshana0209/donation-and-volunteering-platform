import { motion } from 'framer-motion';
import { FiClock, FiAward, FiTrendingUp } from 'react-icons/fi';

export default function VolunteerHoursCard() {
  const weeks = [40, 65, 50, 80, 70, 90, 75];
  const max = Math.max(...weeks);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-bold text-gray-900">Volunteer Hours</h2>
          <p className="text-xs text-gray-500">This month's activity</p>
        </div>
        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
          <FiClock size={18} />
        </div>
      </div>

      <div className="flex items-end gap-2 h-24 mb-4">
        {weeks.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${(h / max) * 100}%` }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
            className={`flex-1 rounded-t-md ${i === weeks.length - 1 ? 'bg-emerald-500' : 'bg-emerald-100'}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: FiClock, label: 'Total Hours', value: '18,920' },
          { icon: FiAward, label: 'Top Volunteer', value: 'Sarah K.' },
          { icon: FiTrendingUp, label: 'Growth', value: '+8.2%' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-gray-50 rounded-xl p-3 text-center">
            <Icon size={14} className="mx-auto text-emerald-500 mb-1" />
            <p className="font-bold text-gray-900 text-sm">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
