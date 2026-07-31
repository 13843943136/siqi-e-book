import React from 'react';
import { Sparkles, Search, Bell, Bot, Building2, ShieldCheck } from 'lucide-react';
import { ModuleId } from '../types';
import { VoiceInput } from './ui/VoiceInput';

interface HeaderProps {
  currentModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectModule,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between shadow-lg">
      {/* Brand */}
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onSelectModule('overview')}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5 text-blue-200 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-black text-white tracking-tight">
              AI企业管理<span className="text-blue-500 font-normal">E本通</span>
            </h1>
            <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
              Enterprise OS v4.0
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium tracking-wide">全场景企业智能决策与自动化引擎</p>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="relative max-w-md w-full hidden md:block">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索10大模块工具 (公文写作、合同审查、高德线索、发票查验...)"
          className="w-full pl-9 pr-24 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all text-slate-200 placeholder-slate-500"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-slate-500 hover:text-slate-300 pr-1"
            >
              清除
            </button>
          )}
          <VoiceInput
            buttonOnly
            size="sm"
            onTranscript={(text) => setSearchQuery(searchQuery ? searchQuery + ' ' + text : text)}
          />
        </div>
      </div>

      {/* Enterprise Status & AI Assistant Pill */}
      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>合规状态: 优良 (98.5分)</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300">
          <Bot className="w-4 h-4 text-blue-400 animate-spin-slow" />
          <span className="hidden sm:inline font-medium">Gemini 3.6 Flash 就绪</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center font-semibold text-xs shadow-xs">
            <Building2 className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};
