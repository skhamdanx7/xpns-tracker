import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { getExpenses, Expense } from '../utils/storage';
import { format, parseISO, isSameMonth, subDays } from 'date-fns';

type Props = {
  onNavigateAdd: () => void;
};

export default function HomeView({ onNavigateAdd }: Props) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  
  useEffect(() => {
    setExpenses(getExpenses());
  }, []);

  const { thisMonth, today, last7Days } = useMemo(() => {
    const now = new Date();
    const todayStr = format(now, 'yyyy-MM-dd');
    const sevenDaysAgoStr = format(subDays(now, 7), 'yyyy-MM-dd');

    let thisMonth = 0;
    let todayVal = 0;
    let last7Days = 0;

    expenses.forEach(e => {
      if (isSameMonth(parseISO(e.date), now)) {
         thisMonth += e.amount;
      }
      if (e.date === todayStr) {
         todayVal += e.amount;
      }
      if (e.date >= sevenDaysAgoStr && e.date <= todayStr) {
         last7Days += e.amount;
      }
    });

    return { thisMonth, today: todayVal, last7Days };
  }, [expenses]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-6 px-4 min-h-[75vh] w-full max-w-md mx-auto space-y-4">
      {/* This Month */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        className="w-full bg-[var(--color-bg-card)] rounded-[2rem] border border-[var(--color-border-color)] overflow-hidden relative shadow-2xl flex flex-col items-center py-12"
      >
        <div className="absolute top-[-20%] left-[-10%] w-72 h-72 bg-[var(--color-text-primary)] opacity-[0.15] blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
        
        <h2 className="text-[var(--color-text-secondary)] uppercase tracking-widest text-sm font-semibold mb-3 z-10">This Month</h2>
        <h1 className="text-6xl font-mono font-bold text-[var(--color-text-primary)] tracking-tighter shadow-sm z-10">
          ₹{thisMonth.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
        </h1>
      </motion.div>

      {/* Grid for Today and Last 7 Days */}
      <div className="grid grid-cols-2 gap-4 w-full">
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ delay: 0.1 }}
          className="bg-[var(--color-bg-card)] rounded-[1.5rem] border border-[var(--color-border-color)] p-6 relative overflow-hidden flex flex-col items-center shadow-xl"
        >
          <h2 className="text-[var(--color-text-secondary)] uppercase tracking-widest text-[10px] font-bold mb-2 z-10">Today</h2>
          <h1 className="text-2xl font-mono font-bold text-[var(--color-text-primary)] z-10">
            ₹{today.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
          </h1>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ delay: 0.2 }}
          className="bg-[var(--color-bg-card)] rounded-[1.5rem] border border-[var(--color-border-color)] p-6 relative overflow-hidden flex flex-col items-center shadow-xl"
        >
          <h2 className="text-[var(--color-text-secondary)] uppercase tracking-widest text-[10px] font-bold mb-2 z-10">Last 7 Days</h2>
          <h1 className="text-2xl font-mono font-bold text-[var(--color-text-primary)] z-10">
            ₹{last7Days.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
          </h1>
        </motion.div>
      </div>

      {/* Add expense button */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.3 }}
        className="w-full pt-2"
      >
        <button
          onClick={onNavigateAdd}
          className="group relative flex items-center justify-center space-x-3 w-full py-4 bg-[var(--color-text-primary)] text-black rounded-2xl font-bold text-lg transition-transform hover:-translate-y-1 shadow-[0_0_20px_var(--color-accent-glow)] z-10 cursor-pointer"
        >
          <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          <Plus size={24} />
          <span>Add Expense</span>
        </button>
      </motion.div>
    </div>
  );
}
