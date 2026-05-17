import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { login, registerPassword, hasAnyUsers } from '../utils/auth';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setIsFirstTime(!hasAnyUsers());
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (isFirstTime) {
      if (password.length < 4) {
        setError('Password must be at least 4 characters');
        triggerShake();
        return;
      }
      const res = registerPassword(password);
      if (res.success) {
        onLogin();
      } else {
        setError(res.error || 'Failed to register');
        triggerShake();
      }
    } else {
      const success = login(password);
      if (success) {
        onLogin();
      } else {
        setError('Incorrect password');
        triggerShake();
      }
    }
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[var(--color-bg-secondary)] p-8 rounded-2xl shadow-xl border border-[var(--color-border-color)] relative overflow-hidden backdrop-blur-xl"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-accent)]"></div>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)] tracking-tight">
            XpnsTrack
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-2">
            {isFirstTime ? 'Set your password to get started' : 'Welcome back'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <motion.div animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}} transition={{ duration: 0.4 }}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full px-4 py-3 bg-[var(--color-bg-primary)] border border-[var(--color-border-color)] rounded-xl text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all font-mono text-center text-lg placeholder:text-center placeholder:font-sans backdrop-blur-md bg-opacity-50"
                autoFocus
              />
            </motion.div>
            {error && (
              <p className="text-[var(--color-danger)] text-sm mt-2 text-center">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[var(--color-text-primary)] hover:bg-opacity-80 text-black rounded-xl font-medium transition-colors"
          >
            {isFirstTime ? 'Set Password & Start' : 'Login'}
          </button>
        </form>

        {!isFirstTime && (
          <div className="mt-6 text-center">
            <button 
              onClick={() => setIsFirstTime(true)}
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              First time here? Set a new password
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
