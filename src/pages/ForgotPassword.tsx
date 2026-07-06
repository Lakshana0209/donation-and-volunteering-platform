import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiAlertCircle, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';
import { authAPI } from '../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [devUrl, setDevUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authAPI.forgotPassword(email);
      setSent(true);
      if (res.devResetUrl) setDevUrl(res.devResetUrl);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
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
          <p className="text-gray-400 text-sm">Reset your password</p>
        </div>

        <div className="px-8 py-8">
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle size={32} className="text-emerald-500" />
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2">Check your email</h2>
              <p className="text-sm text-gray-500 mb-4">
                If <span className="font-medium text-gray-700">{email}</span> is registered, a reset link has been sent.
              </p>
              {devUrl && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-left">
                  <p className="text-xs font-semibold text-amber-700 mb-1">DEV MODE — Reset Link:</p>
                  <a href={devUrl} className="text-xs text-emerald-600 break-all hover:underline">{devUrl}</a>
                </div>
              )}
              <Link to="/login" className="text-sm text-emerald-600 font-semibold hover:underline flex items-center justify-center gap-1">
                <FiArrowLeft size={14} /> Back to Login
              </Link>
            </motion.div>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-6">
                Enter your registered email and we'll send you a password reset link.
              </p>

              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-5">
                  <FiAlertCircle size={16} className="shrink-0" /> {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input type="email" required placeholder="you@example.com"
                      value={email} onChange={e => setEmail(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all" />
                  </div>
                </div>

                <motion.button type="submit" disabled={loading} whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2">
                  {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </motion.button>
              </form>

              <Link to="/login" className="flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-gray-700 mt-5">
                <FiArrowLeft size={14} /> Back to Login
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
