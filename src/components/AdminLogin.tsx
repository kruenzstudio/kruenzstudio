import React, { useEffect, useState } from 'react';
import { Lock, X, Eye, EyeOff, Loader2,} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { motion, AnimatePresence } from 'framer-motion';

const AdminLogin: React.FC = () => {
  const { isAdmin, login, logout } = useAdmin();
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shake, setShake] = useState(false);

  /* Persist admin session */
  useEffect(() => {
    if (isAdmin) {
      localStorage.setItem('admin', 'true');
    } else {
      localStorage.removeItem('admin');
    }
  }, [isAdmin]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (login(password)) {
        setPassword('');
        setIsOpen(false);
      } else {
        setError('Incorrect admin password');
        setShake(true);
        setTimeout(() => setShake(false), 400);
        setPassword('');
      }
      setLoading(false);
    }, 700);
  };

  /* Logged-in state */
  if (isAdmin) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-2"
      >
        <span className="">
          
          
        </span>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={logout}
          className="px-4 py-2 rounded-xl bg-red-500/90 hover:bg-red-500 text-white text-sm border border-red-400/40"
        >
          Logout
        </motion.button>
      </motion.div>
    );
  }

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className=""
      >
       
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
  onClick={(e) => e.stopPropagation()}
  initial={{ y: 40, opacity: 0, scale: 0.95 }}
  animate={{
    y: 0,
    opacity: 1,
    scale: 1,
    x: shake ? [-8, 8, -6, 6, 0] : 0,
  }}
  exit={{ y: 40, opacity: 0, scale: 0.95 }}
  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
  className="relative w-full max-w-md rounded-2xl bg-gradient-to-br from-neutral-900/90 to-neutral-800/90 border border-white/15 shadow-2xl p-6 sm:p-8"
>
              {/* Close */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Header */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-glida text-white">
                  Admin Login
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  Secure access required
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="text-sm text-gray-300 mb-2 block">
                    Password
                  </label>

                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      autoFocus
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Enter admin password"
                      className="w-full pl-11 pr-12 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {error && (
                    <p className="mt-2 text-sm text-red-400">{error}</p>
                  )}
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  type="submit"
                  className="w-full py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white font-medium border border-white/20 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Authenticating
                    </>
                  ) : (
                    'Login'
                  )}
                </motion.button>
              </form>

              <p className="mt-5 text-xs text-gray-400 text-center">
                Only authorized admins can modify gallery content
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminLogin;