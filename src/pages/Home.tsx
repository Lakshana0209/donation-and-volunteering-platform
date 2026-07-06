import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiHeart, FiUsers, FiGlobe } from 'react-icons/fi';

const stats = [
  { value: '$2.8M+', label: 'Total Raised' },
  { value: '480+', label: 'Campaigns' },
  { value: '32K+', label: 'Volunteers' },
  { value: '120+', label: 'NGO Partners' },
];

const features = [
  { icon: FiHeart, title: 'Transparent Donations', desc: 'Every rupee tracked with full accountability and real-time updates.' },
  { icon: FiUsers, title: 'Volunteer Network', desc: 'Connect with 32,000+ volunteers across 50+ cities worldwide.' },
  { icon: FiGlobe, title: 'Global NGO Partners', desc: 'Verified NGOs across environment, education, health, and more.' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Public Navbar */}
      <header className="bg-[#0f172a] text-white h-16 flex items-center px-6 gap-4 shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-sm">D</div>
          <span className="font-bold text-lg tracking-tight">DonateHub</span>
        </div>
        <nav className="hidden md:flex items-center gap-1 ml-6">
          {[{ label: 'Campaigns', to: '/campaigns' }, { label: 'Events', to: '/events' }].map(({ label, to }) => (
            <Link key={to} to={to} className="px-3 py-1.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all">{label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link to="/login" className="text-sm text-gray-300 hover:text-white transition-colors px-3 py-1.5">Login</Link>
          <Link to="/register">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
              Get Started
            </motion.button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#064e3b] text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            🌍 Trusted by 120+ NGOs Worldwide
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-5">
            Give Hope. <span className="text-emerald-400">Volunteer.</span><br />Change Lives.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            The modern platform connecting donors, volunteers, and NGOs to create measurable social impact.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-7 py-3 rounded-xl transition-colors">
                Start Donating <FiArrowRight size={18} />
              </motion.button>
            </Link>
            <Link to="/campaigns">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3 rounded-xl transition-colors">
                Browse Campaigns
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100 py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="text-center">
              <p className="text-3xl font-bold text-emerald-600">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why Choose DonateHub?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.08)' }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mx-auto mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f172a] text-white py-16 px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
        <p className="text-gray-400 mb-6">Join thousands of changemakers on DonateHub today.</p>
        <Link to="/register">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
            Create Free Account
          </motion.button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f172a] border-t border-white/5 text-gray-400 text-sm py-6 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 bg-emerald-500 rounded-md flex items-center justify-center text-white font-bold text-xs">D</div>
          <span className="text-white font-semibold">DonateHub</span>
        </div>
        <p>© 2025 DonateHub. All rights reserved. Built for social impact.</p>
      </footer>
    </div>
  );
}
