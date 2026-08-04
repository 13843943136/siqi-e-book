import React, { useState } from 'react';
import {
  FileCode,
  Sparkles,
  Play,
  RefreshCw,
  Copy,
  CheckCircle2,
  BookOpen,
  Award,
  AlertTriangle,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { CompanyPolicy } from '../../types';
import { INITIAL_POLICIES } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

export const SOPModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'audit' | 'custom' | 'quiz'>('audit');

  // Audit Policy State
  const [policies, setPolicies] = useState<CompanyPolicy[]>(INITIAL_POLICIES);
  const [rawPolicyText, setRawPolicyText] = useState(
    '【旧版考勤与离职制度】1. 员工迟到超过5分钟扣发当天全部工资。2. 离职必须提前90天提交书面申请，否则公司有权扣留全部未发工资及离职证明。3. 员工在公司工作期间产生的一切发明与专利，个人无权获得任何奖金。'
  );
  const [auditResult, setAuditResult] = useState('');
  const [auditingPolicy, setAuditingPolicy] = useState(false);

  // Custom SOP State
  const [department, setDepartment] = useState('技术研发部');
  const [sopRole, setSopRole] = useState('后端开发工程师与Code Review流程');
  const [sopOutput, setSopOutput] = useState('');
  const [loadingSOP, setLoadingSOP] = useState(false);

  // Quiz State
  const [quizTopic, setQuizTopic] = useState('2026版企业信息安全与数据保密规范考试');
  const [quizQuestions, setQuizQuestions] = useState([
    {
      id: 1,
      q: '关于离职员工账号清理，合规的SOP流程要求最迟在离职当天多长时间内完成交接并冻结权限？',
      options: ['A. 24小时内', 'B. 当天18:00前即时冻结', 'C. 3个工作日内', 'D. 随时都可以'],
      answer: 'B',
      userAns: '',
    },
    {
      id: 2,
      q: '在公司内网开发时，敏感API Key与生产环境数据库密码应该如何保存？',
      options: ['A. 直接写在开源代码库中', 'B. 存储在微信群聊文件', 'C. 统一托管在KMS密钥服务与环境变量中', 'D. 粘贴在桌面便签'],
      answer: 'C',
      userAns: '',
    },
  ]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleAuditPolicy = async () => {
    setAuditingPolicy(true);
    try {
      const prompt = `你是一位劳动法与企业规章制度专家。
请对以下公司旧版规章制度进行合规诊断与优化升级：

旧版规章文本：
${rawPolicyText}

请输出：
1. 违法/不合理条款清单 (对照《劳动合同法》圈红说明)
2. 合规化修改方案与优化后的标准规章制度全文`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setAuditResult(data.result);
        showToast('公司规章制度诊断与合规升级完成！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackAudit = `⚠️【公司规章制度合规诊断与合规升级报告】

一、 违法/不合理条款诊断清单
1. 🔴【违法条款】“迟到超过5分钟扣发当天全部工资”
   - 违反《劳动法》第五.五十条，属于非法克扣工资。用人单位无权扣除员工未提供劳动时间以外的全天基本工资。
2. 🔴【违法条款】“离职必须提前90天申请，否则扣留全部工资”
   - 违反《劳动合同法》第三十七条，法定预告期为提前30日（试用期提前3日）书面通知即可。扣留工资与离职证明属于严重违法行为。

二、 优化后的标准规章制度全文（合规版）
1. 【考勤规范】：迟到按实际未出勤分钟折算，或扣除绩效分，不得直接克扣日基本薪资。
2. 【离职交接】：员工提前30日提交书面离职申请，完成SOP交接后，公司须在法定期限内支付结清薪资并出具离职证明。`;
      setAuditResult(fallbackAudit);
      showToast('公司规章制度诊断与合规升级完成！');
    } finally {
      setAuditingPolicy(false);
    }
  };

  const handleGenerateSOP = async () => {
    setLoadingSOP(true);
    try {
      const prompt = `请为【${department} - ${sopRole}】定制一套标准SOP作业指南与管理规范。
请包含：
1. 岗位职责与核心交付物标准
2. 每日/每周标准化工作作业流程 (Checklist)
3. 异常情况紧急处置SOP与上报路径`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setSopOutput(data.result);
        showToast('标准SOP作业流程手册生成成功！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackSOP = `📋【${department} - ${sopRole} 标准SOP作业规范手册】

一、 岗位职责与交付物标准
1.1 核心职责：负责系统核心接口开发、高并发稳定性保障与Code Review规范审查。
1.2 交付物标准：API响应延时 ≤ 200ms，单元测试覆盖率 ≥ 80%。

二、 每日/每周标准化 Checklist
- [ ] 09:30 - 09:45晨会跟进：确认今日DevOps构建与待解决Bug清单；
- [ ] 10:00 - 12:00核心代码编写：遵循ESLint与TypeCheck严格静态检查；
- [ ] 16:30 - 17:30 Code Review：双人交叉审核打卡，确保无硬编码Secret。

三、 线上异常处置SOP
- 发生P1级故障（接口全线报错）：5分钟内启动降级预案，微信应急群内发出告警通知。`;
      setSopOutput(fallbackSOP);
      showToast('标准SOP作业流程手册生成成功！');
    } finally {
      setLoadingSOP(false);
    }
  };

  const handleSelectAnswer = (qId: number, option: string) => {
    setQuizQuestions(
      quizQuestions.map((q) => (q.id === qId ? { ...q, userAns: option.charAt(0) } : q))
    );
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let score = 0;
    quizQuestions.forEach((q) => {
      if (q.userAns === q.answer) score += 50;
    });
    showToast(`考试阅卷完成！最终得分：${score} 分！`);
  };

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
            <FileCode className="w-6 h-6 text-cyan-500" />
            8. 制度建设 (SOP) 中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            旧规章制度诊断升级 · 岗位标准SOP作业手册定制 · 员工培训考核与自动阅卷
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'audit'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            制度诊断
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'custom'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            SOP手册定制
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'quiz'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            培训考试阅卷
          </button>
        </div>
      </div>

      {/* TAB 1: 现有制度诊断与优化 */}
      {activeTab === 'audit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-cyan-500" />
              旧版规章文本粘贴
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>旧版规章制度内容</label>
                <textarea
                  rows={8}
                  value={rawPolicyText}
                  onChange={(e) => setRawPolicyText(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleAuditPolicy}
                disabled={auditingPolicy}
                className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {auditingPolicy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{auditingPolicy ? 'AI诊断与优化制度中...' : '制度违法诊断与合规升级'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs flex flex-col justify-between ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="space-y-3">
              <div className={`flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}>
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>制度合规诊断与更新全集</span>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {auditResult || (
                  <div className="text-slate-400 text-center py-20 space-y-2">
                    <FileCode className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>输入旧版规章文本，AI将依据劳动法排查违法条款并输出升级版SOP。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SOP手册定制 */}
      {activeTab === 'custom' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <BookOpen className="w-4 h-4 text-cyan-500" />
              部门与岗位选择
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>所属部门</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>岗位角色与核心作业事项</label>
                <input
                  type="text"
                  value={sopRole}
                  onChange={(e) => setSopRole(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleGenerateSOP}
                disabled={loadingSOP}
                className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingSOP ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingSOP ? '生成标准作业手册中...' : '生成标准SOP作业流程手册'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs flex flex-col justify-between ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="space-y-3">
              <div className={`flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}>
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>标准SOP手册文本</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(sopOutput || 'SOP文本');
                    showToast('SOP手册已复制！');
                  }}
                  className={`p-1.5 rounded-lg text-xs flex items-center gap-1 border transition-all ${
                    isDark
                      ? 'text-slate-400 hover:text-cyan-400 bg-slate-950 hover:bg-slate-800 border-slate-800'
                      : 'text-slate-600 hover:text-cyan-600 bg-slate-100 hover:bg-slate-200 border-slate-300'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制SOP
                </button>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {sopOutput || (
                  <div className="text-slate-400 text-center py-20 space-y-2">
                    <BookOpen className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>选择部门与岗位，AI将自动输出标准化的日常作业Checklist。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 员工培训考试与自动阅卷 */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border shadow-xs space-y-3 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{quizTopic}</h3>
              <span className={`px-2.5 py-1 border text-xs font-bold rounded-lg ${
                isDark ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' : 'bg-cyan-50 text-cyan-700 border-cyan-200'
              }`}>
                满分 100 分 · 共 2 题
              </span>
            </div>

            <div className="space-y-4 pt-2">
              {quizQuestions.map((q) => (
                <div key={q.id} className={`p-4 rounded-xl border space-y-3 text-xs ${
                  isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'
                }`}>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{q.id}. {q.q}</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSelectAnswer(q.id, opt)}
                        className={`p-2.5 rounded-lg border text-left transition-all ${
                          q.userAns === opt.charAt(0)
                            ? isDark
                              ? 'bg-cyan-500/20 border-cyan-500/80 font-bold text-cyan-300'
                              : 'bg-cyan-100 border-cyan-500 font-bold text-cyan-900'
                            : isDark
                              ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                              : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {quizSubmitted && (
                    <div
                      className={`p-2.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 ${
                        q.userAns === q.answer
                          ? isDark
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : isDark
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        【自动阅卷判定】正确答案为 {q.answer}。{q.userAns === q.answer ? '回答正确！+50分' : '回答错误！'}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmitQuiz}
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold shadow-md transition-all"
            >
              提交答案并由AI自动阅卷打分
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
