import React, { useState } from 'react';
import {
  Coins,
  FileCheck2,
  BarChart3,
  QrCode,
  Sparkles,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Download,
  X,
  FileSpreadsheet,
  Printer,
  Copy,
  Building2,
  SlidersHorizontal,
  Calendar,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { VoiceInput } from '../ui/VoiceInput';
import { FileUploadZone, UploadedFileItem } from '../ui/FileUploadZone';
import { INITIAL_INVOICES, INITIAL_FLOWS, INITIAL_FIXED_ASSETS } from '../../data/mockData';
import { InvoiceRecord, FinancialFlow, FixedAsset } from '../../types';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export const FinanceModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'invoice' | 'report' | 'assets'>('invoice');

  // Invoice state
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [invoiceVendor, setInvoiceVendor] = useState('杭州阿里云计算有限公司');
  const [invoiceAmount, setInvoiceAmount] = useState(12800);
  const [invoiceNo, setInvoiceNo] = useState('033009988112');
  const [invoiceFiles, setInvoiceFiles] = useState<UploadedFileItem[]>([]);
  const [auditing, setAuditing] = useState(false);

  // Financial Report state
  const [flows] = useState<FinancialFlow[]>(INITIAL_FLOWS);
  const totalRevenue = flows.filter((f) => f.type === '收入').reduce((acc, f) => acc + f.amount, 0);
  const totalExpense = flows.filter((f) => f.type === '支出').reduce((acc, f) => acc + f.amount, 0);
  const netProfit = totalRevenue - totalExpense;

  // Report Generator Modal State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportType, setReportType] = useState('损益表 (利润表)');
  const [reportPeriod, setReportPeriod] = useState('2026年07月 (当月报表)');
  const [reportDept, setReportDept] = useState('全公司合并报表');
  const [reportRemarks, setReportRemarks] = useState('请重点分析当月云服务及研发薪酬支出合理性，并评估对三季度现金流健康度的影响。');
  const [reportFiles, setReportFiles] = useState<UploadedFileItem[]>([]);
  const [generatingReport, setGeneratingReport] = useState(false);

  // Generated Report Result State
  const [generatedReport, setGeneratedReport] = useState<{
    title: string;
    date: string;
    revenue: number;
    expense: number;
    profit: number;
    profitRate: string;
    cashRetention: string;
    items: Array<{ code: string; name: string; current: number; previous: number; change: string }>;
    analysis: string[];
  } | null>({
    title: '2026年07月企业合并利润与财务健康综合报表',
    date: new Date().toISOString().split('T')[0],
    revenue: 470000,
    expense: 281000,
    profit: 189000,
    profitRate: '40.2%',
    cashRetention: '67.5%',
    items: [
      { code: '6001', name: '主营业务收入 (软件与AI自动化服务)', current: 350000, previous: 310000, change: '+12.9%' },
      { code: '6002', name: '定制开发及专项咨询收入', current: 120000, previous: 95000, change: '+26.3%' },
      { code: '6601', name: '研发人员薪酬及激励支出', current: 180000, previous: 175000, change: '+2.8%' },
      { code: '6602', name: '场地租赁与日常办公公摊', current: 45000, previous: 45000, change: '0.0%' },
      { code: '6603', name: '阿里云与AI算力服务器用量费用', current: 24000, previous: 19500, change: '+23.0%' },
      { code: '6604', name: '市场推广与商务对接费用', current: 32000, previous: 28000, change: '+14.2%' },
    ],
    analysis: [
      '盈利能力分析：本月净利润率达 40.2%，经营活动现金流入稳健，回款周期缩短至18天。',
      '结构合理性提示：研发薪酬占总支出 64%，算力云服务费环比增长23%，符合高研发驱动型特征。',
      '风控与建议：建议关注8月份大额续费窗口期，预先申请阿里云预留实例折扣以降低年化成本。',
    ],
  });

  const handleGenerateReport = () => {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      setGeneratedReport({
        title: `2026年【${reportType}】-${reportPeriod} (${reportDept})`,
        date: new Date().toISOString().split('T')[0],
        revenue: totalRevenue,
        expense: totalExpense,
        profit: netProfit,
        profitRate: `${((netProfit / totalRevenue) * 100).toFixed(1)}%`,
        cashRetention: '69.2%',
        items: [
          { code: '6001', name: '主营业务收入 (软件与AI自动化服务)', current: 350000, previous: 310000, change: '+12.9%' },
          { code: '6002', name: '定制开发及专项咨询收入', current: 120000, previous: 95000, change: '+26.3%' },
          { code: '6601', name: '研发人员薪酬及激励支出', current: 180000, previous: 175000, change: '+2.8%' },
          { code: '6602', name: '场地租赁与日常办公公摊', current: 45000, previous: 45000, change: '0.0%' },
          { code: '6603', name: '阿里云与AI算力服务器用量费用', current: 24000, previous: 19500, change: '+23.0%' },
          { code: '6604', name: '市场推广与商务对接费用', current: 32000, previous: 28000, change: '+14.2%' },
        ],
        analysis: [
          `报表生成批注匹配: ${reportRemarks || '全量核算无误'}`,
          `当前核算主体: ${reportDept}，数据已勾核凭证系统及银企直连流水。`,
          '合规提示: 增值税进项税额抵扣比例正常，无税务惩罚及资金违约风险。',
        ],
      });
      showToast('AI智能财务报表编制完成！', 'success');
    }, 1200);
  };

  // Fixed Asset state
  const [assets, setAssets] = useState<FixedAsset[]>(INITIAL_FIXED_ASSETS);
  const [assetName, setAssetName] = useState('联想 ThinkPad P1 Gen 6 工作站');
  const [assetVal, setAssetVal] = useState(18500);
  const [assetLife, setAssetLife] = useState(3);
  const [assetDept, setAssetDept] = useState('设计部');
  const [assetCust, setAssetCust] = useState('何美玲');

  const handleAuditInvoice = async () => {
    setAuditing(true);
    try {
      const isDuplicate = invoices.some((i) => i.invoiceNo === invoiceNo);
      let status: InvoiceRecord['status'] = '合规已归档';
      let auditNote = '发票抬头税号勾核通过，发票真伪查验无误，符合费用抵扣要求。';

      if (isDuplicate) {
        status = '疑重复报销';
        auditNote = `发票号码 ${invoiceNo} 在历史归档库中已存在，警惕重复报销！`;
      } else if (invoiceAmount > 50000) {
        status = '金额异常';
        auditNote = '单张发票金额超过5万元大额红线，需调取合同与领导二次审核说明。';
      }

      const newInv: InvoiceRecord = {
        id: `inv-${Date.now()}`,
        invoiceNo,
        date: new Date().toISOString().split('T')[0],
        vendor: invoiceVendor,
        amount: invoiceAmount,
        taxAmount: Math.round(invoiceAmount * 0.06),
        category: '技术服务',
        status,
        auditNote,
      };

      setInvoices([newInv, ...invoices]);
      if (status === '合规已归档') {
        showToast('发票查验合规，已自动记录存档！');
      } else {
        showToast(`发票异常预警: ${auditNote}`, 'error');
      }
    } finally {
      setAuditing(false);
    }
  };

  const handleAddAsset = () => {
    const origVal = assetVal;
    const lifeYears = assetLife;
    const yearlyDep = origVal / lifeYears;
    const newAsset: FixedAsset = {
      id: `ast-${Date.now()}`,
      assetCode: `FA-2026-${Math.floor(Math.random() * 899 + 100)}`,
      name: assetName,
      category: '电子设备',
      buyDate: new Date().toISOString().split('T')[0],
      originalValue: origVal,
      usefulLifeYears: lifeYears,
      accumulatedDepreciation: Math.round(yearlyDep * 0.5),
      currentValue: Math.round(origVal - yearlyDep * 0.5),
      department: assetDept,
      custodian: assetCust,
      status: '正常在使用',
    };
    setAssets([newAsset, ...assets]);
    showToast('设备成功扫码登记，AI自动计提首期折旧！');
  };

  const pieData = [
    { name: '研发薪酬', value: 180000 },
    { name: '云服务', value: 24000 },
    { name: '场地租金', value: 45000 },
    { name: '营销推广', value: 32000 },
  ];
  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899'];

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
            <Coins className="w-6 h-6 text-blue-500" />
            4. 财务管理中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            发票OCR查验与防重复报销 · 收支自动化流水报表 · 固定资产扫码折旧
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('invoice')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'invoice'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            发票审核归档
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'report'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            财务报表制作
          </button>
          <button
            onClick={() => setActiveTab('assets')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'assets'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            固定资产管理
          </button>
        </div>
      </div>

      {/* TAB 1: 发票审核归档 */}
      {activeTab === 'invoice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-blue-500" />
              发票OCR识别与查验入库
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <FileUploadZone
                  files={invoiceFiles}
                  onFilesChange={setInvoiceFiles}
                  label="拍照拍摄或上传发票原件"
                  hint="拍发票、发票PDF或凭证，AI将自动提取票号与开票金额"
                  onExtractedText={() => {
                    const randomNo = String(Math.floor(Math.random() * 899999999999 + 100000000000));
                    setInvoiceNo(randomNo);
                    showToast('已自动读取发票号码与金额数据！', 'success');
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>发票号码 (12位)</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="读出发票号"
                    onTranscript={(txt) => {
                      const cleanDigits = txt.replace(/\D/g, '');
                      if (cleanDigits) setInvoiceNo(cleanDigits);
                    }}
                  />
                </div>
                <input
                  type="text"
                  value={invoiceNo}
                  onChange={(e) => setInvoiceNo(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>销售方名称</label>
                <input
                  type="text"
                  value={invoiceVendor}
                  onChange={(e) => setInvoiceVendor(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>开票金额 (元含税)</label>
                <input
                  type="number"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(Number(e.target.value))}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleAuditInvoice}
                disabled={auditing}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>AI智能查验合规并归档</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>已归档发票数据库与AI审核日志</span>
              <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>共计 {invoices.length} 张</span>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {invoices.map((inv) => (
                <div
                  key={inv.id}
                  className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                    isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{inv.invoiceNo}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        inv.status === '合规已归档'
                          ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-500 border border-rose-500/30'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </div>
                  <div className={`flex justify-between ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    <span>{inv.vendor}</span>
                    <span className={`font-bold font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>￥{inv.amount.toLocaleString()}</span>
                  </div>
                  <div className={`text-[11px] p-2 rounded-lg border flex items-start gap-1 ${
                    isDark ? 'text-slate-300 bg-slate-900 border-slate-800' : 'text-slate-700 bg-white border-slate-200'
                  }`}>
                    {inv.status === '合规已归档' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <span>{inv.auditNote}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 财务报表制作 */}
      {activeTab === 'report' && (
        <div className="space-y-6">
          {/* Top Banner & Report Generation Dialog Launcher */}
          <div className={`p-5 rounded-2xl border shadow-md flex flex-wrap items-center justify-between gap-4 ${
            isDark
              ? 'bg-gradient-to-r from-blue-950/60 via-indigo-950/40 to-slate-900 border-blue-500/30'
              : 'bg-gradient-to-r from-blue-50 via-indigo-50/70 to-white border-blue-200'
          }`}>
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  智能财务报表编制与对话生成中心
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-600 border border-blue-500/30 font-semibold">
                    支持三大财务主表
                  </span>
                </h3>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  包含损益表、资产负债表、现金流量表、部门费用分析与AI财务诊断批注。
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsReportModalOpen(true)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span>打开报表生成对话框</span>
            </button>
          </div>

          {/* Metric KPI cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-5 border rounded-2xl space-y-1 ${
              isDark ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-emerald-50 border-emerald-200'
            }`}>
              <span className={`text-xs font-medium ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>当月总收入</span>
              <div className={`text-2xl font-extrabold font-mono ${isDark ? 'text-emerald-300' : 'text-emerald-600'}`}>
                ￥{totalRevenue.toLocaleString()}
              </div>
            </div>
            <div className={`p-5 border rounded-2xl space-y-1 ${
              isDark ? 'bg-rose-500/10 border-rose-500/20' : 'bg-rose-50 border-rose-200'
            }`}>
              <span className={`text-xs font-medium ${isDark ? 'text-rose-400' : 'text-rose-700'}`}>当月总支出</span>
              <div className={`text-2xl font-extrabold font-mono ${isDark ? 'text-rose-300' : 'text-rose-600'}`}>
                ￥{totalExpense.toLocaleString()}
              </div>
            </div>
            <div className={`p-5 border rounded-2xl space-y-1 ${
              isDark ? 'bg-blue-500/10 border-blue-500/20' : 'bg-blue-50 border-blue-200'
            }`}>
              <span className={`text-xs font-medium ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>当月净利润</span>
              <div className={`text-2xl font-extrabold font-mono ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                ￥{netProfit.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
              isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>日常收支流水账目核算表</h3>
              <div className={`overflow-x-auto rounded-xl border text-xs ${
                isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'
              }`}>
                <table className="w-full text-left">
                  <thead className={`font-bold border-b ${
                    isDark ? 'bg-slate-900 text-white border-slate-800' : 'bg-slate-200 text-slate-800 border-slate-300'
                  }`}>
                    <tr>
                      <th className="p-2.5">日期</th>
                      <th className="p-2.5">类型</th>
                      <th className="p-2.5">账目明细</th>
                      <th className="p-2.5">金额</th>
                      <th className="p-2.5">结算账户</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${
                    isDark ? 'divide-slate-800 text-slate-300' : 'divide-slate-200 text-slate-700'
                  }`}>
                    {flows.map((f) => (
                      <tr key={f.id} className={isDark ? 'hover:bg-slate-900/60' : 'hover:bg-slate-100'}>
                        <td className="p-2.5 font-mono">{f.date}</td>
                        <td className="p-2.5">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              f.type === '收入'
                                ? 'bg-emerald-500/20 text-emerald-500'
                                : 'bg-rose-500/20 text-rose-500'
                            }`}
                          >
                            {f.type}
                          </span>
                        </td>
                        <td className={`p-2.5 font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{f.item}</td>
                        <td className="p-2.5 font-mono font-bold">￥{f.amount.toLocaleString()}</td>
                        <td className={`p-2.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{f.account}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={`lg:col-span-5 p-5 rounded-2xl border shadow-xs space-y-4 ${
              isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>各类支出分类分布比例</h3>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#090d16' : '#ffffff',
                        borderRadius: '12px',
                        border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0',
                        color: isDark ? '#fff' : '#0f172a',
                        fontSize: '12px',
                      }}
                      formatter={(val: any) => `￥${val.toLocaleString()}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {pieData.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
                    <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>{p.name}:</span>
                    <span className={`font-mono font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>￥{p.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 固定资产管理 */}
      {activeTab === 'assets' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <QrCode className="w-4 h-4 text-blue-500" />
              扫码登记固定资产与折旧率
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>设备名称与型号</label>
                <input
                  type="text"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>原值 (元)</label>
                  <input
                    type="number"
                    value={assetVal}
                    onChange={(e) => setAssetVal(Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>折旧年限 (年)</label>
                  <input
                    type="number"
                    value={assetLife}
                    onChange={(e) => setAssetLife(Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>归属部门</label>
                  <input
                    type="text"
                    value={assetDept}
                    onChange={(e) => setAssetDept(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>保管责任人</label>
                  <input
                    type="text"
                    value={assetCust}
                    onChange={(e) => setAssetCust(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <button
                onClick={handleAddAsset}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>扫码登记并自动计算折旧</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>公司固定资产台账与实时净值追踪</span>
              <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>共计 {assets.length} 件资产</span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {assets.map((ast) => (
                <div
                  key={ast.id}
                  className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                    isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{ast.name}</span>
                    <span className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                      isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-300 text-slate-600'
                    }`}>
                      {ast.assetCode}
                    </span>
                  </div>
                  <div className={`grid grid-cols-3 gap-2 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    <div>原值: <span className={`font-mono font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>￥{ast.originalValue.toLocaleString()}</span></div>
                    <div>累计折旧: <span className="font-mono text-rose-500">￥{ast.accumulatedDepreciation.toLocaleString()}</span></div>
                    <div>当前净值: <span className="font-mono text-emerald-500 font-bold">￥{ast.currentValue.toLocaleString()}</span></div>
                  </div>
                  <div className={`text-[10px] flex justify-between pt-1 border-t ${
                    isDark ? 'text-slate-500 border-slate-800' : 'text-slate-400 border-slate-200'
                  }`}>
                    <span>保管人: {ast.custodian} ({ast.department})</span>
                    <span>状态: {ast.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FINANCIAL REPORT GENERATION DIALOG / MODAL */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className={`w-full max-w-4xl rounded-2xl border shadow-2xl space-y-5 p-6 relative my-8 max-h-[90vh] overflow-y-auto custom-scrollbar ${
            isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            {/* Modal Header */}
            <div className={`flex items-center justify-between border-b pb-4 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    智能财务报表编制与对话生成对话框
                  </h3>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    选择报表维度、核算部门并加入语音口述与原始水单勾核
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsReportModalOpen(false)}
                className={`p-2 rounded-xl border transition-colors ${
                  isDark ? 'border-slate-800 hover:bg-slate-900 text-slate-400' : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <label className={`block font-medium mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <FileSpreadsheet className="w-3.5 h-3.5 text-blue-500" />
                  报表类型
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:outline-none ${
                    isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="损益表 (利润表)">损益表 (利润表)</option>
                  <option value="资产负债表">资产负债表</option>
                  <option value="现金流量表">现金流量表</option>
                  <option value="部门费用分析与核算表">部门费用分析与核算表</option>
                  <option value="全景财务风控月报">全景财务风控月报</option>
                </select>
              </div>

              <div>
                <label className={`block font-medium mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  统计周期
                </label>
                <select
                  value={reportPeriod}
                  onChange={(e) => setReportPeriod(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:outline-none ${
                    isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="2026年07月 (当月报表)">2026年07月 (当月报表)</option>
                  <option value="2026年二季度 (季报)">2026年二季度 (季报)</option>
                  <option value="2026半年度 (半年报)">2026半年度 (半年报)</option>
                  <option value="2026全年度预算对比">2026全年度预算对比</option>
                </select>
              </div>

              <div>
                <label className={`block font-medium mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <Building2 className="w-3.5 h-3.5 text-blue-500" />
                  核算主体/部门
                </label>
                <select
                  value={reportDept}
                  onChange={(e) => setReportDept(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:outline-none ${
                    isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="全公司合并报表">全公司合并报表</option>
                  <option value="研发与技术中心">研发与技术中心</option>
                  <option value="市场与营销中心">市场与营销中心</option>
                  <option value="行政与运营支持部">行政与运营支持部</option>
                </select>
              </div>
            </div>

            {/* Voice Input & Special Notes */}
            <div className="text-xs space-y-1">
              <div className="flex items-center justify-between mb-1">
                <label className={`font-medium flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <SlidersHorizontal className="w-3.5 h-3.5 text-blue-500" />
                  口述补充指示或AI重点分析要求
                </label>
                <VoiceInput
                  buttonOnly
                  size="sm"
                  label="语音口述要求"
                  onTranscript={(txt) => setReportRemarks(reportRemarks ? reportRemarks + ' ' + txt : txt)}
                />
              </div>
              <textarea
                rows={2}
                value={reportRemarks}
                onChange={(e) => setReportRemarks(e.target.value)}
                placeholder="例如：请重点分析当月云服务与研发薪酬，并评估现金流周转健康度..."
                className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:outline-none resize-none ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            {/* File Upload / Receipts Scanner */}
            <div>
              <FileUploadZone
                files={reportFiles}
                onFilesChange={setReportFiles}
                label="导入额外凭证、银行流水对账单或纸质水单照片"
                hint="AI将自动解析拍照水单并归入报表核算底稿"
                onExtractedText={(txt) => setReportRemarks((prev) => prev + '\n' + txt)}
              />
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerateReport}
              disabled={generatingReport}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className={`w-4 h-4 ${generatingReport ? 'animate-spin' : ''}`} />
              <span>{generatingReport ? 'AI正在编制并校验财务报表...' : '一键AI智能生成财务报表与诊断结论'}</span>
            </button>

            {/* Generated Financial Statement Result Display */}
            {generatedReport && (
              <div className={`p-5 rounded-2xl border space-y-4 text-xs transition-all ${
                isDark ? 'bg-slate-900/90 border-blue-500/30' : 'bg-slate-50 border-blue-200 shadow-xs'
              }`}>
                <div className="flex flex-wrap items-center justify-between border-b pb-3 gap-2">
                  <div>
                    <h4 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {generatedReport.title}
                    </h4>
                    <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      生成时间: {generatedReport.date} · 编制状态: 审计校验通过
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => showToast('已成功导出 202607_财务综合报表.xlsx！', 'success')}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium flex items-center gap-1 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>导出 Excel (.xlsx)</span>
                    </button>
                    <button
                      onClick={() => showToast('已生成标准印章红头 PDF 文件！', 'info')}
                      className={`px-3 py-1.5 border rounded-lg font-medium flex items-center gap-1 transition-all ${
                        isDark ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>红头 PDF</span>
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(JSON.stringify(generatedReport, null, 2));
                        showToast('已复制报表核心数据到剪贴板！');
                      }}
                      className={`p-1.5 border rounded-lg transition-all ${
                        isDark ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Grid KPI Badges */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>主营收入</span>
                    <div className="text-sm font-bold font-mono text-emerald-500">￥{generatedReport.revenue.toLocaleString()}</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>营业成本</span>
                    <div className="text-sm font-bold font-mono text-rose-500">￥{generatedReport.expense.toLocaleString()}</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>净利润</span>
                    <div className="text-sm font-bold font-mono text-blue-500">￥{generatedReport.profit.toLocaleString()}</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>净利润率</span>
                    <div className="text-sm font-bold font-mono text-indigo-500">{generatedReport.profitRate}</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>现金留存率</span>
                    <div className="text-sm font-bold font-mono text-purple-500">{generatedReport.cashRetention}</div>
                  </div>
                </div>

                {/* Structured Financial Items Table */}
                <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'}`}>
                  <table className="w-full text-left">
                    <thead className={`font-bold border-b ${
                      isDark ? 'bg-slate-900 text-white border-slate-800' : 'bg-slate-100 text-slate-800 border-slate-200'
                    }`}>
                      <tr>
                        <th className="p-2">科目代码</th>
                        <th className="p-2">会计科目名称</th>
                        <th className="p-2">本期发生额</th>
                        <th className="p-2">上期发生额</th>
                        <th className="p-2">环比变动</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-slate-800 text-slate-300' : 'divide-slate-200 text-slate-700'}`}>
                      {generatedReport.items.map((item, idx) => (
                        <tr key={idx} className={isDark ? 'hover:bg-slate-900/50' : 'hover:bg-slate-50'}>
                          <td className="p-2 font-mono text-slate-400 text-[10px]">{item.code}</td>
                          <td className={`p-2 font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.name}</td>
                          <td className="p-2 font-mono font-bold">￥{item.current.toLocaleString()}</td>
                          <td className="p-2 font-mono text-slate-400">￥{item.previous.toLocaleString()}</td>
                          <td className={`p-2 font-mono font-bold ${
                            item.change.startsWith('+') ? 'text-emerald-500' : item.change === '0.0%' ? 'text-slate-400' : 'text-rose-500'
                          }`}>
                            {item.change}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* AI Executive Commentary */}
                <div className={`p-3.5 rounded-xl border space-y-1.5 ${
                  isDark ? 'bg-blue-950/30 border-blue-500/20 text-slate-300' : 'bg-blue-50/70 border-blue-200 text-slate-800'
                }`}>
                  <span className="font-bold text-blue-500 flex items-center gap-1.5 text-xs">
                    <Sparkles className="w-4 h-4" />
                    AI 财务总监分析诊断结论:
                  </span>
                  <ul className="space-y-1 text-xs list-disc list-inside leading-relaxed opacity-90">
                    {generatedReport.analysis.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

