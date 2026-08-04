import React, { useState } from 'react';
import { ModuleId } from './types';
import { ToastProvider } from './components/ui/Toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';

import { AdminModule } from './components/modules/AdminModule';
import { MarketingPRModule } from './components/modules/MarketingPRModule';
import { SalesModule } from './components/modules/SalesModule';
import { FinanceModule } from './components/modules/FinanceModule';
import { TaxModule } from './components/modules/TaxModule';
import { HRModule } from './components/modules/HRModule';
import { LegalModule } from './components/modules/LegalModule';
import { SOPModule } from './components/modules/SOPModule';
import { RiskModule } from './components/modules/RiskModule';
import { StrategyModule } from './components/modules/StrategyModule';

function MainLayout() {
  const [currentModule, setCurrentModule] = useState<ModuleId>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark } = useTheme();

  const renderModuleContent = () => {
    switch (currentModule) {
      case 'admin':
        return <AdminModule />;
      case 'marketing_pr':
        return <MarketingPRModule />;
      case 'sales':
        return <SalesModule />;
      case 'finance':
        return <FinanceModule />;
      case 'tax':
        return <TaxModule />;
      case 'hr':
        return <HRModule />;
      case 'legal':
        return <LegalModule />;
      case 'sop':
        return <SOPModule />;
      case 'risk':
        return <RiskModule />;
      case 'strategy':
        return <StrategyModule />;
      case 'overview':
      default:
        return (
          <Dashboard
            onSelectModule={(id) => setCurrentModule(id)}
            searchQuery={searchQuery}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 antialiased selection:bg-blue-600 selection:text-white ${
      isDark ? 'bg-[#020617] text-slate-200' : 'bg-slate-100 text-slate-800'
    }`}>
      <Header
        currentModule={currentModule}
        onSelectModule={(id) => setCurrentModule(id)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="flex flex-1">
        <Sidebar
          currentModule={currentModule}
          onSelectModule={(id) => setCurrentModule(id)}
        />

        <main className={`flex-1 overflow-y-auto min-w-0 custom-scrollbar transition-colors duration-200 ${
          isDark ? 'bg-[#020617]' : 'bg-slate-100/80'
        }`}>
          {renderModuleContent()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <MainLayout />
      </ToastProvider>
    </ThemeProvider>
  );
}

