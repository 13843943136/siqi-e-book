import React, { useState } from 'react';
import {
  Target,
  PhoneCall,
  MessageSquare,
  Sparkles,
  Copy,
  Plus,
  Play,
  RefreshCw,
  Phone,
  Search,
  MapPin,
  ListCheck,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { INITIAL_LEADS } from '../../data/mockData';
import { SalesLead } from '../../types';

export const SalesModule: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'plan' | 'leads' | 'pitch'>('plan');

  // Campaign Plan State
  const [purpose, setPurpose] = useState('提升老客户转介绍率与吸引新中小企业B2B试用');
  const [budget, setBudget] = useState(50000);
  const [targetGroup, setTargetGroup] = useState('长三角地区50人规模以下科技与制造企业创始人');
  const [planOutput, setPlanOutput] = useState('');
  const [loadingPlan, setLoadingPlan] = useState(false);

  // Sales Leads / Amap High Seas State
  const [leads, setLeads] = useState<SalesLead[]>(INITIAL_LEADS);
  const [activeLead, setActiveLead] = useState<SalesLead | null>(INITIAL_LEADS[0]);
  const [leadSearch, setLeadSearch] = useState('');
  const [dialing, setDialing] = useState(false);

  // Sales Pitch State
  const [customerObjection, setCustomerObjection] = useState('系统听起来不错，但我们公司已经买了传统ERP，不想再多花预算了，而且员工也不一定愿意学新软件。');
  const [scenario, setScenario] = useState<'首次触达' | '价格嫌贵' | '考虑对比' | '临门一脚'>('价格嫌贵');
  const [pitchOutput, setPitchOutput] = useState('');
  const [loadingPitch, setLoadingPitch] = useState(false);

  const handleGeneratePlan = async () => {
    setLoadingPlan(true);
    try {
      const prompt = `请为营销活动输出全套策划方案。
活动目的：${purpose}
预算控制：￥${budget.toLocaleString()} 元
目标客群：${targetGroup}

请输出结构化方案：
1. 活动主题与吸引力爆点
2. 完整活动推进流程时间轴 (包含活动前/中/后节点)
3. 详细预算拆解明细表
4. 活动必备现场与线上物资清单 (含物料规格与数量)`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setPlanOutput(data.result);
        showToast('营销活动策划方案与物资清单生成成功！');
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      showToast('方案生成失败: ' + err.message, 'error');
    } finally {
      setLoadingPlan(false);
    }
  };

  const handleFetchAmapLeads = () => {
    const newLead: SalesLead = {
      id: `lead-${Date.now()}`,
      companyName: '高德抓取：上海创想软硬件集成有限公司',
      contactPerson: '莫总 (创始人)',
      phone: '138-0011-9988',
      industry: '信息技术',
      address: '上海市徐汇区漕河泾开发区',
      rating: 'A级高意向',
      status: '未联系',
      notes: '高德地图实时商户电话公海数据抓取',
    };
    setLeads([newLead, ...leads]);
    setActiveLead(newLead);
    showToast('已成功通过高德地图数据抓取 1 条周边高意向商户电话！');
  };

  const handleSimulateCall = () => {
    if (!activeLead) return;
    setDialing(true);
    setTimeout(() => {
      setDialing(false);
      const updated = leads.map((l) =>
        l.id === activeLead.id
          ? { ...l, status: '已拨打' as const, lastCallDate: new Date().toISOString().split('T')[0] }
          : l
      );
      setLeads(updated);
      setActiveLead({ ...activeLead, status: '已拨打', lastCallDate: new Date().toISOString().split('T')[0] });
      showToast(`已向 ${activeLead.companyName} (${activeLead.phone}) 发起高德语音跟进！`);
    }, 1500);
  };

  const handleGeneratePitch = async () => {
    setLoadingPitch(true);
    try {
      const prompt = `你是一位年薪百万的大客户销售逼单教练。
客户异议表现：
"${customerObjection}"

场景阶段：${scenario}

请生成高情商、高转化率的应对回答：
1. 认同与共情同频破冰话术
2. 痛点重构与对比价值拆解
3. 临门一脚促成试用/签约的逼单引导话术`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setPitchOutput(data.result);
        showToast('高情商话术与逼单方案生成完成！');
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      showToast('话术生成失败: ' + err.message, 'error');
    } finally {
      setLoadingPitch(false);
    }
  };

  const filteredLeads = leads.filter(
    (l) =>
      l.companyName.includes(leadSearch) ||
      l.contactPerson.includes(leadSearch) ||
      l.phone.includes(leadSearch)
  );

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-emerald-400" />
            3. 营销中心
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            营销活动全套策划 · 高德地图商家电话公海 · 高情商逼单话术
          </p>
        </div>

        {/* Sub Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('plan')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'plan' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            活动策划
          </button>
          <button
            onClick={() => setActiveTab('leads')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'leads' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            高德公海线索
          </button>
          <button
            onClick={() => setActiveTab('pitch')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'pitch' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            营销话术制作
          </button>
        </div>
      </div>

      {/* TAB 1: 营销活动策划 */}
      {activeTab === 'plan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              活动预算与目的设置
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">活动目的与核心KPI</label>
                <textarea
                  rows={3}
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">总预算控制 (元)</label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">目标参与群体画像</label>
                <input
                  type="text"
                  value={targetGroup}
                  onChange={(e) => setTargetGroup(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <button
                onClick={handleGeneratePlan}
                disabled={loadingPlan}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingPlan ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingPlan ? 'AI推演活动流程方案中...' : '生成活动方案与物资清单'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-white">活动全套流程方案与物资清单</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(planOutput || '活动方案');
                    showToast('策划方案已复制！');
                  }}
                  className="p-1.5 text-slate-400 hover:text-emerald-400 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-xs flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制方案
                </button>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 text-slate-200 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap">
                {planOutput || (
                  <div className="text-slate-500 text-center py-20 space-y-2">
                    <ListCheck className="w-10 h-10 mx-auto stroke-1 text-slate-600" />
                    <p>输入活动预算与目的，AI将自动输出全套推进时间轴与物料清单。</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 销售线索管理 (高德地图公海) */}
      {activeTab === 'leads' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                高德地图商户电话公海
              </h3>
              <button
                onClick={handleFetchAmapLeads}
                className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-[11px] font-semibold flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                一键抓取周边商家
              </button>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="搜索公司名称、联系人、电话..."
                value={leadSearch}
                onChange={(e) => setLeadSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setActiveLead(lead)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all space-y-1 ${
                    activeLead?.id === lead.id
                      ? 'bg-emerald-500/10 border-emerald-500/50 shadow-xs'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white truncate">{lead.companyName}</span>
                    <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] rounded font-medium shrink-0 border border-emerald-500/30">
                      {lead.rating}
                    </span>
                  </div>
                  <div className="text-slate-400 flex items-center justify-between">
                    <span>{lead.contactPerson}</span>
                    <span className="font-mono text-slate-400">{lead.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
            {activeLead ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white">{activeLead.companyName}</h3>
                    <p className="text-xs text-slate-400">{activeLead.address}</p>
                  </div>
                  <button
                    onClick={handleSimulateCall}
                    disabled={dialing}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-md flex items-center gap-2 transition-all"
                  >
                    <Phone className={`w-4 h-4 ${dialing ? 'animate-bounce' : ''}`} />
                    <span>{dialing ? '拨号中...' : '发起跟进呼叫'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">联系人/职位</span>
                    <span className="font-bold text-white">{activeLead.contactPerson}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">高德获取电话</span>
                    <span className="font-bold font-mono text-emerald-400">{activeLead.phone}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">跟进状态</span>
                    <span className="font-bold text-slate-200">{activeLead.status}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block">上次通话日期</span>
                    <span className="font-bold text-slate-200">{activeLead.lastCallDate || '暂未拨打'}</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-white block">公海线索备注与意向</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{activeLead.notes}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-xs">请选择左侧商家线索</div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: 营销话术制作 */}
      {activeTab === 'pitch' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              客户异议与场景
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">沟通场景</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['首次触达', '价格嫌贵', '考虑对比', '临门一脚'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setScenario(s)}
                      className={`py-1.5 rounded-lg border text-center font-medium transition-all ${
                        scenario === s
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">客户原话/异议问题/聊天截图内容</label>
                <textarea
                  rows={5}
                  value={customerObjection}
                  onChange={(e) => setCustomerObjection(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 focus:outline-none resize-none"
                />
              </div>

              <button
                onClick={handleGeneratePitch}
                disabled={loadingPitch}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingPitch ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingPitch ? 'AI生成高情商逼单话术中...' : '生成高情商逼单回复'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900/50 p-5 rounded-2xl border border-slate-800 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-white">高情商破冰与逼单回复脚本</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(pitchOutput || '话术');
                    showToast('逼单话术已复制！');
                  }}
                  className="p-1.5 text-slate-400 hover:text-emerald-400 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-xs flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制话术
                </button>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 text-slate-200 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap">
                {pitchOutput || (
                  <div className="text-slate-500 text-center py-20 space-y-2">
                    <MessageSquare className="w-10 h-10 mx-auto stroke-1 text-slate-600" />
                    <p>输入客户聊天截图或异议词，AI将自动生成拆雷、共情与成交话术。</p>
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
