import { motion } from 'framer-motion';
import { FiHeart, FiCalendar, FiUsers, FiBarChart2, FiShield, FiPlusCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useMongoAuth } from '../context/MongoAuthContext';

// ── Role badge ────────────────────────────────────────────────────────────────
const roleMeta: Record<string, { label: string; color: string; icon: typeof FiHeart }> = {
  donor:     { label: 'Donor',     color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: FiHeart },
  volunteer: { label: 'Volunteer', color: 'bg-blue-100 text-blue-700 border-blue-200',          icon: FiCalendar },
  ngo_admin: { label: 'NGO Admin', color: 'bg-purple-100 text-purple-700 border-purple-200',    icon: FiShield },
};

// ── Quick actions per role ────────────────────────────────────────────────────
const roleActions: Record<string, { label: string; to: string; icon: typeof FiHeart; color: string }[]> = {
  donor: [
    { label: 'Browse Campaigns', to: '/campaigns', icon: FiHeart,    color: 'bg-emerald-500' },
    { label: 'View Events',      to: '/events',    icon: FiCalendar, color: 'bg-blue-500' },
  ],
  volunteer: [
    { label: 'Find Events',      to: '/events',    icon: FiCalendar, color: 'bg-blue-500' },
    { label: 'My Hours',         to: '/profile',   icon: FiBarChart2,color: 'bg-purple-500' },
  ],
  ngo_admin: [
    { label: 'Create Campaign',  to: '/campaigns', icon: FiPlusCircle, color: 'bg-emerald-500' },
    { label: 'Manage Volunteers',to: '/dashboard', icon: FiUsers,      color: 'bg-blue-500' },
    { label: 'Analytics',        to: '/dashboard', icon: FiBarChart2,  color: 'bg-purple-500' },
  ],
};

export default function RoleBadge() {
  const { user, hasRole } = useMongoAuth();
  if (!user) return null;

  const meta = roleMeta[user.role] ?? roleMeta.donor;
  const actions = roleActions[user.role] ?? roleActions.donor;
  const Icon = meta.icon;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Signed in as</p>
          <h3 className="font-bold text-gray-900">{user.fullName}</h3>
        </div>
        <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${meta.color}`}>
          <Icon size={12} /> {meta.label}
        </span>
      </div>

      {/* Role-specific welcome message */}
      <div className="bg-gray-50 rounded-xl p-3 mb-4 text-sm text-gray-600">
        {hasRole('donor') && '💚 Thank you for supporting our campaigns. Every donation makes a difference.'}
        {hasRole('volunteer') && '🙌 Your time and skills are invaluable. Check upcoming events to get involved.'}
        {hasRole('ngo_admin') && '🏢 Manage your campaigns, track donations, and coordinate volunteers from here.'}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-2">
        {actions.map(({ label, to, icon: ActionIcon, color }) => (
          <Link key={label} to={to}>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className={`flex items-center gap-1.5 ${color} text-white text-xs font-semibold px-3 py-2 rounded-lg transition-opacity hover:opacity-90`}>
              <ActionIcon size={13} /> {label}
            </motion.button>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
