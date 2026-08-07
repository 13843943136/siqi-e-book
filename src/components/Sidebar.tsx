import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Megaphone,
  Target,
  Coins,
  Receipt,
  Users,
  Scale,
  BookOpen,
  ShieldAlert,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react';
import { ModuleId } from '../types';
import { MODULES } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

interface SidebarProps {
  currentModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
}

const iconMap: Record<string, React.ElementType> = {
  FileText,
  Megaphone,
  Target,
  Coins,
  Receipt,
  Users,
  Scale,
  BookOpen,
  ShieldAlert,
  TrendingUp,
};

export const Sidebar: React.FC<SidebarProps> = ({ currentModule, onSelectModule }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <aside className={`w-64 flex flex-col h-[calc(100vh-4rem)] sticky top-16 shrink-0 border-r transition-colors duration-200 ${
      isDark ? 'bg-[#020617] text-slate-300 border-slate-800' : 'bg-white text-slate-700 border-slate-200'
    }`}>
      {/* Overview Top Nav */}
      <div className={`p-3 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <button
          onClick={() => onSelectModule('overview')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            currentModule === 'overview'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-500/50'
              : isDark
              ? 'bg-slate-900/50 border border-slate-800/80 hover:bg-slate-900 hover:border-slate-700 text-slate-300 hover:text-white'
              : 'bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 text-slate-700 hover:text-slate-900'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0 text-blue-500" />
          <span className="flex-1 text-left">总控看板 (10大模块)</span>
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
        </button>
      </div>

      {/* Module Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1 custom-scrollbar">
        <div className={`px-3 pb-2 text-[10px] font-bold uppercase tracking-widest ${
          isDark ? 'text-slate-500' : 'text-slate-400'
        }`}>
          Multi-Agent 智能中枢 (OS)
        </div>

        {MODULES.map((mod, idx) => {
          const Icon = iconMap[mod.icon] || FileText;
          const isActive = currentModule === mod.id;

          return (
            <div key={mod.id} className="space-y-1">
              <button
                onClick={() => onSelectModule(mod.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? isDark
                      ? 'bg-slate-900 text-white font-semibold border border-blue-500/50 shadow-md shadow-blue-500/10'
                      : 'bg-blue-50 text-blue-700 font-semibold border border-blue-200 shadow-xs'
                    : isDark
                    ? 'text-slate-400 border border-transparent hover:bg-slate-900/60 hover:border-slate-800 hover:text-slate-200'
                    : 'text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div
                  className={`p-1.5 rounded-lg transition-colors ${
                    isActive
                      ? isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'
                      : isDark ? 'bg-slate-950/60 text-slate-500 group-hover:text-slate-300' : 'bg-slate-100 text-slate-500 group-hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                </div>
                <div className="flex-1 text-left truncate">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] opacity-60 font-mono text-blue-500">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <span className="truncate">{mod.name}</span>
                  </div>
                </div>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    isActive
                      ? 'rotate-90 text-blue-500'
                      : isDark ? 'text-slate-600 group-hover:translate-x-0.5 group-hover:text-slate-400' : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-600'
                  }`}
                />
              </button>

              {/* Sub-features list when active */}
              {isActive && (
                <div className={`ml-7 pl-3 border-l space-y-1 py-1 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                  {mod.features.map((feat) => (
                    <div
                      key={feat.id}
                      className={`text-[11px] py-1 flex items-center gap-2 cursor-pointer transition-colors ${
                        isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-blue-600'
                      }`}
                      onClick={() => onSelectModule(mod.id)}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span className="truncate">{feat.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Footer Section with Mode Switch */}
      <div className={`p-3.5 border-t text-[11px] transition-colors duration-200 ${
        isDark ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'
      }`}>
        <div className="flex items-center justify-between mb-1.5">
          <span className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>智能助理模式</span>
          <span className="text-emerald-500 font-mono text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">在线</span>
        </div>

        {/* Mode Switcher Button at bottom-left corner */}
        <button
          onClick={toggleTheme}
          id="theme-toggle-btn"
          className={`w-full mt-1.5 flex items-center justify-between px-3 py-2 rounded-xl border transition-all font-medium text-xs shadow-xs ${
            isDark
              ? 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-200 hover:border-slate-700'
              : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800 hover:border-slate-400'
          }`}
        >
          <div className="flex items-center gap-2">
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 animate-pulse" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
            <span className="font-semibold">{isDark ? '切换浅色模式' : '切换黑夜模式'}</span>
          </div>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
            isDark
              ? 'bg-amber-400/10 text-amber-300 border-amber-400/20'
              : 'bg-indigo-50 text-indigo-600 border-indigo-200'
          }`}>
            {isDark ? '深色' : '浅色'}
          </span>
        </button>
      </div>
    </aside>
  );
};

