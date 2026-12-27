import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import SpecialtyModal from './components/SpecialtyModal';
import ToastContainer from './components/ToastContainer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ComparePage from './pages/ComparePage';
import AiAdvisorPage from './pages/AiAdvisorPage';
import CalculatorFaqPage from './pages/CalculatorFaqPage';
import FavoritesApplyPage from './pages/FavoritesApplyPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  const { activeTab } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'catalog':
        return <CatalogPage />;
      case 'compare':
        return <ComparePage />;
      case 'ai':
        return <AiAdvisorPage />;
      case 'calculator':
        return <CalculatorFaqPage />;
      case 'favorites':
        return <FavoritesApplyPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-slate-50 via-slate-50 to-accent-50/40 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <SpecialtyModal />
      <ToastContainer />
    </div>
  );
}
