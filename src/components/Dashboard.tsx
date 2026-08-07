import React from 'react';
import {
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
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  CheckCircle2,
  FileCheck2,
} from 'lucide-react';
import { ModuleId } from '../types';
import { MODULES } from '../data/mockData';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useTheme } from '../context/ThemeContext';

interface DashboardProps {
  onSelectModule: (id: ModuleId) => void;
  searchQuery: string;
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

const activityData = [
  { month: '3月', efficiency: 68, riskIndex: 18 },
  { month: '4月', efficiency: 74, riskIndex: 15 },
  { month: '5月', efficiency: 82, riskIndex: 12 },
  { month: '6月', efficiency: 89, riskIndex: 8 },
  { month: '7月', efficiency: 96, riskIndex: 4 },
];

export const Dashboard: React.FC<DashboardProps> = ({ onSelectModule, searchQuery }) => {
  const { isDark } = useTheme();

  const filteredModules = MODULES.filter((mod) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      mod.name.toLowerCase().includes(q) ||
      mod.description.toLowerCase().includes(q) ||
      mod.features.some((f) => f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q))
    );
  });

  return (
    <div className={`p-6 md:p-8 space-y-8 max-w-7xl mx-auto select-none transition-colors duration-200 ${
      isDark ? 'text-slate-200' : 'text-slate-800'
    }`}>
      {/* Header / Hero Section */}
      <div className={`flex flex-col md:flex-row justify-between items-start md:items-end border-b pb-6 gap-4 ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[10px] font-mono uppercase tracking-widest mb-2 font-bold">
            <Sparkles className="w-3 h-3 text-blue-500 animate-pulse" />
            <span>ENTERPRISE AI-CORE EFFICIENCY OS v4.0</span>
          </div>
          <h1 className={`text-3xl font-black tracking-tight flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Agent <span className="text-blue-600 font-semibold">智企中枢</span> 总控台
          </h1>
          <p className={`text-xs mt-1 max-w-xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            全场景企业智能决策与自动化平台，融合大模型智能全链条赋能行政、企划、营销、财税、HR、法务、风控与战略。
          </p>
        </div>
        <div className="flex gap-6 text-right">
          <div className={`p-3 rounded-xl min-w-[100px] border ${
            isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}>
            <div className="text-blue-600 font-mono text-2xl font-bold">98.4%</div>
            <div className={`text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>综合效率提升</div>
          </div>
          <div className={`p-3 rounded-xl min-w-[100px] border ${
            isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}>
            <div className="text-blue-600 font-mono text-2xl font-bold">24/7</div>
            <div className={`text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>智能实时响应</div>
          </div>
        </div>
      </div>

      {/* Bento Metric Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`border rounded-2xl p-5 hover:border-blue-500/50 transition-all group flex flex-col justify-between ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>公文与报告生成</span>
            <div className="p-2 bg-blue-500/10 text-blue-600 rounded-xl border border-blue-500/20">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="my-3">
            <div className={`text-2xl font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>
              1,248 <span className={`text-xs font-normal ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>份</span>
            </div>
          </div>
          <p className="text-[11px] text-blue-600 font-medium flex items-center gap-1">
            <Zap className="w-3 h-3 text-blue-600" /> 平均节省时间 92%
          </p>
        </div>

        <div className={`border rounded-2xl p-5 hover:border-emerald-500/50 transition-all group flex flex-col justify-between ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>高德公海商户线索</span>
            <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl border border-emerald-500/20">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="my-3">
            <div className={`text-2xl font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>
              5,820 <span className={`text-xs font-normal ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>条</span>
            </div>
          </div>
          <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
            <Activity className="w-3 h-3 text-emerald-600" /> 高意向转化率 34.2%
          </p>
        </div>

        <div className={`border rounded-2xl p-5 hover:border-amber-500/50 transition-all group flex flex-col justify-between ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>发票与合同审核</span>
            <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="my-3">
            <div className={`text-2xl font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>
              836 <span className={`text-xs font-normal ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>次</span>
            </div>
          </div>
          <p className="text-[11px] text-amber-600 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-amber-600" /> 成功拦截风险漏洞 42 处
          </p>
        </div>

        <div className={`border rounded-2xl p-5 hover:border-purple-500/50 transition-all group flex flex-col justify-between ${
          isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>合规风控综合分</span>
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="my-3">
            <div className={`text-2xl font-black font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>
              98.5 <span className={`text-xs font-normal ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>分</span>
            </div>
          </div>
          <p className="text-[11px] text-purple-600 font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-purple-600" /> 无重大税务或法务漏洞
          </p>
        </div>
      </div>

      {/* Interactive Operational Trend Chart */}
      <div className={`p-6 rounded-2xl space-y-4 border transition-colors ${
        isDark
          ? 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
          : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <TrendingUp className="w-4 h-4 text-blue-600" />
              企业运营效率提质与风控指数曲线
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Agent 智企中枢 多智能体系统全流程接入后人效提升与合规风控降噪趋势
            </p>
          </div>
          <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-600 text-xs font-semibold rounded-lg font-mono">
            LIVE AI OPTIMIZATION
          </span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} />
              <YAxis stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#090d16' : '#ffffff',
                  borderRadius: '12px',
                  border: isDark ? '1px solid #1e293b' : '1px solid #cbd5e1',
                  color: isDark ? '#fff' : '#0f172a',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="efficiency" name="人效增长率 (%)" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorEfficiency)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bento Grid 10 Core Modules */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>10大核心管理模块</h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>选择模块进入专属 AI 工作台</p>
          </div>
          {searchQuery && (
            <span className="text-xs text-blue-600 font-semibold font-mono">
              MATCHED {filteredModules.length} MODULES
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredModules.map((mod, idx) => {
            const Icon = iconMap[mod.icon] || FileText;
            const isStrategy = mod.id === 'strategy';

            if (isStrategy) {
              return (
                <div
                  key={mod.id}
                  onClick={() => onSelectModule(mod.id)}
                  className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl p-6 relative overflow-hidden cursor-pointer transition-all shadow-lg group border border-blue-400/30"
                >
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-mono font-bold">MODULE 10</span>
                        <span className="text-xs text-blue-100 font-semibold uppercase tracking-wider">{mod.category}</span>
                      </div>
                      <h3 className="text-2xl font-black text-white tracking-wide">{mod.name}</h3>
                      <p className="text-blue-100 text-xs leading-relaxed">
                        {mod.description} — 九宫格商业模式画布、SWOT竞争格局与 1-3 年 OKR 战略规划拆解。
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button className="bg-white text-blue-700 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-50 transition-colors shadow-md flex items-center gap-2">
                        <span>生成战略蓝图</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {/* Decorative backdrop */}
                  <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                </div>
              );
            }

            return (
              <div
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className={`group border rounded-2xl p-5 hover:border-blue-500 transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  isDark
                    ? 'bg-slate-900/50 border-slate-800 hover:bg-slate-900/80'
                    : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl border text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 flex items-center justify-center transition-all ${
                        isDark ? 'bg-slate-950 border-slate-800' : 'bg-blue-50 border-blue-100'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className={`text-[10px] font-mono block font-semibold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>MODULE 0{idx + 1}</span>
                        <h4 className={`text-base font-bold group-hover:text-blue-600 transition-colors ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                          {mod.name}
                        </h4>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 text-[10px] border rounded-md font-medium ${
                      isDark ? 'bg-slate-800/80 text-slate-400 border-slate-700/50' : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {mod.category}
                    </span>
                  </div>

                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {mod.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    {mod.features.map((feat) => (
                      <div key={feat.id} className="text-[11px] flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1" />
                        <span className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{feat.title}:</span>
                        <span className={`truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{feat.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`pt-3 border-t flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:translate-x-1 transition-transform ${
                  isDark ? 'border-slate-800/80' : 'border-slate-100'
                }`}>
                  <span>进入工作台</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

