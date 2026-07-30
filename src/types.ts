export type ModuleId =
  | 'overview'
  | 'admin'
  | 'marketing_pr'
  | 'sales'
  | 'finance'
  | 'tax'
  | 'hr'
  | 'legal'
  | 'sop'
  | 'risk'
  | 'strategy';

export interface ModuleInfo {
  id: ModuleId;
  name: string;
  icon: string;
  category: string;
  description: string;
  features: {
    id: string;
    title: string;
    desc: string;
  }[];
}

// 1. 行政办公
export interface DocumentDraftRequest {
  docType: '公文' | '通知' | '总结报告' | '请示' | '会议纪要';
  topic: string;
  department: string;
  tone: '严谨规范' | '通俗易懂' | '激励动员';
  keyPoints: string;
}

export interface ExcelGenerateRequest {
  dataType: '销售流水' | '员工薪酬' | '采购明细' | '客户分类' | '预算支出';
  rawText: string;
  requirements: string;
}

export interface PPTOutlineRequest {
  topic: string;
  targetAudience: string;
  slideCount: number;
  style: '商务科技' | '简约大气' | '极简风' | '国风红';
}

// 2. 企划宣传
export interface CopywritingRequest {
  productName: string;
  sellingPoints: string;
  platform: '朋友圈' | '小红书' | '抖音短视频' | '公众号';
  targetAudience: string;
}

export interface PosterRequest {
  eventTitle: string;
  subtitle: string;
  accentColor: string;
  layoutStyle: '商业简约' | '国潮新锐' | '科技极客' | '大字报风';
}

export interface VideoScriptRequest {
  topic: string;
  videoDuration: string;
  style: '案例解说' | '口播推荐' | '情景剧' | '产品展示';
}

// 3. 营销中心
export interface CampaignPlanRequest {
  purpose: string;
  budget: number;
  targetGroup: string;
  timeframe: string;
}

export interface SalesLead {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  industry: string;
  address: string;
  rating: 'A级高意向' | 'B级中意向' | 'C级待培育';
  status: '未联系' | '已拨打' | '意向明确' | '已签约';
  notes?: string;
  lastCallDate?: string;
}

export interface PitchRequest {
  customerObjection: string;
  scenario: '首次触达' | '价格嫌贵' | '考虑对比' | '临门一脚';
  industry: string;
}

// 4. 财务管理
export interface InvoiceRecord {
  id: string;
  invoiceNo: string;
  date: string;
  vendor: string;
  amount: number;
  taxAmount: number;
  category: '差旅餐饮' | '办公用品' | '技术服务' | '市场宣发';
  status: '合规已归档' | '金额异常' | '抬头不符' | '疑重复报销';
  auditNote: string;
}

export interface FinancialFlow {
  id: string;
  date: string;
  type: '收入' | '支出';
  item: string;
  amount: number;
  account: string;
}

export interface FixedAsset {
  id: string;
  assetCode: string;
  name: string;
  category: '电子设备' | '办公家具' | '运输工具' | '生产软件';
  buyDate: string;
  originalValue: number;
  usefulLifeYears: number;
  accumulatedDepreciation: number;
  currentValue: number;
  department: string;
  custodian: string;
  status: '正常在使用' | '闲置中' | '报废待处置';
}

// 5. 税务管理
export interface TaxRiskAlert {
  id: string;
  level: '高风险' | '中风险' | '低风险';
  type: '发票违规' | '税负率偏离' | '增值税税负率偏离' | '申报逾期' | '关联交易';
  description: string;
  suggestion: string;
  status: '待排查' | '整改中' | '已规避';
}

// 6. 人力资源
export interface EquityModel {
  partnerName: string;
  capitalAmount: number;
  resourceRole: string;
  proposedShare: number;
  vestingTerms: string;
}

export interface ResumeCandidate {
  id: string;
  name: string;
  appliedRole: string;
  experienceYears: number;
  education: string;
  score: number;
  matchingAnalysis: string;
  keySkills: string[];
}

export interface EmployeeKPI {
  id: string;
  name: string;
  department: string;
  role: string;
  kpiScore: number;
  workOutputRating: 'S' | 'A' | 'B' | 'C';
  strengths: string;
  improvements: string;
}

// 7. 法务合规
export interface ContractDraftRequest {
  contractType: '采购合同' | '劳动合同' | '保密协议' | '技术开发合同' | '股权转让协议';
  partyA: string;
  partyB: string;
  dealAmount: string;
  keyTerms: string;
}

export interface ContractAuditIssue {
  id: string;
  clauseNo: string;
  originalText: string;
  riskType: '霸王条款' | '违约金陷阱' | '责权不对等' | '模糊对赌';
  severity: '高危' | '中等' | '提示';
  recommendation: string;
}

// 8. 制度建设
export interface RulebookIssue {
  id: string;
  section: string;
  contradiction: string;
  revisionSuggestion: string;
}

export interface CompanyPolicy {
  id: string;
  title: string;
  department: string;
  lastUpdated: string;
  status: '生效中' | '拟修订' | '已作废';
  content: string;
}

export interface SOPStep {
  stepNo: number;
  title: string;
  actor: string;
  action: string;
  deliverable: string;
}

// 9. 风控中心
export interface BusinessAnomaly {
  id: string;
  category: string;
  title: string;
  description: string;
  severity: '特大风险' | '重大风险' | '中等风险';
  probability: string;
  financialImpact: number;
}
export interface PolicyWarning {
  id: string;
  title: string;
  publishDate: string;
  source: string;
  impactLevel: '重大影响' | '中度影响' | '常规关注';
  analysis: string;
  actionRequired: string;
}

export interface ExpenseAnomaly {
  id: string;
  dept: string;
  applicant: string;
  amount: number;
  item: string;
  anomalyReason: string;
  flagType: '同款超市场价30%' | '频发临界报销' | '重复发票';
}

// 10. 发展战略
export interface StrategyGoal {
  target: string;
  period: string;
  allocatedBudget: string;
  keyMilestones: string[];
}
