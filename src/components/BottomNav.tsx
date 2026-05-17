import { Home, PieChart, Settings } from 'lucide-react';

type Props = {
  currentView: 'home' | 'dashboard' | 'settings' | 'add-expense';
  onChangeView: (view: 'home' | 'dashboard' | 'settings') => void;
};

export default function BottomNav({ currentView, onChangeView }: Props) {
  if (currentView === 'add-expense') return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-color)] z-50 backdrop-blur-xl bg-opacity-80 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="max-w-md mx-auto h-full flex justify-around items-center px-6">
        <button 
          onClick={() => onChangeView('home')} 
          className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${currentView === 'home' ? 'text-[var(--color-text-primary)] -translate-y-2' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
        >
          <Home size={26} className={currentView === 'home' ? 'fill-current' : ''} />
          <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">Home</span>
        </button>
        <button 
          onClick={() => onChangeView('dashboard')} 
          className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${currentView === 'dashboard' ? 'text-[var(--color-text-primary)] -translate-y-2' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
        >
          <PieChart size={26} className={currentView === 'dashboard' ? 'fill-current' : ''} />
          <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">Stats</span>
        </button>
        <button 
          onClick={() => onChangeView('settings')} 
          className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${currentView === 'settings' ? 'text-[var(--color-text-primary)] -translate-y-2' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
        >
          <Settings size={26} className={currentView === 'settings' ? 'fill-current' : ''} />
          <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">Settings</span>
        </button>
      </div>
    </div>
  );
}
