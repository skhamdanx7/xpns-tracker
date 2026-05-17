import { useState, FormEvent, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { Category, Expense, addExpense, getCategories } from '../utils/storage';

type Props = {
  onBack: () => void;
};

export default function AddExpensePage({ onBack }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [note, setNote] = useState('');

  useEffect(() => {
    const cats = getCategories();
    setCategories(cats);
    if (cats.length > 0) {
      setCategory(cats[0].id);
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!amount || !category || !date) return;
    
    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      category: category,
      description: description,
      date: date,
      note: note,
      createdAt: new Date().toISOString()
    };
    
    addExpense(newExpense);
    onBack();
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] p-4 md:p-8 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-[var(--color-bg-card)] backdrop-blur-xl border border-[var(--color-border-color)] rounded-2xl shadow-2xl overflow-hidden mt-8"
      >
        <div className="p-4 sm:p-6 border-b border-[var(--color-border-color)] flex items-center bg-[var(--color-bg-secondary)]/50">
          <button 
            onClick={onBack} 
            className="p-2 rounded-full hover:bg-[var(--color-bg-primary)] mr-4 transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-2xl font-bold tracking-tight">Add Expense</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-8 space-y-6">
          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider font-semibold">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-[var(--color-text-secondary)]">₹</span>
              <input
                type="number"
                step="0.01"
                required
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full text-4xl font-mono py-4 pl-12 pr-4 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] focus:outline-none text-[var(--color-text-primary)] transition-all"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block text-sm text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider font-semibold">Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map(c => (
                  <div 
                    key={c.id} 
                    onClick={() => setCategory(c.id)}
                    className={`flex flex-col flex-1 items-center justify-center p-3 sm:p-4 rounded-xl cursor-pointer transition-all border ${category === c.id ? 'bg-[var(--color-bg-secondary)] border-[var(--color-text-primary)] shadow-[0_0_10px_rgba(255,255,255,0.1)] scale-[1.02]' : 'bg-[var(--color-bg-primary)]/50 border-[var(--color-border-color)] hover:bg-[var(--color-bg-secondary)]/50'}`}
                  >
                    <span className="text-2xl mb-1">{c.emoji}</span>
                    <span className="text-xs font-medium text-center text-[var(--color-text-primary)]">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider font-semibold">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-4 flex-1 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] focus:outline-none [color-scheme:dark] transition-all text-lg text-[var(--color-text-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider font-semibold">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-4 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] focus:outline-none transition-all text-lg"
              placeholder="What was this for?"
            />
          </div>

          <div>
            <label className="block text-sm text-[var(--color-text-secondary)] mb-2 uppercase tracking-wider font-semibold">Note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="w-full p-4 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] focus:outline-none resize-none transition-all text-lg"
              placeholder="Any extra details..."
            />
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full py-4 text-xl bg-[var(--color-text-primary)] hover:bg-opacity-80 text-black rounded-xl font-bold transition-all shadow-[0_0_20px_var(--color-accent-glow)] transform hover:-translate-y-1 active:translate-y-0">
              Save Expense
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
