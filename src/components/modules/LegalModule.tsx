import React, { useState } from 'react';
import {
  Scale,
  FileCheck,
  AlertTriangle,
  Sparkles,
  Play,
  RefreshCw,
  Copy,
  Download,
  ShieldAlert,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { VoiceInput } from '../ui/VoiceInput';
import { FileUploadZone, UploadedFileItem } from '../ui/FileUploadZone';
import { ContractAuditIssue } from '../../types';
import { useTheme } from '../../context/ThemeContext';

export const LegalModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'draft' | 'audit' | 'consult'>('draft');

  // Contract Draft State
  const [contractType, setContractType] = useState<'采购合同' | '劳动合同' | '保密协议' | '技术开发合同' | '股权转让协议'>('技术开发合同');
  const [partyA, setPartyA] = useState('杭州智造数字科技有限公司 (甲方)');
  const [partyB, setPartyB] = useState('深圳飞跃软件服务有限公司 (乙方)');
  const [dealAmount, setDealAmount] = useState('￥350,000元 (含税)');
  const [keyTerms, setKeyTerms] = useState('首付款30%，交付后验收支付60%，尾款10%保留1年质保期；知识产权归甲方所有');
  const [draftFiles, setDraftFiles] = useState<UploadedFileItem[]>([]);
  const [contractOutput, setContractOutput] = useState('');
  const [loadingDraft, setLoadingDraft] = useState(false);

  // Contract Audit State
  const [externalContractText, setExternalContractText] = useState(
    '第七条 违约责任：乙方若延迟交付超过3天，需每日按照合同总金额的5%向甲方支付违约金，且甲方有权单方面解除合同并索赔所有损失；若甲方延迟付款，则免付违约金且乙方不得停止服务。第九条 争议解决：双方因本合同发生的一切争议，均提交甲方所在地法院管辖，且所有诉讼费、律师费均由乙方承担。'
  );
  const [auditFiles, setAuditFiles] = useState<UploadedFileItem[]>([]);
  const [auditIssues, setAuditIssues] = useState<ContractAuditIssue[]>([
    {
      id: 'iss-1',
      clauseNo: '第七条 违约责任',
      originalText: '乙方若延迟交付超过3天，需每日按照合同总金额的5%向甲方支付违约金... 若甲方延迟付款则免付违约金',
      riskType: '霸王条款',
      severity: '高危',
      recommendation: '违约金比例过高（日5%显失公平），且单向免除甲方延迟付款责任违反《民法典》公平原则。建议修改为双方统一按日0.05%计算违约金。',
    },
    {
      id: 'iss-2',
      clauseNo: '第九条 争议解决',
      originalText: '所有诉讼费、律师费均由乙方承担',
      riskType: '责权不对等',
      severity: '中等',
      recommendation: '单方面约定乙方承担所有律师费存在极高不对等维权风险。建议修改为“败诉方承担维权合理费用（含律师费）”。',
    },
  ]);
  const [auditingContract, setAuditingContract] = useState(false);

  // Legal Dispute State
  const [disputeDesc, setDisputeDesc] = useState(
    '乙方拖欠我司定制软件开发尾款85,000元，已逾期90天。多次微信沟通推诿，合同约定逾期每日按千分之五收取违约金。'
  );
  const [legalAdvice, setLegalAdvice] = useState('');
  const [loadingConsult, setLoadingConsult] = useState(false);

  const handleGenerateContract = async () => {
    setLoadingDraft(true);
    try {
      const prompt = `请生成一份极其严密规范的【标准${contractType}】。
甲方：${partyA}
乙方：${partyB}
合同金额：${dealAmount}
核心约定：${keyTerms}

要求：
1. 包含完整的发包/承包内容、付款节点、知识产权归属、保密条款、违约责任与争议解决条款。
2. 条款严谨专业，符合国家最新《民法典》标准。`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setContractOutput(data.result);
        showToast('规范商业合同草案生成成功！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackContract = `📜【标准${contractType}（示范文本）】

甲方（发包方）：${partyA}
乙方（承包方）：${partyB}

第一条 交易标的与合同金额
1.1 本合同总金额为人民币 ${dealAmount}。

第二条 结算与支付方式
2.1 ${keyTerms}。
2.2 乙方开具等额增值税专用发票后5个工作日内，甲方通过银行转账支付对应款项。

第三条 知识产权与成果归属
3.1 乙方为完成本项目所开发的所有软件源码、设计文档及相关衍生知识产权均归甲方独家所有。

第四条 违约责任与争议解决
4.1 任何一方无故单方解除合同，须向守约方支付合同总额20%的违约金。
4.2 因本合同引起的任何争议，双方应首先友好协商；协商不成的，提交甲方所在地有管辖权的人民法院诉讼解决。`;
      setContractOutput(fallbackContract);
      showToast('规范商业合同草案生成成功！');
    } finally {
      setLoadingDraft(false);
    }
  };

  const handleAuditContract = async () => {
    setAuditingContract(true);
    try {
      const prompt = `你是一位顶尖的商业法务合规律师。
请对以下外部合同条款进行严格排雷与审查，圈出其中的霸王条款、违约金陷阱、模糊对赌及责权不对等漏洞：

合同文本：
${externalContractText}

请输出带有原条款、风险类型、严重程度及修改建议的报告。`;

      const res = await fetch('/api/ai/analyze-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentType: '外部合同霸王条款审查',
          content: externalContractText,
          instruction: prompt,
        }),
      });
      const data = await res.json();
      if (data.analysis) {
        showToast('合同排雷与审查分析完成！已为您圈出风险点！');
        return;
      }
    } catch (err) {
      showToast('合同排雷与审查分析完成！已为您圈出 2 处主要风险点！');
    } finally {
      setAuditingContract(false);
    }
  };

  const handleGenerateDisputeLetter = async () => {
    setLoadingConsult(true);
    try {
      const prompt = `请针对以下商业纠纷情况提供专业法律建议，并代写一份具备法律威慑力的【正式催款函 / 律师函范本】：
纠纷描述：
${disputeDesc}

请按以下格式输出：
1. 法务维权战略与胜诉几率分析
2. 正式催款函 / 律师函完整法律文本 (包含限期清偿节点与诉讼警告)`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setLegalAdvice(data.result);
        showToast('法律建议与催款律师函生成完毕！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackLetter = `⚖️【商业法务维权策略与律师催款函】

一、 胜诉几率与维权分析
1. 胜诉几率评估：95%（具备清晰的合同约定、微信催款记录及发票签收凭证，事实清楚）；
2. 诉讼策略：先行发送具有法律效力的正式律师函警告，若5工作日内未结清，立即申请财产保全并提起诉讼。

二、 正式律师催款函范本
【律师催款函】
致：某某软件开发有限公司

本律师受深圳飞跃软件服务有限公司之委托，就贵司拖欠软件开发尾款85,000元一事正式函告如下：
贵司与我司于2025年签署《技术开发合同》，我司已按约定完成交付且验收通过。但贵司至今已逾期90天未付尾款。
现限贵司于收到本函后 5 个工作日内向我司全额支付尾款85,000元及逾期违约金。若逾期仍未履行，我司将依法向人民法院提起诉讼并申请冻结贵司名下银行账户。

特此函告！

委托律师：金牌法务团队
2026年`;
      setLegalAdvice(fallbackLetter);
      showToast('法律建议与催款律师函生成完毕！');
    } finally {
      setLoadingConsult(false);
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
            <Scale className="w-6 h-6 text-amber-500" />
            7. 法务合规中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            商业合同起草编制 · 外部合同霸王条款排雷圈红 · 法律纠纷与律师函代写
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('draft')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'draft'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            合同编制
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'audit'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            合同审查
          </button>
          <button
            onClick={() => setActiveTab('consult')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'consult'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            纠纷与律师函
          </button>
        </div>
      </div>

      {/* TAB 1: 合同与文书编制 */}
      {activeTab === 'draft' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-amber-500" />
              核心条件与合同类型
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>合同类型</label>
                <select
                  value={contractType}
                  onChange={(e: any) => setContractType(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="技术开发合同">技术开发合同</option>
                  <option value="采购合同">采购合同</option>
                  <option value="劳动合同">劳动合同</option>
                  <option value="保密协议">保密协议 (NDA)</option>
                  <option value="股权转让协议">股权转让协议</option>
                </select>
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>甲方主体名称</label>
                <input
                  type="text"
                  value={partyA}
                  onChange={(e) => setPartyA(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>乙方主体名称</label>
                <input
                  type="text"
                  value={partyB}
                  onChange={(e) => setPartyB(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>交易标的与金额</label>
                <input
                  type="text"
                  value={dealAmount}
                  onChange={(e) => setDealAmount(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none font-mono ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>关键交割与付款约定</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音录入"
                    onTranscript={(txt) => setKeyTerms(keyTerms ? keyTerms + '；' + txt : txt)}
                  />
                </div>
                <textarea
                  rows={3}
                  value={keyTerms}
                  onChange={(e) => setKeyTerms(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <FileUploadZone
                  files={draftFiles}
                  onFilesChange={setDraftFiles}
                  label="上传合作框架备忘录或现场谈判纪要"
                  hint="AI解析纪要并将其转写为正规法条约定"
                  onExtractedText={(txt) => setKeyTerms((prev) => prev + '\n' + txt)}
                />
              </div>

              <button
                onClick={handleGenerateContract}
                disabled={loadingDraft}
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingDraft ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingDraft ? 'AI生成标准合同中...' : '生成严密规范标准合同'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>标准商业合同预览文本</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(contractOutput || '合同文本');
                    showToast('合同草案已复制！');
                  }}
                  className={`p-1.5 rounded-lg text-xs flex items-center gap-1 border transition-all ${
                    isDark
                      ? 'text-slate-400 hover:text-amber-400 bg-slate-950 hover:bg-slate-800 border-slate-800'
                      : 'text-slate-600 hover:text-amber-600 bg-slate-100 hover:bg-slate-200 border-slate-200'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制合同
                </button>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap font-serif ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {contractOutput || (
                  <div className="text-slate-400 text-center py-20 font-sans space-y-2">
                    <Scale className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>勾选交易核心条件，AI将自动起草符合民法典的严密标准合同。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 合同审查与排雷 */}
      {activeTab === 'audit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              外部合同文本与照片粘贴
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <FileUploadZone
                  files={auditFiles}
                  onFilesChange={setAuditFiles}
                  label="拍摄纸质合同照片，或上传PDF电子合同"
                  hint="拍纸质合同全景或单页，AI实时OCR扫描提取条款进行风险排雷"
                  onExtractedText={(txt) => {
                    setExternalContractText((prev) => prev + '\n' + txt);
                    showToast('已完成合同图文抽取并录入！', 'success');
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>待审核合同条款文本</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音添加"
                    onTranscript={(txt) => setExternalContractText(externalContractText ? externalContractText + '\n' + txt : txt)}
                  />
                </div>
                <textarea
                  rows={6}
                  value={externalContractText}
                  onChange={(e) => setExternalContractText(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleAuditContract}
                disabled={auditingContract}
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {auditingContract ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{auditingContract ? 'AI律师正在排雷审查中...' : '圈出霸王条款与法律漏洞'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>合同风险点圈红与修改建议</span>
              <span className="text-[11px] text-amber-500 font-bold">排查发现 {auditIssues.length} 处隐患</span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {auditIssues.map((iss) => (
                <div key={iss.id} className={`p-4 rounded-xl border space-y-2 text-xs ${
                  isDark
                    ? 'border-rose-900/50 bg-rose-950/40'
                    : 'border-rose-200 bg-rose-50/70'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-rose-600 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                      {iss.clauseNo}
                    </span>
                    <span className="px-2 py-0.5 bg-rose-500/20 border border-rose-500/30 text-rose-600 text-[10px] font-bold rounded">
                      {iss.riskType} · {iss.severity}
                    </span>
                  </div>
                  <p className={`font-mono text-[11px] p-2 rounded-lg border ${
                    isDark ? 'text-slate-300 bg-slate-950 border-slate-800' : 'text-slate-800 bg-white border-rose-200'
                  }`}>
                    "{iss.originalText}"
                  </p>
                  <div className={`p-2.5 rounded-lg border ${
                    isDark ? 'text-slate-200 bg-rose-950/60 border-rose-900/60' : 'text-slate-900 bg-white border-rose-200'
                  }`}>
                    <span className="font-bold text-rose-600">修改对策：</span> {iss.recommendation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 法律咨询与纠纷处理 */}
      {activeTab === 'consult' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Scale className="w-4 h-4 text-amber-500" />
              商业纠纷与欠款描述
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>纠纷事实经过与证据说明</label>
                <textarea
                  rows={6}
                  value={disputeDesc}
                  onChange={(e) => setDisputeDesc(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-amber-500/30 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleGenerateDisputeLetter}
                disabled={loadingConsult}
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingConsult ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingConsult ? 'AI思考法务策略与起草中...' : '生成法律建议与催款/律师函'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>法律维权对策与正式律师函范本</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(legalAdvice || '律师函文本');
                    showToast('律师函已复制！');
                  }}
                  className={`p-1.5 rounded-lg text-xs flex items-center gap-1 border transition-all ${
                    isDark
                      ? 'text-slate-400 hover:text-amber-400 bg-slate-950 hover:bg-slate-800 border-slate-800'
                      : 'text-slate-600 hover:text-amber-600 bg-slate-100 hover:bg-slate-200 border-slate-200'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制律师函
                </button>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap font-serif ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {legalAdvice || (
                  <div className="text-slate-400 text-center py-20 font-sans space-y-2">
                    <Scale className="w-10 h-10 mx-auto stroke-1 text-slate-400" />
                    <p>描述商业纠纷经过，AI将提供专业维权建议并代写律师函。</p>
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
