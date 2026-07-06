import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiMail, FiPhone, FiMapPin, FiHeart, FiClock, FiAward, FiSave } from 'react-icons/fi';
import { useMongoAuth } from '../context/MongoAuthContext';

const activityLog = [
  { action: 'Donated $250 to Clean Water Project', date: 'Jan 15, 2025', type: 'donation' },
  { action: 'Joined Community Tree Plantation Drive', date: 'Jan 10, 2025', type: 'event' },
  { action: 'Donated $500 to Education Fund', date: 'Dec 28, 2024', type: 'donation' },
  { action: 'Completed 8 volunteer hours', date: 'Dec 20, 2024', type: 'volunteer' },
];

const typeColor: Record<string, string> = {
  donation: 'bg-emerald-100 text-emerald-700',
  event: 'bg-blue-100 text-blue-700',
  volunteer: 'bg-purple-100 text-purple-700',
};

export default function Profile() {
  const { user, updateUser } = useMongoAuth();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.fullName ?? '');
      setBio(user.bio ?? '');
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUser({ fullName: name, bio });
      setEditing(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const displayName = user?.fullName ?? user?.email ?? 'User';
  const displayEmail = user?.email ?? '';
  const memberYear = '2025';

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-[#0f172a] to-[#064e3b]" />
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-12 mb-4">
            <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-md bg-emerald-500 flex items-center justify-center text-white text-2xl font-bold">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => editing ? handleSave() : setEditing(true)}
              disabled={saving}
              className="flex items-center gap-2 border border-gray-200 text-gray-700 hover:border-emerald-500 hover:text-emerald-600 text-sm font-medium px-4 py-2 rounded-xl transition-all disabled:opacity-60">
              {editing
                ? <><FiSave size={14} /> {saving ? 'Saving...' : 'Save'}</>
                : <><FiEdit2 size={14} /> Edit Profile</>
              }
            </motion.button>
          </div>

          {editing ? (
            <div className="space-y-3">
              <input value={name} onChange={e => setName(e.target.value)}
                placeholder="Full name"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:outline-none focus:border-emerald-500 transition-all" />
              <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3}
                placeholder="Tell us about yourself..."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition-all resize-none" />
              <button onClick={() => setEditing(false)} className="text-sm text-gray-500 hover:text-gray-700">
                Cancel
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-900">{displayName}</h2>
              <p className="text-sm text-emerald-600 font-medium mb-2 capitalize">
                {user?.role?.replace('_', ' ') ?? 'Donor'} · Member since {memberYear}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {user?.bio ?? 'No bio added yet.'}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5"><FiMail size={14} className="text-emerald-500" /> {displayEmail}</span>
                {user?.phone && <span className="flex items-center gap-1.5"><FiPhone size={14} className="text-emerald-500" /> {user.phone}</span>}
                {user?.location && <span className="flex items-center gap-1.5"><FiMapPin size={14} className="text-emerald-500" /> {user.location}</span>}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: FiHeart, label: 'Total Donated', value: `$${(user?.totalDonated ?? 0).toLocaleString()}`, color: 'emerald' },
          { icon: FiClock, label: 'Volunteer Hours', value: `${user?.volunteerHours ?? 0} hrs`, color: 'purple' },
          { icon: FiAward, label: 'Campaigns Joined', value: '8', color: 'blue' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 bg-${color}-100 text-${color}-600`}>
              <Icon size={18} />
            </div>
            <p className="font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h2 className="font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {activityLog.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
              className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColor[item.type]}`}>
                  {item.type}
                </span>
                <span className="text-sm text-gray-700">{item.action}</span>
              </div>
              <span className="text-xs text-gray-400 shrink-0 ml-4">{item.date}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
