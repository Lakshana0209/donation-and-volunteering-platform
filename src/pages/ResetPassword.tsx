import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLock, FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { authAPI, tokenStore } from '../services/api';

const passwordRules = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number', test: (p: string) => /[0-9]/.test(p) },
];

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const navigate = useNavigate();

  const [form, setForm] = useState({ password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) navigate('/forgot-password', { replace: true });
  }, [token]);

  const allRulesPassed = passwordRules.every(r => r.test(form.password));
  const passwordsMatch = form.password === form.confirm && form.confirm.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allRulesPassed) return setError('Password does not meet requirements.');
    if (!passwordsMatch) return setError('Passwords do not match.');
    setError(null);
    setLoading(true);
    try {
      const { token: t } = await authAPI.resetPassword({ token, newPassword: form.password });
      tokenStore.set(t);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Reset failed. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#064e3b] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">

        <div className="bg-[#0f172a] px-8 py-6 text-white text-center">
          <Link to="/" className="flex items-center justify-center gap-2 mb-1">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-sm">D</div>
            <span className="font-bold text-lg">DonateHub</span>
          </Link>
          <p className="text-gray-400 text-sm">Set your new password</p>
        </div>

        <div className="px-8 py-8">
          {success ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle size={32} className="text-emerald-500" />
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2">Password Reset!</h2>
              <p className="text-sm text-gray-500">Redirecting to your dashboard...</p>
            </motion.div>
          ) : (
            <>
              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-5">
                  <FiAlertCircle size={16} className="shrink-0" /> {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input type={showPass ? 'text' : 'password'} required placeholder="Min. 8 characters"
                      value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all" />
                    <button type="button" onClick={() => setShowPass(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>

                  {/* Password strength rules */}
                  {form.password.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {passwordRules.map(rule => (
                        <div key={rule.label} className={`flex items-center gap-1.5 text-xs ${rule.test(form.password) ? 'text-emerald-600' : 'text-gray-400'}`}>
                          <FiCheckCircle size={11} className={rule.test(form.password) ? 'text-emerald-500' : 'text-gray-300'} />
                          {rule.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input type={showPass ? 'text' : 'password'} required placeholder="Repeat password"
                      value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))}
                      className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-all ${
                        form.confirm.length > 0
                          ? passwordsMatch ? 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/10' : 'border-red-300 focus:border-red-400 focus:ring-red-400/10'
                          : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                      }`} />
                  </div>
                </div>

                <motion.button type="submit" disabled={loading || !allRulesPassed || !passwordsMatch}
                  whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                  {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  {loading ? 'Resetting...' : 'Reset Password'}
                </motion.button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
