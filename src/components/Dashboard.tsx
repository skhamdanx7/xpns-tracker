import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { isSameMonth, parseISO, format, addMonths, subMonths } from 'date-fns';
import { PieChart, Pie, Cell, Tooltip as PieTooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as BarTooltip } from 'recharts';

import ExpenseList from './ExpenseList';
import CategoryManager from './CategoryManager';
import { getExpenses, getCategories, saveCategories, Expense, Category } from '../utils/storage';

export default function Dashboard() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isCategoryManageOpen, setIsCategoryManageOpen] = useState(false);

  const loadData = () => {
    setExpenses(getExpenses());
    setCategories(getCategories());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCategoriesChanged = (newCats: Category[]) => {
    setCategories(newCats);
    saveCategories(newCats);
    loadData();
  };

  // Filter expenses by current month
  const monthlyExpenses = useMemo(() => {
    return expenses.filter(e => isSameMonth(parseISO(e.date), currentDate));
  }, [expenses, currentDate]);

  // Derived stats
  const totalSpent = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
  const expenseCount = monthlyExpenses.length;

  const todaySpent = useMemo(() => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return expenses.filter(e => e.date === todayStr).reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const pieData = useMemo(() => {
    const sums: Record<string, number> = {};
    monthlyExpenses.forEach(e => {
      sums[e.category] = (sums[e.category] || 0) + e.amount;
    });
    return Object.entries(sums).map(([catId, amount]) => {
      const cat = categories.find(c => c.id === catId) || categories.find(c => c.id === 'other');
      return {
        name: cat?.name || 'Unknown',
        value: amount,
        color: cat?.color || '#9ca3af',
        emoji: cat?.emoji || '❔'
      };
    }).sort((a, b) => b.value - a.value);
  }, [monthlyExpenses, categories]);

  const topCategory = pieData.length > 0 ? pieData[0].name : '-';

  const barData = useMemo(() => {
    const today = new Date();
    let chartEndDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0); 
    if (currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear()) {
      chartEndDate = today;
    }

    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(chartEndDate);
      d.setDate(chartEndDate.getDate() - i);
      
      const dayStr = format(d, 'yyyy-MM-dd');
      const amount = expenses.filter(e => e.date === dayStr).reduce((sum, e) => sum + e.amount, 0);
      data.push({
        name: format(d, 'EEE'), // short day name
        fullDate: dayStr,
        amount
      });
    }
    return data;
  }, [expenses, currentDate]);

  // Custom tooltips
  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[var(--color-bg-card)] backdrop-blur-xl border border-[var(--color-border-color)] p-3 rounded-lg shadow-xl">
          <p className="font-medium text-[var(--color-text-primary)] mb-1">
            {data.emoji} {data.name}
          </p>
          <p className="font-mono text-[var(--color-text-primary)] text-lg">
            ₹{data.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">
            {((data.value / totalSpent) * 100).toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const fullDate = payload[0].payload.fullDate;
      return (
        <div className="bg-[var(--color-bg-card)] backdrop-blur-xl border border-[var(--color-border-color)] p-2 rounded-lg shadow-xl text-center">
          <p className="text-[var(--color-text-secondary)] text-sm mb-1">{format(parseISO(fullDate), 'dd MMM yyyy')}</p>
          <p className="font-mono text-[var(--color-text-primary)] font-medium">
            ₹{payload[0].value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-[var(--color-bg-primary)]">
      <main className="max-w-7xl mx-auto py-8 px-4 space-y-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 relative z-10 mb-2">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] tracking-tight">Dashboard</h2>
          
          <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.1}} className="flex items-center space-x-2 bg-[var(--color-bg-card)]/50 backdrop-blur-md rounded-full p-1 border border-[var(--color-border-color)] shadow-xl">
            <button 
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              className="p-2 rounded-full hover:bg-[var(--color-bg-secondary)] transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-medium w-32 text-center text-[var(--color-text-primary)] tracking-wider uppercase">
              {format(currentDate, 'MMMM yyyy')}
            </span>
            <button 
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              className="p-2 rounded-full hover:bg-[var(--color-bg-secondary)] transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.1}} className="bg-[var(--color-bg-card)] backdrop-blur-lg p-6 rounded-2xl border border-[var(--color-border-color)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent-glow)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-[var(--color-text-secondary)] text-sm font-medium mb-2">Total This Month</h3>
            <p className="text-3xl font-mono font-bold text-[var(--color-text-primary)] tracking-tight">
              ₹{totalSpent.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
          </motion.div>
          <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2}} className="bg-[var(--color-bg-card)] backdrop-blur-lg p-6 rounded-2xl border border-[var(--color-border-color)]">
            <h3 className="text-[var(--color-text-secondary)] text-sm font-medium mb-2">Total Expenses</h3>
            <p className="text-3xl font-mono font-bold text-[var(--color-text-primary)]">{expenseCount}</p>
          </motion.div>
          <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.3}} className="bg-[var(--color-bg-card)] backdrop-blur-lg p-6 rounded-2xl border border-[var(--color-border-color)]">
            <h3 className="text-[var(--color-text-secondary)] text-sm font-medium mb-2">Today</h3>
            <p className="text-3xl font-mono font-bold text-[var(--color-text-primary)] truncate">
              ₹{todaySpent.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
          </motion.div>
        </div>

        {/* Charts */}
        <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.4}} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          
          <div className="group relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border-color)] p-6 font-sans shadow-2xl flex flex-col h-[28rem] backdrop-blur-lg">
            <div className="absolute -top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--color-text-primary)]/10 blur-3xl transition-all duration-700 group-hover:bg-[var(--color-text-primary)]/20"></div>
            
            <div className="relative flex flex-col h-full gap-5 z-10">
              <div className="flex items-start justify-between border-b border-[var(--color-border-color)] pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-text-primary)]/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--color-text-primary)]" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                      <path d="M4 20h16"></path>
                      <path d="M4 12A8 8 0 0 1 20 12"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-text-primary)]">Category Breakdown</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">For the selected month</p>
                  </div>
                </div>
              </div>

              <div className="flex divide-x divide-[var(--color-border-color)]">
                <div className="flex-1 pr-6">
                  <p className="text-xs font-medium text-[var(--color-text-secondary)]">Top Category</p>
                  <p className="text-xl font-semibold text-[var(--color-text-primary)]">{topCategory}</p>
                </div>
                <div className="flex-1 pl-6">
                  <p className="text-xs font-medium text-[var(--color-text-secondary)]">Total Spent</p>
                  <p className="text-xl font-semibold text-[var(--color-text-primary)]">₹{totalSpent.toLocaleString('en-IN', { minimumFractionDigits: 0 })}</p>
                </div>
              </div>

              <div className="relative flex-1 w-full min-h-[100px]">
                {pieData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <PieTooltip content={<CustomPieTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-[var(--color-text-secondary)] text-sm">No expenses</div>
                )}
              </div>

              <div className="border-t border-[var(--color-border-color)] pt-3 mt-auto">
                <button
                  onClick={() => setIsCategoryManageOpen(true)}
                  className="w-full rounded-lg border border-[var(--color-text-primary)]/30 bg-transparent px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors duration-300 hover:bg-[var(--color-text-primary)] hover:text-black"
                >
                  Manage Categories
                </button>
              </div>
            </div>
          </div>

          <div className="group relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border-color)] p-6 font-sans shadow-2xl flex flex-col h-[28rem] backdrop-blur-lg">
            <div className="absolute -bottom-1/2 right-1/2 h-64 w-64 translate-x-1/2 rounded-full bg-[var(--color-text-primary)]/10 blur-3xl transition-all duration-700 group-hover:bg-[var(--color-text-primary)]/20"></div>
            
            <div className="relative flex flex-col h-full gap-5 z-10">
              <div className="flex items-start justify-between border-b border-[var(--color-border-color)] pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-text-primary)]/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--color-text-primary)]" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                      <path d="M4 19l16 0"></path>
                      <path d="M4 15l4 -6l4 2l4 -5l4 4"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-text-primary)]">Daily Spending</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">Last 7 Days</p>
                  </div>
                </div>
              </div>

              <div className="flex divide-x divide-[var(--color-border-color)]">
                <div className="flex-1 pr-6">
                  <p className="text-xs font-medium text-[var(--color-text-secondary)]">7-Day Total</p>
                  <p className="text-xl font-semibold text-[var(--color-text-primary)]">₹{barData.reduce((s,d)=>s+d.amount,0).toLocaleString('en-IN', { minimumFractionDigits: 0 })}</p>
                </div>
                <div className="flex-1 pl-6">
                  <p className="text-xs font-medium text-[var(--color-text-secondary)]">Avg/Day</p>
                  <p className="text-xl font-semibold text-[var(--color-text-primary)]">₹{Math.round(barData.reduce((s,d)=>s+d.amount,0)/7 || 0).toLocaleString('en-IN', { minimumFractionDigits: 0 })}</p>
                </div>
              </div>

              <div className="relative flex-1 w-full min-h-[100px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="var(--color-text-secondary)" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--color-text-secondary)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} width={40} />
                    <BarTooltip content={<CustomBarTooltip />} cursor={{fill: 'var(--color-bg-secondary)'}} />
                    <Bar dataKey="amount" fill="var(--color-text-primary)" radius={[4, 4, 0, 0]} maxBarSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </motion.div>

        {/* Expense List */}
        <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.5}}>
          <ExpenseList 
            expenses={monthlyExpenses} 
            categories={categories} 
            onExpenseDeleted={loadData} 
          />
        </motion.div>
      </main>

      <CategoryManager 
        isOpen={isCategoryManageOpen} 
        onClose={() => setIsCategoryManageOpen(false)} 
        categories={categories}
        onCategoriesChanged={handleCategoriesChanged}
      />
    </div>
  );
}
