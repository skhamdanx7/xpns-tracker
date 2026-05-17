import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Key, FolderTree, LogOut, ChevronLeft } from 'lucide-react';
import { changePassword } from '../utils/auth';
import CategoryManager from './CategoryManager';
import { getCategories, saveCategories, Category } from '../utils/storage';

type Props = {
  onLogout: () => void;
};

export default function SettingsView({ onLogout }: Props) {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [categories, setCategories] = useState<Category[]>(getCategories());
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChangePassword = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (newPass.length < 4) {
      setError('New password must be at least 4 characters');
      return;
    }
    const res = changePassword(currentPass, newPass);
    if (res.success) {
      setSuccess('Password updated successfully');
      setCurrentPass('');
      setNewPass('');
      setTimeout(() => setShowChangePassword(false), 1500);
    } else {
      setError(res.error || 'Failed to change password');
    }
  };

  const handleCategoriesChanged = (newCats: Category[]) => {
    setCategories(newCats);
    saveCategories(newCats);
  };

  return (
    <div className="py-8 max-w-xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-[var(--color-text-primary)] tracking-tight px-2 mt-4 text-center">Settings</h2>

      {!showChangePassword ? (
        <div className="bg-[var(--color-bg-card)] border border-[var(--color-border-color)] rounded-2xl overflow-hidden shadow-xl mt-8">
          <div className="divide-y divide-[var(--color-border-color)]">
            <button onClick={() => setShowChangePassword(true)} className="w-full flex items-center space-x-4 p-5 hover:bg-[var(--color-bg-secondary)] text-left transition-colors">
              <div className="p-2 bg-[var(--color-text-primary)]/10 text-[var(--color-text-primary)] rounded-lg"><Key size={20} /></div>
              <span className="font-medium text-[var(--color-text-primary)] text-lg">Change Password</span>
            </button>
            <button onClick={() => setShowCategoryManager(true)} className="w-full flex items-center space-x-4 p-5 hover:bg-[var(--color-bg-secondary)] text-left transition-colors">
              <div className="p-2 bg-[var(--color-text-primary)]/10 text-[var(--color-text-primary)] rounded-lg"><FolderTree size={20} /></div>
              <span className="font-medium text-[var(--color-text-primary)] text-lg">Manage Categories</span>
            </button>
            <button onClick={onLogout} className="w-full flex items-center space-x-4 p-5 hover:bg-[var(--color-bg-secondary)] text-left transition-colors">
              <div className="p-2 bg-[var(--color-danger)]/10 text-[var(--color-danger)] rounded-lg"><LogOut size={20} /></div>
              <span className="font-medium text-[var(--color-danger)] text-lg">Logout</span>
            </button>
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[var(--color-bg-card)] border border-[var(--color-border-color)] p-6 rounded-2xl shadow-xl mt-8">
          <button onClick={() => setShowChangePassword(false)} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] mb-6 flex items-center">
            <ChevronLeft size={16} className="mr-1"/> Back
          </button>
          <h3 className="font-bold text-xl text-[var(--color-text-primary)] mb-6">Change Password</h3>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] mb-2 font-semibold uppercase tracking-wider">Current Password</label>
              <input type="password" required value={currentPass} onChange={(e) => setCurrentPass(e.target.value)} className="w-full p-4 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm text-[var(--color-text-secondary)] mb-2 font-semibold uppercase tracking-wider">New Password</label>
              <input type="password" required value={newPass} onChange={(e) => setNewPass(e.target.value)} className="w-full p-4 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:outline-none transition-colors" />
            </div>
            {error && <p className="text-[var(--color-danger)] text-sm">{error}</p>}
            {success && <p className="text-[var(--color-success)] text-sm">{success}</p>}
            <button type="submit" className="w-full py-4 mt-2 bg-[var(--color-text-primary)] text-black rounded-xl font-bold hover:bg-opacity-80 transition-transform hover:-translate-y-1 shadow-[0_0_15px_var(--color-accent-glow)] text-lg">Update Password</button>
          </form>
        </motion.div>
      )}

      <div className="text-center text-sm text-[var(--color-text-secondary)] pt-8 font-mono">App Version: 1.0.0</div>

      <CategoryManager isOpen={showCategoryManager} onClose={() => setShowCategoryManager(false)} categories={categories} onCategoriesChanged={handleCategoriesChanged} />
    </div>
  );
}
