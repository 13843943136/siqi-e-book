import React, { useState } from 'react';
import { ModuleId } from './types';
import { ToastProvider } from './components/ui/Toast';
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

export default function App() {
  const [currentModule, setCurrentModule] = useState<ModuleId>('overview');
  const [searchQuery, setSearchQuery] = useState('');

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
    <ToastProvider>
      <div className="min-h-screen bg-[#020617] flex flex-col font-sans text-slate-200 antialiased selection:bg-blue-600 selection:text-white">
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

          <main className="flex-1 overflow-y-auto min-w-0 bg-[#020617] custom-scrollbar">
            {renderModuleContent()}
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
