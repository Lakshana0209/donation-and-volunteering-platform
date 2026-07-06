import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiUser, FiGlobe, FiMail, FiShield, FiCreditCard, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useMongoAuth } from '../context/MongoAuthContext';
import { authAPI } from '../services/api';

const sections = [
  { id: 'account',       icon: FiUser,       label: 'Account Settings' },
  { id: 'notifications', icon: FiBell,       label: 'Notifications' },
  { id: 'privacy',       icon: FiShield,     label: 'Privacy & Security' },
  { id: 'payment',       icon: FiCreditCard, label: 'Payment Methods' },
];

export default function Settings() {
  const { user, updateUser } = useMongoAuth();
  const [active, setActive] = useState('account');
  const [notifs, setNotifs] = useState({ email: true, push: false, sms: true });

  // Account form
  const [accountForm, setAccountForm] = useState({
    fullName: user?.fullName ?? '',
    phone: user?.phone ?? '',
  });
  const [accountStatus, setAccountStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [accountLoading, setAccountLoading] = useState(false);

  // Password form
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [pwStatus, setPwStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [pwLoading, setPwLoading] = useState(false);

  const handleAccountSave = async () => {
    setAccountLoading(true);
    setAccountStatus(null);
    try {
      await updateUser({ fullName: accountForm.fullName, phone: accountForm.phone });
      setAccountStatus({ type: 'success', msg: 'Account updated successfully.' });
    } catch (err: unknown) {
      setAccountStatus({ type: 'error', msg: err instanceof Error ? err.message : 'Update failed.' });
    } finally {
      setAccountLoading(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm)
      return setPwStatus({ type: 'error', msg: 'New passwords do not match.' });
    if (pwForm.next.length < 8)
      return setPwStatus({ type: 'error', msg: 'Password must be at least 8 characters.' });

    setPwLoading(true);
    setPwStatus(null);
    try {
      await authAPI.changePassword({ currentPassword: pwForm.current, newPassword: pwForm.next });
      setPwStatus({ type: 'success', msg: 'Password updated successfully.' });
      setPwForm({ current: '', next: '', confirm: '' });
    } catch (err: unknown) {
      setPwStatus({ type: 'error', msg: err instanceof Error ? err.message : 'Password change failed.' });
    } finally {
      setPwLoading(false);
    }
  };

  const StatusBanner = ({ status }: { status: { type: 'success' | 'error'; msg: string } }) => (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-2 text-sm px-4 py-3 rounded-xl mb-4 ${
        status.type === 'success'
          ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
          : 'bg-red-50 border border-red-200 text-red-600'
      }`}>
      {status.type === 'success' ? <FiCheckCircle size={15} /> : <FiAlertCircle size={15} />}
      {status.msg}
    </motion.div>
  );

  return (
    <div className="space-y-6 max-w-5xl">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-1">
          {sections.map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => setActive(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active === id ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'text-gray-600 hover:bg-gray-50 border border-transparent'}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

          {active === 'account' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <h2 className="font-bold text-gray-900 text-lg mb-1">Account Settings</h2>
              <p className="text-xs text-gray-500 mb-4">
                Role: <span className="font-semibold text-emerald-600 capitalize">{user?.role?.replace('_', ' ')}</span>
                {' · '}Email: <span className="font-semibold text-gray-700">{user?.email}</span>
              </p>

              {accountStatus && <StatusBanner status={accountStatus} />}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input value={accountForm.fullName}
                  onChange={e => setAccountForm(p => ({ ...p, fullName: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input type="email" value={user?.email ?? ''} disabled
                  className="w-full border border-gray-100 bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-400 cursor-not-allowed" />
                <p className="text-xs text-gray-400 mt-1">Email cannot be changed.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                <input type="tel" value={accountForm.phone}
                  onChange={e => setAccountForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="+1 (555) 000-0000"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
              </div>
              <motion.button onClick={handleAccountSave} disabled={accountLoading}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="bg-emerald-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-emerald-600 transition-colors disabled:opacity-60 flex items-center gap-2">
                {accountLoading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                {accountLoading ? 'Saving...' : 'Save Changes'}
              </motion.button>
            </motion.div>
          )}

          {active === 'notifications' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="font-bold text-gray-900 text-lg mb-4">Notification Preferences</h2>
              {[
                { key: 'email', icon: FiMail,  label: 'Email Notifications', desc: 'Receive updates via email' },
                { key: 'push',  icon: FiBell,  label: 'Push Notifications',  desc: 'Browser push notifications' },
                { key: 'sms',   icon: FiGlobe, label: 'SMS Alerts',          desc: 'Text message notifications' },
              ].map(({ key, icon: Icon, label, desc }) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{label}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={notifs[key as keyof typeof notifs]}
                      onChange={e => setNotifs(p => ({ ...p, [key]: e.target.checked }))}
                      className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
              ))}
            </motion.div>
          )}

          {active === 'privacy' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-bold text-gray-900 text-lg mb-4">Privacy & Security</h2>
              {pwStatus && <StatusBanner status={pwStatus} />}
              <form onSubmit={handlePasswordChange} className="space-y-4">
                {[
                  { label: 'Current Password', key: 'current' as const },
                  { label: 'New Password',     key: 'next' as const },
                  { label: 'Confirm New Password', key: 'confirm' as const },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                    <input type="password" placeholder="••••••••" value={pwForm[key]}
                      onChange={e => setPwForm(p => ({ ...p, [key]: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition-all" />
                  </div>
                ))}
                <motion.button type="submit" disabled={pwLoading}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="bg-emerald-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-emerald-600 transition-colors disabled:opacity-60 flex items-center gap-2">
                  {pwLoading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  {pwLoading ? 'Updating...' : 'Update Password'}
                </motion.button>
              </form>
            </motion.div>
          )}

          {active === 'payment' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-bold text-gray-900 text-lg mb-4">Payment Methods</h2>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                <FiCreditCard size={32} className="mx-auto text-gray-300 mb-3" />
                <p className="text-sm text-gray-500 mb-3">No payment methods added yet</p>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="bg-emerald-500 text-white text-sm font-semibold px-5 py-2 rounded-xl hover:bg-emerald-600 transition-colors">
                  Add Payment Method
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
