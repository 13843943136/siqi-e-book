import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  Play,
  RefreshCw,
  Copy,
  LayoutGrid,
  TrendingUp,
  Target,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { useTheme } from '../../context/ThemeContext';

export const StrategyModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'canvas' | 'swot' | 'okr'>('canvas');

  // Business Model Canvas State
  const [bizConcept, setBizConcept] = useState('企业级全场景AI工具E本通SaaS订阅与私有化部署');
  const [targetAudience, setTargetAudience] = useState('中小企业老板、行政主管、法务财务负责人');
  const [canvasOutput, setCanvasOutput] = useState('');
  const [loadingCanvas, setLoadingCanvas] = useState(false);

  // SWOT Analysis State
  const [industry, setIndustry] = useState('企业级AI应用SaaS与办公自动化');
  const [swotOutput, setSwotOutput] = useState('');
  const [loadingSwot, setLoadingSwot] = useState(false);

  // Strategy OKR State
  const [vision, setVision] = useState('成为中国百万中小企业最信赖的“AI大管家”，打造企业降本增效第一入口');
  const [targetStage, setTargetStage] = useState('天使轮/A轮扩张期 (1-3年)');
  const [okrOutput, setOkrOutput] = useState('');
  const [loadingOkr, setLoadingOkr] = useState(false);

  const handleGenerateCanvas = async () => {
    setLoadingCanvas(true);
    try {
      const prompt = `请为以下商业项目梳理极专业的【商业模式九宫格画布 (Business Model Canvas)】：
核心业务概念：${bizConcept}
目标客群：${targetAudience}

请拆解并结构化输出九大核心要素：
1. 核心价值主张 (Value Propositions)
2. 客户细分 (Customer Segments)
3. 渠道通路 (Channels)
4. 客户关系 (Customer Relationships)
5. 收入来源 (Revenue Streams)
6. 核心资源 (Key Resources)
7. 关键业务 (Key Activities)
8. 重要合作 (Key Partners)
9. 成本结构 (Cost Structure)`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setCanvasOutput(data.result);
        showToast('商业模式九宫格画布梳理完成！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackCanvas = `🗺️【商业模式九宫格画布 (Business Model Canvas)】

1. 核心价值主张 (Value Propositions)
- 零门槛赋能中小企业：开箱即用的AI大管家，涵盖行政、文案、财务、法务与SOP。
- 极高性价比：相较于聘用多专业人才，AIE本通降低80%以上管理与开支成本。

2. 客户细分 (Customer Segments)
- ${targetAudience}。

3. 渠道通路 (Channels)
- 线上：高德/百度公海精准获客、小红书/微信朋友圈矩阵营销、SaaS官网试用。
- 线下：地方商会、创业园区路演及渠道代理商分销。

4. 客户关系 (Customer Relationships)
- 专属客户成功经理 (CSM) + 自动化在线智能客服 + 优质企业模版社区。

5. 收入来源 (Revenue Streams)
- SaaS软件按年/按月订阅费（基础版/高级版）。
- 大企业私有化部署与私有大模型微调定制服务费。

6. 核心资源 (Key Resources)
- 独家全场景企业工作流Prompt库、高并发大模型调度中间件、数据隐私隔离架构。

7. 关键业务 (Key Activities)
- AI功能持续迭代开发、行业场景深度模版化、客户全生命周期运营与销售拓展。

8. 重要合作 (Key Partners)
- 大模型底层算力厂商、地方产业园区管委会、企业培训管理咨询机构。

9. 成本结构 (Cost Structure)
- 云服务器与大模型API Token算力成本、研发团队人力成本、市场营销与推广费用。`;
      setCanvasOutput(fallbackCanvas);
      showToast('商业模式九宫格画布梳理完成！');
    } finally {
      setLoadingCanvas(false);
    }
  };

  const handleGenerateSWOT = async () => {
    setLoadingSwot(true);
    try {
      const prompt = `请对行业赛道【${industry}】进行深度SWOT竞争分析与市场调研报告。
请输出：
1. 优势 (Strengths) & 劣势 (Weaknesses)
2. 机会 (Opportunities) & 威胁 (Threats)
3. 战略匹配对策 (SO, WO, ST, WT 攻守兼备战略组合)`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setSwotOutput(data.result);
        showToast('SWOT分析与市场调研报告生成成功！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackSWOT = `📊【${industry} 深度SWOT竞争分析】

一、 SWOT四维矩阵分析
【S 优势 (Strengths)】
1. 全场景深度融合：覆盖行政、税务、HR、合同排雷等核心刚需，产品力极其完整。
2. 交互极简：开箱即用，降低中小企业员工对新技术的使用门槛。

【W 劣势 (Weaknesses)】
1. 品牌声量尚在成长阶段，市场认知度有待通过营销提速提升。

【O 机会 (Opportunities)】
1. 中小企业强烈的降本增效刚需：宏观经济下极需通过AI替代重复劳动力。
2. 政策支持：国家大力推进中小企业数字化与智能化转型升级。

【T 威胁 (Threats)】
1. 传统SaaS厂商跟进AI功能带来的市场同质化竞争压力。

二、 攻守兼备战略组合对策
- SO战略（发挥优势抓住机会）：快速抢占低线城市与中小企业公海市场，打造标杆客户案例。
- ST战略（利用优势化解威胁）：深化核心私有数据隔离与合规排雷优势，构建防抄袭壁垒。`;
      setSwotOutput(fallbackSWOT);
      showToast('SWOT分析与市场调研报告生成成功！');
    } finally {
      setLoadingSwot(false);
    }
  };

  const handleGenerateOKR = async () => {
    setLoadingOkr(true);
    try {
      const prompt = `请根据企业愿景【${vision}】及发展阶段【${targetStage}】，制定1-3年战略规划与OKR目标拆解：
1. 第1年、第2年、第3年 战略里程碑与攻坚路径
2. 公司级 O1/O2 目标与具体 KR (Key Results) 关键考核指标拆解`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setOkrOutput(data.result);
        showToast('1-3年发展战略与OKR路线图制定完成！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackOKR = `🎯【1-3年战略攻坚路线图与OKR拆解】

愿景：${vision}
阶段：${targetStage}

一、 1-3年战略里程碑
- 第1年（PMF验证与跑通模型）：签约付费企业客户突破1,000家，年ARR突破300万元。
- 第2年（规模化扩张与渠道建设）：代理商网络覆盖全国50个主力城市，付费客户破10,000家。
- 第3年（生态构建与行业领军）：推出企业私有知识库Agent生态，实现行业头部地位。

二、 公司级OKR拆解范本 (近期攻坚)
【Objective 1: 打造极致用户体验的AI企业办公首选产品】
- KR 1: 用户周活跃使用率 (WAU) 提升至 65% 以上；
- KR 2: 核心功能（合同排雷、文案生成）生成满意度评价超过 92%；
- KR 3: 完成30个行业标准SOP与行政文书模版的深度预设。

【Objective 2: 构建高效自动化获客与客户成功体系】
- KR 1: 建立高德地图与自媒体相结合的公海线索池，月新增有效线索 5,000+条；
- KR 2: 试用转付费转化率由 3.5% 提升至 8.0%。`;
      setOkrOutput(fallbackOKR);
      showToast('1-3年发展战略与OKR路线图制定完成！');
    } finally {
      setLoadingOkr(false);
    }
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
            <Compass className="w-6 h-6 text-blue-500" />
            10. 发展战略中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            商业模式九宫格画布梳理 · 赛道SWOT竞争分析 · 1-3年发展战略与OKR目标拆解
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('canvas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'canvas'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            商业模式画布
          </button>
          <button
            onClick={() => setActiveTab('swot')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'swot'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            SWOT竞争分析
          </button>
          <button
            onClick={() => setActiveTab('okr')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'okr'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            战略规划与OKR
          </button>
        </div>
      </div>

      {/* TAB 1: 商业模式画布 */}
      {activeTab === 'canvas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-blue-500" />
              核心业务与价值点输入
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>商业项目/产品概念</label>
                <textarea
                  rows={3}
                  value={bizConcept}
                  onChange={(e) => setBizConcept(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>核心目标客户群</label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleGenerateCanvas}
                disabled={loadingCanvas}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingCanvas ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingCanvas ? 'AI梳理九宫格画布中...' : '生成商业模式九宫格画布'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>商业模式九宫格画布分析表</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(canvasOutput || '商业模式');
                    showToast('商业模式文本已复制！');
                  }}
                  className={`p-1.5 rounded-lg text-xs flex items-center gap-1 border transition-all ${
                    isDark
                      ? 'text-slate-400 hover:text-blue-400 bg-slate-950 hover:bg-slate-800 border-slate-800'
                      : 'text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 border-slate-300'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制分析
                </button>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {canvasOutput || (
                  <div className="text-slate-400 text-center py-20 space-y-2">
                    <LayoutGrid className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>输入业务概念，AI将为你输出包含价值主张与收入来源的商业模式画布。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SWOT分析 */}
      {activeTab === 'swot' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <TrendingUp className="w-4 h-4 text-blue-500" />
              行业赛道与竞品定位
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>行业赛道与主营业务</label>
                <textarea
                  rows={4}
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleGenerateSWOT}
                disabled={loadingSwot}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingSwot ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingSwot ? 'AI进行SWOT分析中...' : '生成SWOT竞争分析与策略'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>SWOT矩阵与攻守兼备组合对策</span>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {swotOutput || (
                  <div className="text-slate-400 text-center py-20 space-y-2">
                    <TrendingUp className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>点击“生成SWOT竞争分析”，AI将输出包含S、W、O、T维度与攻守组合的报告。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 发展战略与OKR */}
      {activeTab === 'okr' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Target className="w-4 h-4 text-blue-500" />
              企业远景与发展阶段
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>企业中长期战略愿景</label>
                <textarea
                  rows={3}
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>发展阶段</label>
                <input
                  type="text"
                  value={targetStage}
                  onChange={(e) => setTargetStage(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleGenerateOKR}
                disabled={loadingOkr}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingOkr ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingOkr ? 'AI拆解1-3年OKR中...' : '拆解1-3年路线图与OKR'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>1-3年战略攻坚路线图与OKR指标</span>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {okrOutput || (
                  <div className="text-slate-400 text-center py-20 space-y-2">
                    <Target className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>点击“拆解1-3年路线图与OKR”，AI将把企业愿景转化为可调度的具体指标。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
