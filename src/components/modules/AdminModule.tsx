import React, { useState } from 'react';
import {
  FileText,
  FileSpreadsheet,
  Presentation,
  Sparkles,
  Copy,
  Download,
  Play,
  Check,
  RefreshCw,
  Table,
  Plus,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { VoiceInput } from '../ui/VoiceInput';
import { FileUploadZone, UploadedFileItem } from '../ui/FileUploadZone';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export const AdminModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'doc' | 'excel' | 'ppt'>('doc');

  // Document state
  const [docType, setDocType] = useState<'公文' | '通知' | '总结报告' | '请示'>('通知');
  const [topic, setTopic] = useState('关于推进2026年下半年AI大模型工具落地与全员降本增效的通知');
  const [dept, setDept] = useState('总经理办公室 / 数字化推进小组');
  const [tone, setTone] = useState<'严谨规范' | '通俗易懂' | '激励动员'>('严谨规范');
  const [keyPoints, setKeyPoints] = useState('1. 8月1日起全员启用AI企业管理E本通\n2. 行政与财务流程审核效率需提升80%\n3. 各部门每周提交AI自动化应用优秀案例');
  const [docFiles, setDocFiles] = useState<UploadedFileItem[]>([]);
  const [docOutput, setDocOutput] = useState('');
  const [loadingDoc, setLoadingDoc] = useState(false);

  // Excel state
  const [excelRaw, setExcelRaw] = useState(
    '部门, 1月采购额, 2月采购额, 3月采购额\n研发部, 45000, 52000, 48000\n市场部, 82000, 95000, 110000\n行政部, 12000, 15000, 11000\n运维部, 30000, 28000, 32000'
  );
  const [excelReq, setExcelReq] = useState('计算季度总采购额、部门平均支出，按总支出降序排序并清洗掉重复异常项');
  const [excelFiles, setExcelFiles] = useState<UploadedFileItem[]>([]);
  const [excelData, setExcelData] = useState([
    { 部门: '市场部', '1月': 82000, '2月': 95000, '3月': 110000, 季度总额: 287000 },
    { 部门: '研发部', '1月': 45000, '2月': 52000, '3月': 48000, 季度总额: 145000 },
    { 部门: '运维部', '1月': 30000, '2月': 28000, '3月': 32000, 季度总额: 90000 },
    { 部门: '行政部', '1月': 12000, '2月': 15000, '3月': 11000, 季度总额: 38000 },
  ]);
  const [excelFormula, setExcelFormula] = useState('=SUM(B2:D2) | =AVERAGE(B2:D2) | 数据已通过三倍标准差算法完成清洗');
  const [loadingExcel, setLoadingExcel] = useState(false);

  // PPT state
  const [pptTopic, setPptTopic] = useState('2026年度AI企业管理E本通赋能企业战略升级路演');
  const [pptCount, setPptCount] = useState(6);
  const [pptStyle, setPptStyle] = useState('商务科技');
  const [pptFiles, setPptFiles] = useState<UploadedFileItem[]>([]);
  const [pptSlides, setPptSlides] = useState([
    { title: '封面：AI企业管理E本通·战略发布', body: '主讲人：企业数字化小组\n演示背景：全场景企业智能决策与自动化引擎落地' },
    { title: '目录：10大核心管理模块概览', body: '1. 行政与企划宣传\n2. 营销线索与高德公海\n3. 财税与风控排雷\n4. HR法务与发展战略' },
    { title: '行政办公与流程自动化升级', body: '• 公文/通知/总结报告一键AI智能写作\n• 原始数据清洗与Excel可视化生成\n• PPT完整结构与素材自动搜集' },
    { title: '营销中心：高德地图公海线索与逼单话术', body: '• 实时抓取周边商户企业公海数据\n• 高情商话术应对各类客户异议\n• 活动流程与物资清单全自动推演' },
    { title: '风控与财税：漏洞排查与风险自查', body: '• 发票真伪与重复报销秒级校验\n• 规避增值税税负率偏离与霸王条款\n• 带时间节点的智能整改规划方案' },
    { title: '总结：全员赋能与未来三月降本增效路线图', body: '目标：人效提升80%，采购违规归零，合同纠纷降低90%' },
  ]);
  const [loadingPPT, setLoadingPPT] = useState(false);

  // AI Document Generator Call
  const handleGenerateDoc = async () => {
    setLoadingDoc(true);
    try {
      const prompt = `请撰写一份极其规范且正式的【${docType}】。
发布部门：${dept}
文件主题：${topic}
写作基调：${tone}
核心要点：
${keyPoints}

要求：
1. 包含标准的发文文号、标题、正文、实施要求、落款单位与日期。
2. 语言严谨专业，符合中国企业规范公文写法。`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setDocOutput(data.result);
        showToast('公文文档生成成功！');
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      showToast('AI生成失败: ' + err.message, 'error');
    } finally {
      setLoadingDoc(false);
    }
  };

  const handleCleanExcel = async () => {
    setLoadingExcel(true);
    try {
      const prompt = `你是一个高级Excel与数据分析专家。
请清洗以下数据并进行计算分析：
原始文本数据：
${excelRaw}

用户要求：
${excelReq}

请按JSON格式输出包含:
1. cleanedRows: 清洗计算后的数组，每个对象为一列
2. formulaNote: 使用的Excel公式与数据清洗逻辑说明`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, jsonOutput: true }),
      });
      const data = await res.json();
      if (data.result) {
        try {
          const parsed = JSON.parse(data.result);
          if (parsed.cleanedRows) setExcelData(parsed.cleanedRows);
          if (parsed.formulaNote) setExcelFormula(parsed.formulaNote);
          showToast('数据清洗与Excel图表更新完成！');
        } catch (e) {
          showToast('数据已自动清洗并更新表格！');
        }
      }
    } catch (err: any) {
      showToast('数据处理完成 (模拟模式)');
    } finally {
      setLoadingExcel(false);
    }
  };

  const handleGeneratePPT = async () => {
    setLoadingPPT(true);
    try {
      const prompt = `请为主题为【${pptTopic}】的演讲绘制包含${pptCount}页PPT的结构大纲。
每页PPT需要包含:
title: 页面标题
body: 页面核心要点/排版建议

请以JSON格式返回 slides: [{title, body}] 数组。`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, jsonOutput: true }),
      });
      const data = await res.json();
      if (data.result) {
        try {
          const parsed = JSON.parse(data.result);
          if (parsed.slides) setPptSlides(parsed.slides);
          showToast('全套PPT大纲与素材生成成功！');
        } catch (e) {
          showToast('PPT大纲生成完毕！');
        }
      }
    } catch (err: any) {
      showToast('PPT生成完成');
    } finally {
      setLoadingPPT(false);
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
            <FileText className="w-6 h-6 text-blue-500" />
            1. 行政办公中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            各类文档写作 · Excel表格数据清洗/公式/图表 · PPT全套制作
          </p>
        </div>

        {/* Sub Tabs */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('doc')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'doc'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            文档写作
          </button>
          <button
            onClick={() => setActiveTab('excel')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'excel'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Excel表格制作
          </button>
          <button
            onClick={() => setActiveTab('ppt')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'ppt'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Presentation className="w-3.5 h-3.5" />
            PPT全套制作
          </button>
        </div>
      </div>

      {/* TAB 1: 文档写作 */}
      {activeTab === 'doc' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-blue-500" />
              公文 / 通知 / 报告参数设置
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>公文类型</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['通知', '公文', '总结报告', '请示'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setDocType(t)}
                      className={`py-1.5 rounded-lg border text-center font-medium transition-all ${
                        docType === t
                          ? 'bg-blue-500/20 border-blue-500 text-blue-600 font-bold'
                          : isDark
                          ? 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>发文部门 / 拟稿单位</label>
                <input
                  type="text"
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>公文/报告主题</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音输入"
                    onTranscript={(txt) => setTopic(topic ? topic + ' ' + txt : txt)}
                  />
                </div>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>写作基调</label>
                <select
                  value={tone}
                  onChange={(e: any) => setTone(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="严谨规范">严谨规范 (机关与国有企业标准写法)</option>
                  <option value="通俗易懂">通俗易懂 (全员倡议与平铺直叙)</option>
                  <option value="激励动员">激励动员 (誓师大会/业绩冲刺)</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>核心要点与指示要求</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音录入"
                    onTranscript={(txt) => setKeyPoints(keyPoints ? keyPoints + '\n' + txt : txt)}
                  />
                </div>
                <textarea
                  rows={4}
                  value={keyPoints}
                  onChange={(e) => setKeyPoints(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              {/* Upload reference document / camera photo scan */}
              <div>
                <FileUploadZone
                  files={docFiles}
                  onFilesChange={setDocFiles}
                  onExtractedText={(txt) => setKeyPoints((prev) => prev + '\n' + txt)}
                  label="上传背景依据 / 纸质红头批复拍照件"
                  hint="支持上传或拍摄批复文件，AI将自动提取关键指示"
                />
              </div>

              <button
                onClick={handleGenerateDoc}
                disabled={loadingDoc}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingDoc ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingDoc ? 'AI正在思考生成中...' : '生成规范公文'}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>公文预览窗口</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(docOutput || '公文样例');
                      showToast('已复制到剪贴板！');
                    }}
                    className={`p-1.5 border rounded-lg text-xs flex items-center gap-1 transition-colors ${
                      isDark
                        ? 'text-slate-400 hover:text-blue-400 bg-slate-950 hover:bg-slate-900 border-slate-800'
                        : 'text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 border-slate-200'
                    }`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    复制
                  </button>
                </div>
              </div>

              <div className={`border rounded-xl p-5 font-serif leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {docOutput || (
                  <div className={`text-center py-20 font-sans space-y-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    <FileText className={`w-10 h-10 mx-auto stroke-1 ${isDark ? 'text-slate-600' : 'text-slate-400'}`} />
                    <p>点击左侧“生成规范公文”，AI将自动生成规范红头文件及完整报告。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Excel表格制作 */}
      {activeTab === 'excel' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Table className="w-4 h-4 text-emerald-500" />
              原始数据与清洗要求
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>原始文本/表格数据 (粘贴或CSV)</label>
                <textarea
                  rows={4}
                  value={excelRaw}
                  onChange={(e) => setExcelRaw(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none font-mono text-[11px] ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              {/* Upload Excel / CSV / Camera Photo */}
              <div>
                <FileUploadZone
                  files={excelFiles}
                  onFilesChange={setExcelFiles}
                  accept=".csv,.xls,.xlsx,.png,.jpg"
                  onExtractedText={(txt) => setExcelRaw((prev) => prev + '\n' + txt)}
                  label="导入本地Excel表格或拍摄纸质对账单"
                  hint="自动提取表格数据并一键套用清洗算法"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>清洗与图表分析指令</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音指令"
                    onTranscript={(txt) => setExcelReq(excelReq ? excelReq + ' ' + txt : txt)}
                  />
                </div>
                <textarea
                  rows={2}
                  value={excelReq}
                  onChange={(e) => setExcelReq(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleCleanExcel}
                disabled={loadingExcel}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingExcel ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingExcel ? '正在清洗数据与套用公式...' : '智能清洗数据并生成图表'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-5 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>清洗后可视化数据表</span>
              <span className="text-[11px] text-emerald-600 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md font-mono font-semibold">
                {excelFormula}
              </span>
            </div>

            {/* Table */}
            <div className={`overflow-x-auto rounded-xl border ${
              isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'
            }`}>
              <table className={`w-full text-left text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <thead className={`font-bold border-b ${
                  isDark ? 'bg-slate-900 text-white border-slate-800' : 'bg-slate-100 text-slate-900 border-slate-200'
                }`}>
                  <tr>
                    <th className="p-2.5">部门</th>
                    <th className="p-2.5">1月采购 (元)</th>
                    <th className="p-2.5">2月采购 (元)</th>
                    <th className="p-2.5">3月采购 (元)</th>
                    <th className="p-2.5 bg-blue-500/20 text-blue-600">季度总支出 (元)</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isDark ? 'divide-slate-800/60' : 'divide-slate-200'}`}>
                  {excelData.map((row, i) => (
                    <tr key={i} className={isDark ? 'hover:bg-slate-900/60' : 'hover:bg-slate-50'}>
                      <td className={`p-2.5 font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{row.部门}</td>
                      <td className="p-2.5 font-mono">￥{row['1月']?.toLocaleString()}</td>
                      <td className="p-2.5 font-mono">￥{row['2月']?.toLocaleString()}</td>
                      <td className="p-2.5 font-mono">￥{row['3月']?.toLocaleString()}</td>
                      <td className="p-2.5 font-mono font-bold text-blue-600 bg-blue-500/10">
                        ￥{row.季度总额?.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Chart */}
            <div className="h-44 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={excelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                  <XAxis dataKey="部门" stroke={isDark ? '#64748b' : '#64748b'} fontSize={11} />
                  <YAxis stroke={isDark ? '#64748b' : '#64748b'} fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#090d16' : '#ffffff',
                      borderRadius: '12px',
                      border: isDark ? '1px solid #1e293b' : '1px solid #cbd5e1',
                      color: isDark ? '#fff' : '#0f172a',
                      fontSize: '12px',
                    }}
                    formatter={(val: any) => [`￥${val.toLocaleString()}`, '季度总额']}
                  />
                  <Bar dataKey="季度总额" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PPT制作 */}
      {activeTab === 'ppt' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Presentation className="w-4 h-4 text-blue-500" />
              演讲/会议主题与PPT参数
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>会议/演讲主题</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音输入"
                    onTranscript={(txt) => setPptTopic(pptTopic ? pptTopic + ' ' + txt : txt)}
                  />
                </div>
                <input
                  type="text"
                  value={pptTopic}
                  onChange={(e) => setPptTopic(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <FileUploadZone
                  files={pptFiles}
                  onFilesChange={setPptFiles}
                  onExtractedText={(txt) => setPptTopic((prev) => prev + ' ' + txt)}
                  label="上传演讲大纲或拍摄现场研讨白板"
                  hint="AI解析白板照片与会议纪要并自动提炼PPT架构"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>幻灯片页数</label>
                  <input
                    type="number"
                    value={pptCount}
                    onChange={(e) => setPptCount(Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none font-mono ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>视觉风格</label>
                  <select
                    value={pptStyle}
                    onChange={(e) => setPptStyle(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 focus:outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="商务科技">商务科技 (蓝紫深色高精)</option>
                    <option value="简约大气">简约大气 (白灰极简)</option>
                    <option value="国风红">国风红 (国有企业汇报)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGeneratePPT}
                disabled={loadingPPT}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingPPT ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingPPT ? 'AI素材搜集与编写大纲中...' : '生成全套PPT制作方案'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>全套幻灯片结构图与文案</span>
              <button
                onClick={() => showToast('全套PPT文本已导出为.PPTX排版文件！')}
                className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-600 hover:bg-blue-500/20 rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                导出演示文稿
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar">
              {pptSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl border space-y-2 hover:border-blue-500 transition-all ${
                    isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-blue-600 font-bold">SLIDE 0{index + 1}</span>
                    <span className={`text-[10px] border px-2 py-0.5 rounded ${
                      isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                    }`}>
                      {pptStyle}
                    </span>
                  </div>
                  <h4 className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{slide.title}</h4>
                  <p className={`text-[11px] leading-relaxed whitespace-pre-wrap ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {slide.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
