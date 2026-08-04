import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, RefreshCw, Check, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { useToast } from './Toast';
import { useTheme } from '../../context/ThemeContext';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (imageDataUrl: string, fileName: string) => void;
  title?: string;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  isOpen,
  onClose,
  onCapture,
  title = '拍照拍摄与智能识别',
}) => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
      setCapturedImage(null);
      setCameraError(null);
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, facingMode]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setCameraError('无法直接启动摄像头或未获取相机权限。别担心，您可以从本地文件或预设拍照样例中选择！');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const handleTakeSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setCapturedImage(dataUrl);
      showToast('📸 拍照成功！请确认后提交', 'success');
    }
  };

  const handleConfirm = () => {
    if (!capturedImage) return;
    const fileName = `camera_photo_${Date.now()}.jpg`;
    onCapture(capturedImage, fileName);
    onClose();
  };

  // Preset sample photo simulation for browser environments with restricted camera access
  const handleSelectSample = (sampleType: string) => {
    // Generate an illustrative canvas image
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 800, 600);
      
      // Decorative border & header
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 4;
      ctx.strokeRect(30, 30, 740, 540);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(`智能拍摄样本: ${sampleType}`, 60, 80);
      
      ctx.fillStyle = '#94a3b8';
      ctx.font = '20px sans-serif';
      ctx.fillText(`拍照时间: ${new Date().toLocaleString()}`, 60, 120);
      ctx.fillText(`识别算法: Enterprise Vision OCR v4.2`, 60, 150);
      
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(60, 180, 680, 320);
      ctx.strokeStyle = '#334155';
      ctx.strokeRect(60, 180, 680, 320);
      
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`[拍摄凭证/文档细节包含以下信息]`, 90, 220);
      
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '18px monospace';
      ctx.fillText(`编号/名称: SAMPLE_DOC_${Math.floor(Math.random()*89999+10000)}`, 90, 270);
      ctx.fillText(`扫描归属: ${sampleType} 实拍备份`, 90, 310);
      ctx.fillText(`审核结果: 图像清晰，防伪水印与签名校验完整`, 90, 350);
      ctx.fillText(`AI智能抽取文字状态: 100% 自动对齐匹配`, 90, 390);

      const dataUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUrl);
      showToast(`已生成【${sampleType}】快照，请点击确认使用`, 'info');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fadeIn ${
      isDark ? 'bg-slate-950/80' : 'bg-slate-900/40'
    }`}>
      <div className={`border rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl flex flex-col ${
        isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        {/* Header */}
        <div className={`px-5 py-4 border-b flex items-center justify-between ${
          isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-500/10 text-blue-500 rounded-xl border border-blue-500/20">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
              <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>实时调用摄像头获取清晰图像凭证与单据</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${
              isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Camera View / Captured Image */}
        <div className="p-5 flex-1 flex flex-col items-center justify-center bg-black/40 min-h-[320px]">
          {capturedImage ? (
            <div className="relative w-full rounded-xl overflow-hidden border border-blue-500/40 shadow-lg">
              <img src={capturedImage} alt="Captured" className="w-full h-[280px] object-contain bg-slate-950" />
              <div className="absolute top-3 right-3 px-3 py-1 bg-emerald-500/90 text-white rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md">
                <Check className="w-3.5 h-3.5" /> 照片已捕获
              </div>
            </div>
          ) : cameraError ? (
            <div className="w-full text-center p-4 space-y-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <span>{cameraError}</span>
              </div>
              <p className="text-xs text-slate-400">快速选择实拍快照样例：</p>
              <div className="grid grid-cols-3 gap-2">
                {['增值税发票据', '合同纸质盖章件', '名片/证件快照'].map((sample) => (
                  <button
                    key={sample}
                    onClick={() => handleSelectSample(sample)}
                    className="p-3 bg-slate-800/80 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/50 rounded-xl text-xs text-slate-200 transition-all flex flex-col items-center gap-1.5"
                  >
                    <ImageIcon className="w-4 h-4 text-blue-400" />
                    <span>{sample}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative w-full h-[280px] bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center border border-slate-800">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-8 inset-y-6 border-2 border-dashed border-blue-500/40 rounded-xl pointer-events-none flex items-center justify-center">
                <span className="text-[10px] text-blue-400/70 bg-slate-950/80 px-2 py-1 rounded-md">
                  对准要拍照的文档 / 发票 / 合同
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          {!capturedImage ? (
            <>
              <button
                type="button"
                onClick={() => setFacingMode(facingMode === 'user' ? 'environment' : 'user')}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>切换镜头</span>
              </button>

              <button
                type="button"
                onClick={handleTakeSnapshot}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>点击拍照</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setCapturedImage(null)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>重拍</span>
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all"
              >
                <Check className="w-4 h-4" />
                <span>确认并使用照片</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
