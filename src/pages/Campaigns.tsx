import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter } from 'react-icons/fi';
import CampaignCard from '../components/CampaignCard';
import { campaigns } from '../services/mockData';
import type { Campaign } from '../services/types';

const allCampaigns: Campaign[] = [
  ...campaigns,
  { id: 4, title: 'Disaster Relief Fund 2025', category: 'Emergency', image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=220&fit=crop', raised: 89000, goal: 120000, donors: 540 },
  { id: 5, title: 'Women Empowerment Program', category: 'Social', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=220&fit=crop', raised: 34000, goal: 45000, donors: 210 },
  { id: 6, title: 'Animal Shelter Support', category: 'Animals', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=220&fit=crop', raised: 12000, goal: 20000, donors: 98 },
];

const categories = ['All', 'Environment', 'Education', 'Food & Nutrition', 'Emergency', 'Social', 'Animals'];

export default function Campaigns() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = allCampaigns.filter(c => {
    const matchCat = activeCategory === 'All' || c.category === activeCategory;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
          <p className="text-sm text-gray-500">{filtered.length} active campaigns</p>
        </div>
        <div className="relative max-w-xs w-full">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search campaigns..."
            className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all bg-white" />
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <FiFilter size={14} className="text-gray-400" />
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${activeCategory === cat ? 'bg-emerald-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-emerald-400 hover:text-emerald-600'}`}>
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <CampaignCard campaign={c} />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg font-medium">No campaigns found</p>
          <p className="text-sm">Try adjusting your search or filter</p>
        </div>
      )}
    </div>
  );
}
