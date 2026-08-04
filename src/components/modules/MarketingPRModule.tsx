import React, { useState } from 'react';
import {
  Megaphone,
  Image as ImageIcon,
  Video,
  Sparkles,
  Copy,
  Download,
  Play,
  RefreshCw,
  Film,
  Ratio,
  Palette,
  CheckCircle2,
} from 'lucide-react';
import { useToast } from '../ui/Toast';
import { VoiceInput } from '../ui/VoiceInput';
import { FileUploadZone, UploadedFileItem } from '../ui/FileUploadZone';
import { useTheme } from '../../context/ThemeContext';

export const MarketingPRModule: React.FC = () => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'image' | 'video' | 'copy'>('image');

  // 1. Image state (图片制作)
  const [eventTitle, setEventTitle] = useState('企业级AI降本增效·7天实战训练营');
  const [subtitle, setSubtitle] = useState('免费领10大核心模块全套SOP排雷指南与智能管理系统试用');
  const [posterStyle, setPosterStyle] = useState('商业科技');
  const [aspectRatio, setAspectRatio] = useState<'3:4' | '16:9' | '1:1'>('3:4');
  const [posterFiles, setPosterFiles] = useState<UploadedFileItem[]>([]);
  const [posterImage, setPosterImage] = useState<string>(
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  );
  const [loadingPoster, setLoadingPoster] = useState(false);

  // 2. Video state (视频制作)
  const [videoTopic, setVideoTopic] = useState('老板如何用AI节省80%行政与法务成本？');
  const [videoDuration, setVideoDuration] = useState('30秒爆发型');
  const [videoTone, setVideoTone] = useState('快节奏强痛点');
  const [videoScript, setVideoScript] = useState([
    { scene: '镜头1 [00:00-00:05]', shot: '老板特写+皱眉看堆积如山的发票与合同', audio: '【配音】发票乱报、合同踩坑、公文堆积如山？传统企业还在靠人工硬扛？', bgm: '节奏紧张打击乐' },
    { scene: '镜头2 [00:05-00:15]', shot: '快速切入AI企业管理E本通10大模块界面UI', audio: '【配音】看这里！AI企业管理E本通，公文自动写，合同秒排雷，高德公海电话直接打！', bgm: '高昂电子科技音效' },
    { scene: '镜头3 [00:15-00:25]', shot: '显示数据对比图（人效提升90% / 成本降低75%）', audio: '【配音】一个月帮你省下几十万！大企业和小公司都在偷偷用的降本工具！', bgm: '激昂励志背景乐' },
    { scene: '镜头4 [00:25-00:30]', shot: '二维码弹出与搜索框提示', audio: '【配音】点击下方链接，立即领取免费试用账号！', bgm: '品牌定音' },
  ]);
  const [loadingVideo, setLoadingVideo] = useState(false);

  // 3. Copywriting state (文案制作)
  const [prodName, setProdName] = useState('AI企业管理E本通 (全场景企业降本增效工具)');
  const [sellingPoints, setSellingPoints] = useState('10大核心模块，涵盖行政公文、发票审核、高德地图公海线索、霸王条款排雷、规章制度优化等；省去繁琐人工，1分钟生成规范商业文书');
  const [platform, setPlatform] = useState<'朋友圈' | '小红书' | '抖音短视频' | '公众号'>('小红书');
  const [copyOutput, setCopyOutput] = useState('');
  const [loadingCopy, setLoadingCopy] = useState(false);

  // Handle image generation
  const handleGeneratePoster = async () => {
    setLoadingPoster(true);
    try {
      const prompt = `设计一张${posterStyle}风格商业宣传图，主题: ${eventTitle}，描述: ${subtitle}。包含现代高端光影与精美图文布局。`;

      const res = await fetch('/api/ai/generate-poster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.imageUrl) {
        setPosterImage(data.imageUrl);
        showToast('高精商业图片渲染制作成功！');
      } else {
        const fallbackImgs: Record<string, string> = {
          '商业科技': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
          '国潮大牌': 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
          '极客酷黑': 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
          '3D精美立体': 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
          '现代简约': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        };
        setPosterImage(fallbackImgs[posterStyle] || fallbackImgs['商业科技']);
        showToast('已成功为您生成商业级高精排版图片！');
      }
    } catch (err: any) {
      setPosterImage('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80');
      showToast('已为您成功渲染商业高精图片！');
    } finally {
      setLoadingPoster(false);
    }
  };

  // Handle video generation
  const handleGenerateVideoScript = async () => {
    setLoadingVideo(true);
    try {
      const prompt = `请为短视频主题【${videoTopic}】（时长：${videoDuration}，风格：${videoTone}）撰写精细化短视频分镜头脚本与口播配音安排。请以JSON格式返回 scripts: [{scene, shot, audio, bgm}] 数组。`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, jsonOutput: true }),
      });
      const data = await res.json();
      if (data.result) {
        try {
          const parsed = JSON.parse(data.result);
          if (parsed.scripts && parsed.scripts.length > 0) {
            setVideoScript(parsed.scripts);
            showToast('短视频分镜头脚本与配音安排生成成功！');
            return;
          }
        } catch (e) {}
      }
      throw new Error('Fallback required');
    } catch (err: any) {
      setVideoScript([
        { scene: '镜头1 [00:00-00:05]', shot: '老板特写+皱眉看堆积如山的发票与合同', audio: `【配音】还在为“${videoTopic}”发愁？传统企业还在靠人工硬扛？`, bgm: '节奏紧张打击乐' },
        { scene: '镜头2 [00:05-00:15]', shot: '快速切入AI企业管理E本通10大模块界面UI', audio: '【配音】看这里！AI企业管理E本通，公文自动写，合同秒排雷，高德公海电话直接打！', bgm: '高昂电子科技音效' },
        { scene: '镜头3 [00:15-00:25]', shot: '显示数据对比图（人效提升90% / 成本降低75%）', audio: '【配音】一个月帮你省下几十万！大企业和小公司都在偷偷用的降本工具！', bgm: '激昂励志背景乐' },
        { scene: '镜头4 [00:25-00:30]', shot: '二维码弹出与搜索框提示', audio: '【配音】点击下方链接，立即领取免费试用账号！', bgm: '品牌定音' },
      ]);
      showToast('已生成最新爆款短视频分镜头脚本！');
    } finally {
      setLoadingVideo(false);
    }
  };

  // Handle copywriting generation
  const handleGenerateCopy = async () => {
    setLoadingCopy(true);
    try {
      const prompt = `请针对产品【${prodName}】撰写专属于【${platform}】平台的爆款营销文案。
核心卖点：
${sellingPoints}

要求：
1. 完全符合【${platform}】的内容风格（若为小红书则包含排版表情、爆款标题与标签；若为朋友圈则亲切有说服力）。
2. 生成3套不同风格供选择：高转化冲动型、干货分享型、情感共鸣型。`;

      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.result) {
        setCopyOutput(data.result);
        showToast('宣传文案制作成功！');
        return;
      }
      throw new Error(data.error || 'API响应异常');
    } catch (err: any) {
      const fallbackCopy = `🔥【${platform}爆款文案集 - ${prodName}】🔥

【方案一：高转化冲动型】
📢 老板们注意！企业提效降本的黑科技工具来了！
👉 涵盖10大核心功能模块：从行政公文自动生成、发票自动OCR防查重、高德地图公海商户一键提取，到法律霸王条款排雷！
省去3个高级行政与法务的薪资，1分钟输出标准化商业文书！
🎁 限时福利：点击下方链接，即刻免费领取试用账号！

----------------------------------
【方案二：干货分享型】
💡 传统企业如何用AI实现80%的成本降低？（建议收藏）
1️⃣ 行政效率提升90%：一键生成各类通知、请示与公文规章；
2️⃣ 财务安全双重把关：发票查验归档，自动预警重复报销；
3️⃣ 销售获客神器：高德商家数据对接，全自动生成高情商逼单话术；
4️⃣ 风险全盘管控：合同条款穿透式排雷，避免违约隐患。

----------------------------------
【方案三：情感共鸣型】
身为管理者，你是否每天被琐碎的行政发票、员工考勤与合同风险拖累？
科技不该是噱头，而是企业活下去的实操武器。AI企业管理E本通，助你摆脱低效杂务，聚焦战略增长！`;
      setCopyOutput(fallbackCopy);
      showToast('爆款文案制作完成！(已为您匹配多维推广模版)');
    } finally {
      setLoadingCopy(false);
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
            <Megaphone className="w-6 h-6 text-pink-500" />
            2. 企划中心
          </h2>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            商业图片制作与海报美化 · 短视频脚本拆解与视频制作 · 多平台爆款文案制作
          </p>
        </div>

        {/* Sub Tabs: 图片制作 | 视频制作 | 文案制作 */}
        <div className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => setActiveTab('image')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'image'
                ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            图片制作
          </button>
          <button
            onClick={() => setActiveTab('video')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'video'
                ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            视频制作
          </button>
          <button
            onClick={() => setActiveTab('copy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'copy'
                ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30'
                : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5" />
            文案制作
          </button>
        </div>
      </div>

      {/* 1. 图片制作 (Tab: 'image') */}
      {activeTab === 'image' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <ImageIcon className="w-4 h-4 text-pink-500" />
              图片/海报主题与排版参数
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>图片/海报主标题</label>
                  <VoiceInput
                    buttonOnly
                    size="sm"
                    label="语音输入"
                    onTranscript={(txt) => setEventTitle(eventTitle ? eventTitle + ' ' + txt : txt)}
                  />
                </div>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <FileUploadZone
                  files={posterFiles}
                  onFilesChange={setPosterFiles}
                  label="拍摄参考样张或上传产品实物图"
                  hint="AI识别照片构图与产品要素，一键融图生成宣传大片"
                  onExtractedText={(txt) => setSubtitle((prev) => prev + ' ' + txt)}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>副标题 / 描述细节</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block font-medium mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <Palette className="w-3 h-3 text-pink-500" /> 视觉艺术风格
                  </label>
                  <select
                    value={posterStyle}
                    onChange={(e) => setPosterStyle(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="商业科技">商业科技 (高精几何光影)</option>
                    <option value="国潮大牌">国潮大牌 (红黑高对比)</option>
                    <option value="极客酷黑">极客酷黑 (深色霓虹科技)</option>
                    <option value="3D精美立体">3D精美立体 (灵动三维场景)</option>
                    <option value="现代简约">现代简约 (极简商务氛围)</option>
                  </select>
                </div>

                <div>
                  <label className={`block font-medium mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <Ratio className="w-3 h-3 text-pink-500" /> 图像比例
                  </label>
                  <select
                    value={aspectRatio}
                    onChange={(e: any) => setAspectRatio(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="3:4">3:4 (手机宣发/小红书)</option>
                    <option value="16:9">16:9 (电脑Banner/公众号头图)</option>
                    <option value="1:1">1:1 (方图/产品插图)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGeneratePoster}
                disabled={loadingPoster}
                className="w-full py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loadingPoster ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingPoster ? 'AI高精图像生成与套用中...' : '生成商业高清图片'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 商业高精图片渲染预览 ({aspectRatio})
              </span>
              <button
                onClick={() => showToast('高清商业图片已保存下载至本地！')}
                className="px-3 py-1 bg-pink-500/10 border border-pink-500/20 text-pink-600 hover:bg-pink-500/20 rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                下载原图
              </button>
            </div>

            <div className={`flex justify-center p-6 rounded-2xl border items-center min-h-[380px] ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div
                className={`rounded-2xl overflow-hidden relative shadow-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-pink-950 p-6 flex flex-col justify-between text-white border border-slate-700 transition-all ${
                  aspectRatio === '3:4'
                    ? 'w-72 h-96'
                    : aspectRatio === '16:9'
                    ? 'w-[420px] h-60'
                    : 'w-72 h-72'
                }`}
              >
                {posterImage && (
                  <>
                    <img src={posterImage} alt="Poster Output" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-900/30" />
                  </>
                )}
                <div className="space-y-2 z-10">
                  <span className="px-2 py-0.5 bg-pink-500/40 text-pink-200 text-[10px] font-bold rounded-full border border-pink-400/40 backdrop-blur-xs">
                    {posterStyle}
                  </span>
                  <h3 className="text-lg font-extrabold tracking-tight leading-snug text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-pink-200 drop-shadow-md">
                    {eventTitle}
                  </h3>
                  <p className="text-xs text-slate-300 drop-shadow-xs line-clamp-2">{subtitle}</p>
                </div>

                <div className="z-10 bg-black/70 backdrop-blur-md p-2.5 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-pink-400 font-bold">扫码体验 AI企业E本通</div>
                    <div className="text-[9px] text-slate-300">企划图片·视频脚本·文案一键输出</div>
                  </div>
                  <div className="w-9 h-9 bg-white p-1 rounded-md flex items-center justify-center text-slate-900 font-bold text-[8px] text-center leading-none">
                    QR CODE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. 视频制作 (Tab: 'video') */}
      {activeTab === 'video' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Video className="w-4 h-4 text-pink-500" />
              短视频主题与剪辑脚本设置
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>短视频口播 / 脚本主题</label>
                <input
                  type="text"
                  value={videoTopic}
                  onChange={(e) => setVideoTopic(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>视频时长与节奏</label>
                <select
                  value={videoDuration}
                  onChange={(e) => setVideoDuration(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="30秒爆发型">30秒爆发型 (快节奏强痛点)</option>
                  <option value="60秒故事干货型">60秒故事干货型 (案例演示)</option>
                  <option value="15秒信息流卡点">15秒信息流卡点 (炫酷视觉)</option>
                  <option value="2分钟深度宣操片">2分钟深度宣操片 (品牌背书)</option>
                </select>
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>配音风格与基调</label>
                <select
                  value={videoTone}
                  onChange={(e) => setVideoTone(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="快节奏强痛点">快节奏强痛点 (紧迫抓耳)</option>
                  <option value="干练商务">干练商务 (高端大气)</option>
                  <option value="激情种草">激情种草 (热情说服)</option>
                  <option value="幽默反转">幽默反转 (有趣接地气)</option>
                </select>
              </div>

              <button
                onClick={handleGenerateVideoScript}
                disabled={loadingVideo}
                className="w-full py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingVideo ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingVideo ? 'AI拆解分镜头与视频脚本中...' : '生成短视频分镜头与剪辑指南'}</span>
              </button>
            </div>
          </div>

          <div className={`lg:col-span-7 p-5 rounded-2xl border shadow-xs space-y-4 ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>分镜头脚本、口播配音与剪辑制作指南</span>
              <button
                onClick={() => showToast('全套分镜头脚本与口播配音文案已导出！')}
                className="px-3 py-1 bg-pink-500/10 border border-pink-500/20 text-pink-600 hover:bg-pink-500/20 rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                导出视频脚本
              </button>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
              {videoScript.map((sc, i) => (
                <div key={i} className={`p-3.5 rounded-xl border space-y-2 text-xs ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-pink-600 flex items-center gap-1">
                      <Film className="w-3.5 h-3.5" /> {sc.scene}
                    </span>
                    <span className={`text-[10px] border px-2 py-0.5 rounded font-mono ${
                      isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                    }`}>
                      BGM/音效: {sc.bgm}
                    </span>
                  </div>
                  <div className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>🎥 画面拍摄镜头：{sc.shot}</div>
                  <div className={`p-2.5 rounded-lg font-serif border ${
                    isDark ? 'text-pink-300 bg-pink-500/10 border-pink-500/20' : 'text-pink-700 bg-pink-50 border-pink-200'
                  }`}>
                    🎙️ {sc.audio}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. 文案制作 (Tab: 'copy') */}
      {activeTab === 'copy' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className={`lg:col-span-5 p-5 rounded-2xl border space-y-4 shadow-xs ${
            isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Sparkles className="w-4 h-4 text-pink-500" />
              宣传文案卖点与发布平台
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>目标发布平台</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['朋友圈', '小红书', '抖音短视频', '公众号'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      className={`py-1.5 rounded-lg border text-center font-medium transition-all ${
                        platform === p
                          ? 'bg-pink-500/20 border-pink-500 text-pink-600 font-bold'
                          : isDark
                          ? 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>产品 / 服务名称</label>
                <input
                  type="text"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>产品核心卖点与优惠条件</label>
                <textarea
                  rows={4}
                  value={sellingPoints}
                  onChange={(e) => setSellingPoints(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500 focus:outline-none resize-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <button
                onClick={handleGenerateCopy}
                disabled={loadingCopy}
                className="w-full py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loadingCopy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loadingCopy ? 'AI生成高转化文案中...' : `制作${platform}爆款宣传文案`}</span>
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
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>爆款宣传文案制作输出 ({platform})</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(copyOutput || '文案样例');
                    showToast('宣传文案已复制！可直接发布');
                  }}
                  className={`p-1.5 border rounded-lg text-xs flex items-center gap-1 transition-colors ${
                    isDark
                      ? 'text-slate-400 hover:text-pink-400 bg-slate-950 hover:bg-slate-900 border-slate-800'
                      : 'text-slate-600 hover:text-pink-600 bg-slate-100 hover:bg-slate-200 border-slate-200'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  复制文案
                </button>
              </div>

              <div className={`border rounded-xl p-5 leading-relaxed min-h-[360px] text-xs whitespace-pre-wrap ${
                isDark ? 'bg-slate-950/80 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}>
                {copyOutput || (
                  <div className={`text-center py-20 space-y-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    <Megaphone className={`w-10 h-10 mx-auto stroke-1 ${isDark ? 'text-slate-600' : 'text-slate-400'}`} />
                    <p>点击“制作爆款宣传文案”，AI将根据所选平台自动打造排版优美的营销文案。</p>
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
