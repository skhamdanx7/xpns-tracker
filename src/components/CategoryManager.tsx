import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus } from 'lucide-react';
import { Category, Expense, getExpenses, saveExpenses, CHART_COLORS } from '../utils/storage';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  onCategoriesChanged: (newCats: Category[]) => void;
};

export default function CategoryManager({ isOpen, onClose, categories, onCategoriesChanged }: Props) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatEmoji, setNewCatEmoji] = useState('📦');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;

    const newCat: Category = {
      id: `cat_${Date.now()}`,
      name: newCatName,
      emoji: newCatEmoji,
      color: CHART_COLORS[categories.length % CHART_COLORS.length]
    };

    onCategoriesChanged([...categories, newCat]);
    setNewCatName('');
    setNewCatEmoji('📦');
  };

  const handleDelete = (id: string, name: string) => {
    if (id === 'other') return;
    
    // Check how many expenses will be moved
    const expenses = getExpenses();
    const affectedCount = expenses.filter(e => e.category === id).length;
    
    const confirmMsg = affectedCount > 0 
      ? `Delete "${name}"? ${affectedCount} expense(s) will be moved to "Other".`
      : `Delete "${name}" category?`;

    if (confirm(confirmMsg)) {
      // Move expenses to 'other'
      if (affectedCount > 0) {
        const updatedExpenses = expenses.map(e => e.category === id ? { ...e, category: 'other' } : e);
        saveExpenses(updatedExpenses);
        // Force list reload if passed down, but usually dashboard reloads on cat change
      }
      
      const newCats = categories.filter(c => c.id !== id);
      onCategoriesChanged(newCats);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 w-full max-w-lg mx-auto bg-[var(--color-bg-card)] rounded-t-2xl border-t border-l border-r border-[var(--color-border-color)] z-50 overflow-hidden flex flex-col max-h-[80vh] backdrop-blur-xl"
          >
            <div className="p-4 border-b border-[var(--color-border-color)] flex justify-between items-center bg-[var(--color-bg-secondary)]/50">
              <h2 className="text-xl font-bold">Manage Categories</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-[var(--color-bg-primary)]">
                <X size={20} />
              </button>
            </div>

            <div className="p-4 border-b border-[var(--color-border-color)]">
              <form onSubmit={handleAdd} className="flex space-x-2">
                <input
                  type="text"
                  maxLength={2}
                  value={newCatEmoji}
                  onChange={(e) => setNewCatEmoji(e.target.value)}
                  className="w-16 text-center text-xl bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:outline-none"
                  placeholder="📦"
                  required
                />
                <input
                  type="text"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="flex-1 px-4 py-3 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:outline-none"
                  placeholder="New Category Name"
                  required
                />
                <button type="submit" className="p-3 bg-[var(--color-text-primary)] text-black rounded-xl hover:bg-opacity-80 transition-colors">
                  <Plus size={24} />
                </button>
              </form>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {categories.map(cat => (
                <div key={cat.id} className="flex justify-between items-center p-3 rounded-xl bg-[var(--color-bg-primary)]/30 backdrop-blur-sm border border-[var(--color-border-color)]">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{cat.emoji}</span>
                    <span className="font-medium text-[var(--color-text-primary)]">{cat.name}</span>
                  </div>
                  {cat.id !== 'other' && (
                    <button 
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] transition-colors rounded-full hover:bg-[var(--color-bg-secondary)]"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
