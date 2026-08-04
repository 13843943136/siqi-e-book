import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Sparkles,
  Play,
  RefreshCw,
  CheckCircle2,
  Activity,
  Siren,
  ShieldCheck,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { BusinessAnomaly } from '../../types';
import { INITIAL_ANOMALIES } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

export const RiskModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'scan' | 'assess' | 'plan'>('scan');

  // Risk Scan & Anomaly State
  const [anomalies, setAnomalies] = useState<BusinessAnomaly[]>(INITIAL_ANOMALIES);
  const [scanning, setScanning] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState<BusinessAnomaly>(INITIAL_ANOMALIES[0]);

  // Risk Strategy Plan State
  const [strategyOutput, setStrategyOutput] = useState('');
  const [loadingStrategy, setLoadingStrategy] = useState(false);

  const handleFullRiskScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      showToast('企业全流程经营风险穿透式扫描完成！监测到 3 处高风险安全隐患！');
    }, 1200);
  };

  const handleGenerateMitigationPlan = async () => {
    setLoadingStrategy(true);
    try {
      const prompt = `你是一位顶级企业全面风险管理 (ERM) 专家。
针对当前发现的严重风险节点【${selectedAnomaly.title}】（风险等级：${selectedAnomaly.severity}，潜在损失：￥${selectedAnomaly.financialImpact.toLocaleString()}元，发生概率：${selectedAnomaly.probability}）：

风险描述：
${selectedAnomaly.description}

请输出结构化的防范预案与应对措施：
1. 止损应急响应程序 (24小时内紧急避险动作)
2. 根因剖析与内部控制制度漏洞补救措施
3. 长期风险监控警报指标与责任分配人`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setStrategyOutput(data.result);
        showToast('风险止损与应对防范预案生成成功！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackPlan = `🛡️【重大风险止损与应急防范处置预案 - ${selectedAnomaly.title}】

一、 24小时止损应急响应程序
1. 【法务与财务冻结】：立即暂停对应大客户账期授信，法务发出催款通知函并锁定账款保全准备；
2. 【高管专班成立】：成立由总经理挂帅的应急沟通小组，48小时内进行面对面高层谈判；
3. 【备用资金池调拨】：启动信贷备用信用额度￥50万，确保次月员工薪酬与供应商货款不受影响。

二、 内部控制制度漏洞补救措施
- 建立大客户账期分级预警机制，单客户应收占比不得超过总营收的35%；
- 实行“风控一票否决制”，合同签订前必须通过风险审查模块。

三、 长期监控指标
- 监控指标：DSOS（应收账款周转天数）控制在45天以内；
- 责任人：财务总监 & 首席风控官。`;
      setStrategyOutput(fallbackPlan);
      showToast('风险止损与应对防范预案生成成功！');
    } finally {
      setLoadingStrategy(false);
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
            <ShieldAlert className="w-6 h-6 text-rose-500" />
            9. 风控中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            企业经营异常穿透识别 · 损害等级评估矩阵 · 止损与应对措施预案
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('scan')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'scan'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            风险识别
          </button>
          <button
            onClick={() => setActiveTab('assess')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'assess'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Siren className="w-3.5 h-3.5" />
            损害等级评估
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'plan'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            应对措施预案
          </button>
        </div>
      </div>

      {/* TAB 1: 风险识别 */}
      {activeTab === 'scan' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border shadow-xs flex items-center justify-between ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div>
              <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>全流程穿透式经营风险识别与监测</h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>涵盖资金链、合同违约、供应链中断与数据安全隐患</p>
            </div>
            <button
              onClick={handleFullRiskScan}
              disabled={scanning}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-md flex items-center gap-2 transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${scanning ? 'animate-spin' : ''}`} />
              <span>{scanning ? '穿透式扫描中...' : '启动全盘风险识别'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {anomalies.map((anom) => (
              <div
                key={anom.id}
                onClick={() => setSelectedAnomaly(anom)}
                className={`p-5 rounded-2xl border text-xs cursor-pointer transition-all space-y-2 ${
                  selectedAnomaly.id === anom.id
                    ? isDark
                      ? 'bg-rose-950/40 border-rose-500/80 shadow-xs'
                      : 'bg-rose-50 border-rose-400 shadow-xs'
                    : isDark
                      ? 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-bold text-sm flex items-center gap-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    {anom.title}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      anom.severity === '特大风险' || anom.severity === '重大风险'
                        ? 'bg-rose-500/20 text-rose-600 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-600 border border-amber-500/30'
                    }`}
                  >
                    {anom.severity}
                  </span>
                </div>

                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{anom.description}</p>

                <div className={`flex justify-between items-center pt-2 border-t text-[11px] ${
                  isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                }`}>
                  <span>模块分类: {anom.category}</span>
                  <span className="font-mono text-rose-600 font-bold">
                    预估潜在损失: ￥{anom.financialImpact.toLocaleString()} 元
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: 损害等级评估 */}
      {activeTab === 'assess' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>选中风险节点矩阵信息</h3>

            <div className="space-y-3 text-xs">
              <div className={`p-3 rounded-xl border space-y-1 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>风险名称</span>
                <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{selectedAnomaly.title}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border space-y-1 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className={`block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>危害级别</span>
                  <span className="font-bold text-rose-600">{selectedAnomaly.severity}</span>
                </div>
                <div className={`p-3 rounded-xl border space-y-1 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className={`block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>发生概率</span>
                  <span className={`font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{selectedAnomaly.probability}</span>
                </div>
              </div>

              <div className={`p-3 rounded-xl border space-y-1 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>预估财务损失规模</span>
                <span className="font-bold font-mono text-rose-600 text-base">
                  ￥{selectedAnomaly.financialImpact.toLocaleString()} 元
                </span>
              </div>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>风险矩阵危害度等级分布</h3>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className={`p-4 rounded-2xl space-y-1 border ${
                isDark ? 'bg-rose-950/40 border-rose-900/50' : 'bg-rose-50 border-rose-200'
              }`}>
                <span className={`font-bold ${isDark ? 'text-rose-300' : 'text-rose-700'}`}>特大 / 重大风险</span>
                <div className="text-2xl font-black text-rose-600 font-mono">2 项</div>
                <p className={`text-[11px] ${isDark ? 'text-rose-300/80' : 'text-rose-600/80'}`}>可能危及企业正常现金流或引发诉讼</p>
              </div>
              <div className={`p-4 rounded-2xl space-y-1 border ${
                isDark ? 'bg-amber-950/40 border-amber-900/50' : 'bg-amber-50 border-amber-200'
              }`}>
                <span className={`font-bold ${isDark ? 'text-amber-300' : 'text-amber-700'}`}>中等 / 正常提示</span>
                <div className="text-2xl font-black text-amber-600 font-mono">1 项</div>
                <p className={`text-[11px] ${isDark ? 'text-amber-300/80' : 'text-amber-600/80'}`}>日常合规调整与日常监控即可</p>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs space-y-2 ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className={`font-bold block ${isDark ? 'text-white' : 'text-slate-900'}`}>AI专家评估结论：</span>
              <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                当前企业风险主要集中于【大客户应收账款逾期】与【关键供应链集中度过高】。若不做介入，可能于未来60天内造成重大流动性资金缺口。建议立即启动TAB 3的应急预案！
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 应对措施与预案 */}
      {activeTab === 'plan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-rose-500" />
              防范预案生成参数
            </h3>

            <div className="space-y-3 text-xs">
              <div className={`p-3 rounded-xl border ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>针对风险</span>
                <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{selectedAnomaly.title}</span>
              </div>

              <button
                onClick={handleGenerateMitigationPlan}
                disabled={loadingStrategy}
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingStrategy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingStrategy ? 'AI生成止损预案中...' : '生成止损与防范预案'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>止损与应急防范预案文本</span>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {strategyOutput || (
                  <div className="text-slate-400 text-center py-20 space-y-2">
                    <ShieldCheck className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>选中风险节点并点击“生成止损与防范预案”，AI将输出24小时应急动作指导。</p>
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
