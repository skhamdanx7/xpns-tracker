import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Search, Trash2 } from 'lucide-react';
import { Expense, Category, deleteExpense } from '../utils/storage';

type Props = {
  expenses: Expense[];
  categories: Category[];
  onExpenseDeleted: () => void;
};

export default function ExpenseList({ expenses, categories, onExpenseDeleted }: Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const filteredExpenses = expenses.filter(e => {
    const matchesSearch = e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.note.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory ? e.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: string) => {
    if (confirm('Delete this expense?')) {
      deleteExpense(id);
      onExpenseDeleted();
    }
  };

  const getCategory = (id: string) => categories.find(c => c.id === id) || categories.find(c => c.id === 'other');

  return (
    <div className="bg-[var(--color-bg-card)] rounded-2xl border border-[var(--color-border-color)] overflow-hidden backdrop-blur-lg">
      <div className="p-4 border-b border-[var(--color-border-color)] space-y-4 sm:space-y-0 sm:flex items-center justify-between bg-[var(--color-bg-secondary)]/50">
        <h3 className="font-bold text-lg">Transactions</h3>
        
        <div className="flex space-x-2">
          <div className="relative flex-1 sm:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" size={16} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-accent)]"
            />
          </div>
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full sm:w-auto p-2 bg-[var(--color-bg-primary)]/50 backdrop-blur-md border border-[var(--color-border-color)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-accent)]"
          >
            <option value="">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="divide-y divide-[var(--color-border-color)]">
        {filteredExpenses.length === 0 ? (
          <div className="p-8 text-center text-[var(--color-text-secondary)]">
            No expenses found. Add your first one!
          </div>
        ) : (
          filteredExpenses.map(expense => {
            const cat = getCategory(expense.category);
            return (
              <div key={expense.id} className="p-4 flex items-center justify-between hover:bg-[var(--color-bg-primary)]/40 transition-colors group">
                <div className="flex items-center space-x-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl bg-opacity-20"
                    style={{ backgroundColor: `${cat?.color}20` }}
                  >
                    {cat?.emoji}
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-primary)]">
                      {expense.description || <span className="italic text-[var(--color-text-secondary)]">No description</span>}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span 
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ backgroundColor: `${cat?.color}20`, color: cat?.color }}
                      >
                        {cat?.name}
                      </span>
                      <span className="text-xs text-[var(--color-text-secondary)]">
                        {format(parseISO(expense.date), 'dd MMM yyyy')}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end space-y-2">
                  <span className="font-mono font-bold text-[var(--color-text-primary)]">
                    ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  <button 
                    onClick={() => handleDelete(expense.id)}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
