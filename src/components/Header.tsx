import React from 'react';
import { Sparkles, Search, Bot, Building2, ShieldCheck, Sun, Moon } from 'lucide-react';
import { ModuleId } from '../types';
import { VoiceInput } from './ui/VoiceInput';
import { useTheme } from '../context/ThemeContext';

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
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className={`h-16 border-b sticky top-0 z-30 px-6 flex items-center justify-between shadow-xs transition-colors duration-200 ${
      isDark ? 'border-slate-800 bg-slate-950/90 text-white' : 'border-slate-200 bg-white/90 text-slate-800'
    }`}>
      {/* Brand */}
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onSelectModule('overview')}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5 text-blue-200 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className={`text-lg font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Agent <span className="text-blue-600 font-semibold">智企中枢</span>
            </h1>
            <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-blue-500/10 text-blue-600 border border-blue-500/20 rounded-full">
              Enterprise OS v4.0
            </span>
          </div>
          <p className={`text-xs font-medium tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            全场景企业智能决策与自动化引擎
          </p>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="relative max-w-md w-full hidden md:block">
        <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索10大模块工具 (公文写作、合同审查、高德线索、发票查验...)"
          className={`w-full pl-9 pr-24 py-1.5 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all ${
            isDark
              ? 'bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500'
              : 'bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400'
          }`}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 pr-1"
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

      {/* Enterprise Status & Quick Theme Switch Pill */}
      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-600 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>合规状态: 优良 (98.5分)</span>
        </div>

        <button
          onClick={toggleTheme}
          title={isDark ? '切换浅色模式' : '切换深色模式'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
            isDark
              ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
          }`}
        >
          {isDark ? (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">浅色模式</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">深色模式</span>
            </>
          )}
        </button>

        <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs ${
          isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <Bot className="w-4 h-4 text-blue-500 animate-spin-slow" />
          <span className="font-medium">Gemini 3.6 Flash</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        </div>

        <div className={`flex items-center gap-2 pl-2 border-l ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-500 flex items-center justify-center font-semibold text-xs shadow-xs">
            <Building2 className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};

