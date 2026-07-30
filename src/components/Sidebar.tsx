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
} from 'lucide-react';
import { ModuleId } from '../types';
import { MODULES } from '../data/mockData';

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
  return (
    <aside className="w-64 bg-[#020617] text-slate-300 flex flex-col h-[calc(100vh-4rem)] sticky top-16 shrink-0 border-r border-slate-800">
      {/* Overview Top Nav */}
      <div className="p-3 border-b border-slate-800">
        <button
          onClick={() => onSelectModule('overview')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            currentModule === 'overview'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-500/50'
              : 'bg-slate-900/50 border border-slate-800/80 hover:bg-slate-900 hover:border-slate-700 text-slate-300 hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0 text-blue-400" />
          <span className="flex-1 text-left">总控看板 (10大模块)</span>
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
        </button>
      </div>

      {/* Module Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1 custom-scrollbar">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          核心管理引擎 (E本通)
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
                    ? 'bg-slate-900 text-white font-semibold border border-blue-500/50 shadow-md shadow-blue-500/10'
                    : 'text-slate-400 border border-transparent hover:bg-slate-900/60 hover:border-slate-800 hover:text-slate-200'
                }`}
              >
                <div
                  className={`p-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-950/60 text-slate-500 group-hover:text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                </div>
                <div className="flex-1 text-left truncate">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] opacity-60 font-mono text-blue-400/70">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <span className="truncate">{mod.name}</span>
                  </div>
                </div>
                <ChevronRight
                  className={`w-3.5 h-3.5 text-slate-600 transition-transform ${
                    isActive ? 'rotate-90 text-blue-400' : 'group-hover:translate-x-0.5 group-hover:text-slate-400'
                  }`}
                />
              </button>

              {/* Sub-features list when active */}
              {isActive && (
                <div className="ml-7 pl-3 border-l border-slate-800 space-y-1 py-1">
                  {mod.features.map((feat) => (
                    <div
                      key={feat.id}
                      className="text-[11px] text-slate-400 hover:text-slate-200 py-1 flex items-center gap-2 cursor-pointer transition-colors"
                      onClick={() => onSelectModule(mod.id)}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400/80 shrink-0" />
                      <span className="truncate">{feat.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-3.5 border-t border-slate-800 bg-slate-950 text-[11px] text-slate-400">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-slate-300">智能助理模式</span>
          <span className="text-emerald-400 font-mono text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">在线</span>
        </div>
        <p className="leading-relaxed text-[10px] text-slate-500">
          支持语音口述、文件导入、多表勾核与AI全流程自动化生成。
        </p>
      </div>
    </aside>
  );
};
