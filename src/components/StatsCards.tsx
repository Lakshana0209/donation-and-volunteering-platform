import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { FiHeart, FiUsers, FiDollarSign, FiActivity } from 'react-icons/fi';

const stats = [
  { label: 'Total Donations', value: '$284,500', change: '+12.5%', positive: true, icon: FiDollarSign, color: 'emerald' },
  { label: 'Active Campaigns', value: '48', change: '+3', positive: true, icon: FiHeart, color: 'blue' },
  { label: 'Volunteers', value: '3,240', change: '+8.2%', positive: true, icon: FiUsers, color: 'purple' },
  { label: 'Volunteer Hours', value: '18,920', change: '-2.1%', positive: false, icon: FiActivity, color: 'orange' },
];

const colorMap: Record<string, string> = {
  emerald: 'bg-emerald-100 text-emerald-600',
  blue: 'bg-blue-100 text-blue-600',
  purple: 'bg-purple-100 text-purple-600',
  orange: 'bg-orange-100 text-orange-600',
};

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[stat.color]}`}>
              <stat.icon size={20} />
            </div>
            <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full
              ${stat.positive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
              {stat.positive ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
              {stat.change}
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
