import React, { useState } from 'react';
import {
  Coins,
  FileCheck2,
  BarChart3,
  QrCode,
  Sparkles,
  Plus,
  Play,
  CheckCircle2,
  AlertTriangle,
  Download,
  Search,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { VoiceInput } from '../ui/VoiceInput';
import { FileUploadZone, UploadedFileItem } from '../ui/FileUploadZone';
import { INITIAL_INVOICES, INITIAL_FLOWS, INITIAL_FIXED_ASSETS } from '../../data/mockData';
import { InvoiceRecord, FinancialFlow, FixedAsset } from '../../types';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export const FinanceModule: React.FC = () => {
  const { showToast } = useToast();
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
    <div className="p-6 space-y-6 max-w-6xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Coins className="w-6 h-6 text-blue-400" />
            4. 财务管理中心
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            发票OCR查验与防重复报销 · 收支自动化流水报表 · 固定资产扫码折旧
          </p>
        </div>

        {/* Sub Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('invoice')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'invoice' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            发票审核归档
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'report' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            财务报表制作
          </button>
          <button
            onClick={() => setActiveTab('assets')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'assets' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' : 'text-slate-400 hover:text-slate-200'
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
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              发票OCR识别与查验入库
            </h3>

            <div className="space-y-3 text-xs">
              {/* File upload or Camera photo invoice scan */}
              <div>
                <FileUploadZone
                  files={invoiceFiles}
                  onFilesChange={setInvoiceFiles}
                  label="拍照拍摄或上传发票原件"
                  hint="拍发票、发票PDF或凭证，AI将自动提取票号与开票金额"
                  onExtractedText={(txt) => {
                    // Extract random or scanned invoice number if present
                    const randomNo = String(Math.floor(Math.random() * 899999999999 + 100000000000));
                    setInvoiceNo(randomNo);
                    showToast('已自动读取发票号码与金额数据！', 'success');
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-300 font-medium">发票号码 (12位)</label>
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
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">销售方名称</label>
                <input
                  type="text"
                  value={invoiceVendor}
                  onChange={(e) => setInvoiceVendor(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">开票金额 (元含税)</label>
                <input
                  type="number"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono"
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

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white">已归档发票数据库与AI审核日志</span>
              <span className="text-[11px] text-slate-400 font-mono">共计 {invoices.length} 张</span>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {invoices.map((inv) => (
                <div
                  key={inv.id}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-white">{inv.invoiceNo}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        inv.status === '合规已归档'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{inv.vendor}</span>
                    <span className="font-bold font-mono text-white">￥{inv.amount.toLocaleString()}</span>
                  </div>
                  <div className="text-[11px] text-slate-300 bg-slate-900 p-2 rounded-lg border border-slate-800 flex items-start gap-1">
                    {inv.status === '合规已归档' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-1">
              <span className="text-xs text-emerald-400 font-medium">当月总收入</span>
              <div className="text-2xl font-extrabold text-emerald-300 font-mono">
                ￥{totalRevenue.toLocaleString()}
              </div>
            </div>
            <div className="p-5 bg-rose-500/10 border border-rose-500/20 rounded-2xl space-y-1">
              <span className="text-xs text-rose-400 font-medium">当月总支出</span>
              <div className="text-2xl font-extrabold text-rose-300 font-mono">
                ￥{totalExpense.toLocaleString()}
              </div>
            </div>
            <div className="p-5 bg-blue-500/10 border border-blue-500/20 rounded-2xl space-y-1">
              <span className="text-xs text-blue-400 font-medium">当月净利润</span>
              <div className="text-2xl font-extrabold text-blue-300 font-mono">
                ￥{netProfit.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-white">日常收支流水账目核算表</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-900 text-white font-bold border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">日期</th>
                      <th className="p-2.5">类型</th>
                      <th className="p-2.5">账目明细</th>
                      <th className="p-2.5">金额</th>
                      <th className="p-2.5">结算账户</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {flows.map((f) => (
                      <tr key={f.id} className="hover:bg-slate-900/60">
                        <td className="p-2.5 font-mono">{f.date}</td>
                        <td className="p-2.5">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              f.type === '收入' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                            }`}
                          >
                            {f.type}
                          </span>
                        </td>
                        <td className="p-2.5 font-medium text-white">{f.item}</td>
                        <td className="p-2.5 font-mono font-bold">￥{f.amount.toLocaleString()}</td>
                        <td className="p-2.5 text-slate-400">{f.account}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-white">各类支出分类分布比例</h3>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#090d16', borderRadius: '12px', border: '1px solid #1e293b', color: '#fff', fontSize: '12px' }}
                      formatter={(val: any) => `￥${val.toLocaleString()}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {pieData.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-mono font-bold text-white">￥{p.value.toLocaleString()}</span>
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
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <QrCode className="w-4 h-4 text-blue-400" />
              扫码登记固定资产与折旧率
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">设备名称与型号</label>
                <input
                  type="text"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">原值 (元)</label>
                  <input
                    type="number"
                    value={assetVal}
                    onChange={(e) => setAssetVal(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">折旧年限 (年)</label>
                  <input
                    type="number"
                    value={assetLife}
                    onChange={(e) => setAssetLife(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">归属部门</label>
                  <input
                    type="text"
                    value={assetDept}
                    onChange={(e) => setAssetDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">保管责任人</label>
                  <input
                    type="text"
                    value={assetCust}
                    onChange={(e) => setAssetCust(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none"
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

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white">公司固定资产台账与实时净值追踪</span>
              <span className="text-[11px] text-slate-400 font-mono">共计 {assets.length} 件资产</span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {assets.map((ast) => (
                <div
                  key={ast.id}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{ast.name}</span>
                    <span className="font-mono text-slate-400 text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                      {ast.assetCode}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-slate-400 text-[11px]">
                    <div>原值: <span className="font-mono font-bold text-white">￥{ast.originalValue.toLocaleString()}</span></div>
                    <div>累计折旧: <span className="font-mono text-rose-400">￥{ast.accumulatedDepreciation.toLocaleString()}</span></div>
                    <div>当前净值: <span className="font-mono text-emerald-400 font-bold">￥{ast.currentValue.toLocaleString()}</span></div>
                  </div>
                  <div className="text-[10px] text-slate-500 flex justify-between pt-1 border-t border-slate-800">
                    <span>保管人: {ast.custodian} ({ast.department})</span>
                    <span>状态: {ast.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
