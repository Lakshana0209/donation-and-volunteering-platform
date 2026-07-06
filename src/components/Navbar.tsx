import { FiBell, FiSearch, FiMenu, FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useMongoAuth } from '../context/MongoAuthContext';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/campaigns', label: 'Campaigns' },
  { to: '/events', label: 'Events' },
];

interface Props { onMenuClick: () => void; }

export default function Navbar({ onMenuClick }: Props) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useMongoAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const displayName = user?.fullName ?? user?.email?.split('@')[0] ?? 'User';
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a] text-white h-16 flex items-center px-4 gap-4 shadow-lg">
      <button onClick={onMenuClick} className="p-2 rounded-lg hover:bg-white/10 transition-colors lg:hidden">
        <FiMenu size={20} />
      </button>

      <NavLink to="/dashboard" className="flex items-center gap-2 min-w-[180px]">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-sm">D</div>
        <span className="font-bold text-lg tracking-tight">DonateHub</span>
      </NavLink>

      <nav className="hidden lg:flex items-center gap-1 ml-4">
        {navLinks.map(({ to, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm transition-all ${
                isActive ? 'text-white bg-white/15 font-medium' : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`
            }>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1 max-w-sm mx-auto hidden md:block">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" placeholder="Search campaigns, NGOs..."
            className="w-full bg-white/10 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 transition-colors" />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <motion.button whileHover={{ scale: 1.05 }} className="relative p-2 rounded-lg hover:bg-white/10 transition-colors">
          <FiBell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full"></span>
        </motion.button>

        <div className="relative">
          <button onClick={() => setDropdownOpen(p => !p)} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
              {initials}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium leading-none">{displayName}</p>
              <p className="text-xs text-gray-400 capitalize">{user?.role?.replace('_', ' ') ?? 'Member'}</p>
            </div>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50"
              >
                {[
                  { icon: FiUser, label: 'Profile', to: '/profile' },
                  { icon: FiSettings, label: 'Settings', to: '/settings' },
                ].map(({ icon: Icon, label, to }) => (
                  <NavLink key={to} to={to} onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <Icon size={15} className="text-gray-400" /> {label}
                  </NavLink>
                ))}
                <hr className="my-1 border-gray-100" />
                <NavLink to="/login" onClick={() => { setDropdownOpen(false); handleLogout(); }}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                  <FiLogOut size={15} /> Logout
                </NavLink>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
