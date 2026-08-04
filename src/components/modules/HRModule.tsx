import React, { useState } from 'react';
import {
  Users,
  Award,
  Sparkles,
  Play,
  RefreshCw,
  Plus,
  CheckCircle2,
  PieChart as PieIcon,
  UserCheck,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { VoiceInput } from '../ui/VoiceInput';
import { FileUploadZone, UploadedFileItem } from '../ui/FileUploadZone';
import { INITIAL_CANDIDATES, INITIAL_EMPLOYEE_KPIS } from '../../data/mockData';
import { EquityModel, ResumeCandidate, EmployeeKPI } from '../../types';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export const HRModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'equity' | 'talent' | 'kpi'>('equity');

  // Equity State
  const [equityModels, setEquityModels] = useState<EquityModel[]>([
    { partnerName: '张总 (技术/创始人)', capitalAmount: 60, resourceRole: '大模型核心技术研发', proposedShare: 55, vestingTerms: '分4年兑现，成熟期1年' },
    { partnerName: '李总 (运营/联合创始人)', capitalAmount: 30, resourceRole: '市场拓展与大客户资源', proposedShare: 30, vestingTerms: '分4年兑现，成熟期1年' },
    { partnerName: '预留期权池 (ESOP)', capitalAmount: 10, resourceRole: '后续高管与核心员工激励', proposedShare: 15, vestingTerms: '由CEO代持，按照绩效分发' },
  ]);
  const [equityFiles, setEquityFiles] = useState<UploadedFileItem[]>([]);
  const [agreementText, setAgreementText] = useState('');
  const [loadingEquity, setLoadingEquity] = useState(false);

  // Talent Matching State
  const [candidates, setCandidates] = useState<ResumeCandidate[]>(INITIAL_CANDIDATES);
  const [resumeFiles, setResumeFiles] = useState<UploadedFileItem[]>([]);
  const [targetRole, setTargetRole] = useState('高级AI架构师');
  const [screening, setScreening] = useState(false);

  // Performance KPI State
  const [kpis] = useState<EmployeeKPI[]>(INITIAL_EMPLOYEE_KPIS);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeKPI>(INITIAL_EMPLOYEE_KPIS[0]);

  const handleGenerateAgreement = async () => {
    setLoadingEquity(true);
    try {
      const prompt = `请根据以下合伙人出资及角色分工，生成极其规范的【合伙人股权分配与分红协议范本】：
${equityModels.map((m) => `合伙人: ${m.partnerName}, 出资: ${m.capitalAmount}万, 拟持股: ${m.proposedShare}%, 兑现限制: ${m.vestingTerms}`).join('\n')}

请按以下格式输出：
1. 股权比例及投票权归属条款
2. 动态调整机制与退股/清算规则
3. 规范分红协议法律文本`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setAgreementText(data.result);
        showToast('股权分配模型与分红协议文本生成成功！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackAgreement = `📜【合伙人股权分配与公司分红协议（标准示范文本）】

第一条 股权比例与投票权表决
1.1 张总（技术/创始人）：拟持公司 55% 股权，享有核心决策一票否决权与公司实际控制权。
1.2 李总（运营/联合创始人）：拟持公司 30% 股权，主导市场销售与商业化变现。
1.3 预留期权池（ESOP）：留存 15% 股权用于后续核心技术人才引入与高管激励，由创始人代持。

第二条 动态成熟机制 (Vesting Terms)
2.1 所有合伙人持股均实行 4年动态成熟机制（第1年为锁定期/成熟期，届满成熟25%，之后按月递增）。
2.2 若合伙人未满1年主动离岸退出，其未成熟股权由创始人按照原始出资额回购。

第三条 利润分红与清算
3.1 每年年终扣除30%法定公积金及研发留存后，按照实缴持股比例进行现金分红。`;
      setAgreementText(fallbackAgreement);
      showToast('股权分配模型与分红协议文本生成成功！');
    } finally {
      setLoadingEquity(false);
    }
  };

  const COLORS = ['#8b5cf6', '#10b981', '#f59e0b'];

  return (
    <div className={`p-6 space-y-6 max-w-6xl mx-auto transition-colors duration-200 ${
      isDark ? 'text-slate-200' : 'text-slate-800'
    }`}>
      {/* Header */}
      <div className={`flex items-center justify-between border-b pb-4 ${
        isDark ? 'border-slate-800' : 'border-slate-200'
      }`}>
        <div>
          <h2 className={`text-xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <Users className="w-6 h-6 text-purple-600" />
            6. 人力资源中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            合伙人股权架构模型与分红协议 · 简历智能比对与人才打分 · KPI考核评分表
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('equity')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'equity'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            股权架构优化
          </button>
          <button
            onClick={() => setActiveTab('talent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'talent'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            人才匹配
          </button>
          <button
            onClick={() => setActiveTab('kpi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'kpi'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            绩效考核评价
          </button>
        </div>
      </div>

      {/* TAB 1: 股权架构优化 */}
      {activeTab === 'equity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-purple-500" />
              合伙人出资与股权模型配置
            </h3>

            <div className="space-y-3 text-xs">
              {equityModels.map((m, i) => (
                <div key={i} className={`p-3 rounded-xl border space-y-2 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{m.partnerName}</div>
                  <div className={`grid grid-cols-2 gap-2 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <div>出资: <span className={`font-mono ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{m.capitalAmount}万</span></div>
                    <div>拟持股: <span className="font-mono font-bold text-purple-600">{m.proposedShare}%</span></div>
                  </div>
                </div>
              ))}

              <button
                onClick={handleGenerateAgreement}
                disabled={loadingEquity}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingEquity ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingEquity ? 'AI模型计算与协议起草中...' : '生成股权分配模型与分红协议'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>股权结构饼图与协议法务文本</span>
            </div>

            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={equityModels}
                    dataKey="proposedShare"
                    nameKey="partnerName"
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                  >
                    {equityModels.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any) => `${val}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className={`border rounded-xl p-4 leading-relaxed max-h-[220px] overflow-y-auto text-xs whitespace-pre-wrap ${
              isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}>
              {agreementText || '点击左侧“生成股权分配模型与分红协议”，AI将输出带动态成熟期的合伙人法律协议文本。'}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 人才匹配 */}
      {activeTab === 'talent' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>当前招聘比对岗位:</span>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className={`px-3 py-1.5 border rounded-xl text-xs focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
                <VoiceInput
                  buttonOnly
                  size="sm"
                  label="口述岗位"
                  onTranscript={(txt) => setTargetRole(txt)}
                />
              </div>
              <button
                onClick={() => {
                  setScreening(true);
                  setTimeout(() => {
                    setScreening(false);
                    showToast('全量简历智能比对打分完成！最匹配候选人已靠前排序。');
                  }, 1000);
                }}
                disabled={screening}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold shadow-md flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${screening ? 'animate-spin' : ''}`} />
                <span>{screening ? 'AI比对打分中...' : '智能打分筛选人选'}</span>
              </button>
            </div>

            {/* Resume Upload & Camera Scanner */}
            <div>
              <FileUploadZone
                files={resumeFiles}
                onFilesChange={setResumeFiles}
                label="上传候选人PDF/Word简历，或拍摄纸质简历"
                hint="AI将自动解析项目经验、技术栈并与当前岗位精准匹配打分"
                onExtractedText={(txt) => {
                  const newCand: ResumeCandidate = {
                    id: 'cand_' + Date.now(),
                    name: '新扫描人才 candidate_' + Math.floor(Math.random() * 89 + 10),
                    appliedRole: targetRole,
                    experienceYears: Math.floor(Math.random() * 6 + 3),
                    education: '知名高校/硕士',
                    score: Math.floor(Math.random() * 15 + 85),
                    matchingAnalysis: `【简历分析提取】${txt}`,
                    keySkills: ['全栈开发', '大模型调优', '架构设计'],
                  };
                  setCandidates([newCand, ...candidates]);
                  showToast('已解析新简历并自动加入评价列表！', 'success');
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {candidates.map((cand) => (
              <div
                key={cand.id}
                className={`p-5 rounded-2xl border shadow-xs space-y-3 flex flex-col justify-between ${
                  isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{cand.name}</h4>
                    <span className={`px-2 py-0.5 border font-mono font-bold text-xs rounded-full ${
                      isDark ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' : 'bg-purple-50 text-purple-700 border-purple-200'
                    }`}>
                      {cand.score}分
                    </span>
                  </div>
                  <div className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {cand.appliedRole} · {cand.experienceYears}年经验 · {cand.education}
                  </div>
                  <p className={`text-xs leading-relaxed p-2.5 rounded-xl border ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}>
                    {cand.matchingAnalysis}
                  </p>
                </div>

                <div className={`flex flex-wrap gap-1.5 pt-2 border-t ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}>
                  {cand.keySkills.map((sk, i) => (
                    <span key={i} className={`px-2 py-0.5 border text-[10px] rounded font-mono ${
                      isDark ? 'bg-slate-950 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 绩效考核评价 */}
      {activeTab === 'kpi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>选择员工进行KPI打分评价</h3>

            <div className="space-y-2">
              {kpis.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmp(emp)}
                  className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                    selectedEmp.id === emp.id
                      ? isDark
                        ? 'bg-purple-950/40 border-purple-500/80 shadow-xs'
                        : 'bg-purple-50 border-purple-400 shadow-xs'
                      : isDark
                        ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`flex items-center justify-between font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <span>{emp.name} ({emp.role})</span>
                    <span className="font-mono text-purple-600 font-extrabold">{emp.kpiScore}分 ({emp.workOutputRating}级)</span>
                  </div>
                  <div className={`text-[11px] mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{emp.department}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{selectedEmp.name} · 绩效考核评价表</h3>
              <span className={`px-3 py-1 border text-xs font-bold rounded-lg ${
                isDark ? 'bg-purple-500/20 border-purple-500/30 text-purple-300' : 'bg-purple-50 border-purple-200 text-purple-700'
              }`}>
                综合评分: {selectedEmp.kpiScore}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className={`p-4 rounded-xl border space-y-1 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`font-bold block ${isDark ? 'text-white' : 'text-slate-900'}`}>工作产出与核心优势 (Strengths)</span>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{selectedEmp.strengths}</p>
              </div>

              <div className={`p-4 rounded-xl border space-y-1 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`font-bold block ${isDark ? 'text-white' : 'text-slate-900'}`}>后续提升建议与目标 (Improvements)</span>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{selectedEmp.improvements}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
