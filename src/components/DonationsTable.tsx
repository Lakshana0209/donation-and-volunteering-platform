import { motion } from 'framer-motion';
import type { Donation } from '../services/types';

const statusStyle: Record<string, string> = {
  Completed: 'bg-emerald-50 text-emerald-700',
  Pending: 'bg-amber-50 text-amber-700',
  Failed: 'bg-red-50 text-red-600',
};

export default function DonationsTable({ donations }: { donations: Donation[] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-bold text-gray-900">Recent Donations</h2>
        <button className="text-sm text-emerald-600 font-medium hover:underline">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <th className="px-5 py-3 text-left font-semibold">Donor</th>
              <th className="px-5 py-3 text-left font-semibold">Campaign</th>
              <th className="px-5 py-3 text-left font-semibold">Amount</th>
              <th className="px-5 py-3 text-left font-semibold">Date</th>
              <th className="px-5 py-3 text-left font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((d, i) => (
              <motion.tr
                key={d.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="border-t border-gray-50 hover:bg-gray-50/60 transition-colors"
              >
                <td className="px-5 py-3.5 font-medium text-gray-900">{d.donor}</td>
                <td className="px-5 py-3.5 text-gray-600">{d.campaign}</td>
                <td className="px-5 py-3.5 font-semibold text-emerald-600">${d.amount.toLocaleString()}</td>
                <td className="px-5 py-3.5 text-gray-500">{d.date}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle[d.status]}`}>
                    {d.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
