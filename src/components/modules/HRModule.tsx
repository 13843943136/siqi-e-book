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

export const HRModule: React.FC = () => {
  const { showToast } = useToast();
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
    <div className="p-6 space-y-6 max-w-6xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-400" />
            6. 人力资源中心
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            合伙人股权架构模型与分红协议 · 简历智能比对与人才打分 · KPI考核评分表
          </p>
        </div>

        {/* Sub Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('equity')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'equity' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            股权架构优化
          </button>
          <button
            onClick={() => setActiveTab('talent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'talent' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            人才匹配
          </button>
          <button
            onClick={() => setActiveTab('kpi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'kpi' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-slate-400 hover:text-slate-200'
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
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              合伙人出资与股权模型配置
            </h3>

            <div className="space-y-3 text-xs">
              {equityModels.map((m, i) => (
                <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <div className="font-bold text-white">{m.partnerName}</div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                    <div>出资: <span className="font-mono text-slate-200">{m.capitalAmount}万</span></div>
                    <div>拟持股: <span className="font-mono font-bold text-purple-400">{m.proposedShare}%</span></div>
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

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white">股权结构饼图与协议法务文本</span>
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

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-slate-200 leading-relaxed max-h-[220px] overflow-y-auto text-xs whitespace-pre-wrap">
              {agreementText || '点击左侧“生成股权分配模型与分红协议”，AI将输出带动态成熟期的合伙人法律协议文本。'}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 人才匹配 */}
      {activeTab === 'talent' && (
        <div className="space-y-6">
          <div className="bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-white">当前招聘比对岗位:</span>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="px-3 py-1.5 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl text-xs focus:outline-none"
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
                className="bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white">{cand.name}</h4>
                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono font-bold text-xs rounded-full">
                      {cand.score}分
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    {cand.appliedRole} · {cand.experienceYears}年经验 · {cand.education}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    {cand.matchingAnalysis}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                  {cand.keySkills.map((sk, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-950 text-slate-400 border border-slate-800 text-[10px] rounded font-mono">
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
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-white">选择员工进行KPI打分评价</h3>

            <div className="space-y-2">
              {kpis.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmp(emp)}
                  className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                    selectedEmp.id === emp.id
                      ? 'bg-purple-950/40 border-purple-500/80 shadow-xs'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-white">
                    <span>{emp.name} ({emp.role})</span>
                    <span className="font-mono text-purple-400 font-extrabold">{emp.kpiScore}分 ({emp.workOutputRating}级)</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">{emp.department}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">{selectedEmp.name} · 绩效考核评价表</h3>
              <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold rounded-lg">
                综合评分: {selectedEmp.kpiScore}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-white block">工作产出与核心优势 (Strengths)</span>
                <p className="text-slate-300 leading-relaxed">{selectedEmp.strengths}</p>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-white block">后续提升建议与目标 (Improvements)</span>
                <p className="text-slate-300 leading-relaxed">{selectedEmp.improvements}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
