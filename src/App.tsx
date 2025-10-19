import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Leaderboard } from './components/Leaderboard';
import { Portfolio } from './components/Portfolio';
import { TraderProfile } from './components/TraderProfile';
import { TradingInterface } from './components/TradingInterface';
import { RiskSettings } from './components/RiskSettings';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedTrader, setSelectedTrader] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onViewTrader={setSelectedTrader} />;
      case 'leaderboard':
        return <Leaderboard onSelectTrader={setSelectedTrader} />;
      case 'portfolio':
        return <Portfolio />;
      case 'trading':
        return <TradingInterface />;
      case 'risk':
        return <RiskSettings />;
      default:
        return <Dashboard onViewTrader={setSelectedTrader} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          activeView={activeView}
          onViewChange={setActiveView}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 lg:ml-64 pt-16">
          <div className="container mx-auto px-4 md:px-6 py-6 max-w-7xl">
            <AnimatePresence mode="wait">
              {selectedTrader ? (
                <motion.div
                  key="trader-profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <TraderProfile 
                    trader={selectedTrader}
                    onBack={() => setSelectedTrader(null)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderContent()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;