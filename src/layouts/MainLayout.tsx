import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useSidebar } from '../hooks/useSidebar';

export default function MainLayout() {
  const { collapsed, toggle } = useSidebar();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={toggle} />
      <Sidebar collapsed={collapsed} onToggle={toggle} />
      <motion.main
        animate={{ marginLeft: collapsed ? 64 : 220 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="pt-16 min-h-screen"
      >
        <div className="p-5 md:p-6 max-w-[1600px]">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}
