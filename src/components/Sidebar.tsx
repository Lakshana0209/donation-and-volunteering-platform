import { FiHome, FiHeart, FiUsers, FiCalendar, FiBarChart2, FiSettings, FiGlobe, FiChevronLeft } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const navItems = [
  { icon: FiHome, label: 'Dashboard', to: '/dashboard' },
  { icon: FiHeart, label: 'Campaigns', to: '/campaigns' },
  { icon: FiUsers, label: 'Volunteers', to: '/volunteers' },
  { icon: FiCalendar, label: 'Events', to: '/events' },
  { icon: FiGlobe, label: 'NGOs', to: '/ngos' },
  { icon: FiBarChart2, label: 'Analytics', to: '/analytics' },
  { icon: FiSettings, label: 'Settings', to: '/settings' },
];

interface Props { collapsed: boolean; onToggle: () => void; }

export default function Sidebar({ collapsed, onToggle }: Props) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="fixed left-0 top-16 bottom-0 bg-[#0f172a] border-r border-white/5 z-40 flex flex-col overflow-hidden"
    >
      <div className="flex-1 py-4 overflow-y-auto scrollbar-hide">
        {navItems.map(({ icon: Icon, label, to }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
                isActive ? 'bg-emerald-500/20 text-emerald-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <motion.div whileHover={{ x: 4 }} className="flex items-center gap-3 w-full">
                  <Icon size={18} className="shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="text-sm font-medium whitespace-nowrap overflow-hidden flex-1"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {isActive && !collapsed && (
                    <span className="ml-auto w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0"></span>
                  )}
                </motion.div>
              </>
            )}
          </NavLink>
        ))}
      </div>

      <button
        onClick={onToggle}
        className="flex items-center justify-center p-3 border-t border-white/5 text-gray-400 hover:text-white transition-colors"
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <FiChevronLeft size={18} />
        </motion.div>
      </button>
    </motion.aside>
  );
}
