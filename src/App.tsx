import { useState, useEffect } from 'react';
import Login from './components/Login';
import DashboardView from './components/Dashboard';
import HomeView from './components/HomeView';
import SettingsView from './components/SettingsView';
import AddExpensePage from './components/AddExpensePage';
import BottomNav from './components/BottomNav';
import { isLoggedIn, logout } from './utils/auth';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'settings' | 'add-expense'>('home');

  useEffect(() => {
    setIsAuthenticated(isLoggedIn());
  }, []);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  if (currentView === 'add-expense') {
    return <AddExpensePage onBack={() => setCurrentView('home')} />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] pb-24 flex flex-col">
      <nav className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-color)] sticky top-0 z-40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-center">
          <div className="font-extrabold text-2xl text-[var(--color-text-primary)] tracking-tighter">
            XpnsTrack
          </div>
        </div>
      </nav>
      
      <main className="flex-1 w-full mx-auto relative">
        {currentView === 'home' && <HomeView onNavigateAdd={() => setCurrentView('add-expense')} />}
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'settings' && <SettingsView onLogout={() => { logout(); setIsAuthenticated(false); }} />}
      </main>

      <BottomNav currentView={currentView} onChangeView={setCurrentView} />
    </div>
  );
}
