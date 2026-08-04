import React, { useState, useRef } from 'react';
import {
  Upload,
  Camera,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  FileCode,
  X,
  CheckCircle2,
  Sparkles,
  Paperclip,
  Eye,
} from 'lucide-react';
import { CameraModal } from './CameraModal';
import { VoiceInput } from './VoiceInput';
import { useToast } from './Toast';
import { useTheme } from '../../context/ThemeContext';

export interface UploadedFileItem {
  id: string;
  name: string;
  size: string;
  type: 'image' | 'pdf' | 'excel' | 'doc' | 'other';
  url?: string;
  extractedText?: string;
}

interface FileUploadZoneProps {
  files: UploadedFileItem[];
  onFilesChange: (files: UploadedFileItem[]) => void;
  onExtractedText?: (text: string) => void;
  accept?: string;
  label?: string;
  hint?: string;
  maxFiles?: number;
  className?: string;
  enableCamera?: boolean;
  enableVoice?: boolean;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  files,
  onFilesChange,
  onExtractedText,
  accept = '.pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.txt,.csv',
  label = '上传附件 / 单据 / 图片 / 纸质文档扫描件',
  hint = '支持 PDF、Word、Excel、图片(PNG/JPG)或实时拍摄，单个文件不超过 50MB',
  maxFiles = 5,
  className = '',
  enableCamera = true,
  enableVoice = true,
}) => {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [previewModalUrl, setPreviewModalUrl] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (fileList: File[]) => {
    if (files.length + fileList.length > maxFiles) {
      showToast(`最多支持上传 ${maxFiles} 个附件`, 'warning');
      return;
    }

    const newItems: UploadedFileItem[] = fileList.map((f) => {
      const ext = f.name.split('.').pop()?.toLowerCase() || '';
      let type: UploadedFileItem['type'] = 'other';
      if (['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext)) type = 'image';
      else if (['pdf'].includes(ext)) type = 'pdf';
      else if (['xls', 'xlsx', 'csv'].includes(ext)) type = 'excel';
      else if (['doc', 'docx', 'txt'].includes(ext)) type = 'doc';

      const fileUrl = URL.createObjectURL(f);
      const sizeFormatted = (f.size / (1024 * 1024)).toFixed(2) + ' MB';

      // Simulate OCR / Text extraction based on file name or type
      let simulatedExtracted = '';
      if (type === 'image') {
        simulatedExtracted = `【图片OCR扫描】已智能提取文中字符：发票/凭证号 ${Math.floor(
          Math.random() * 899999 + 100000
        )}，校验码完整，核对金额及开票日期正常。`;
      } else if (type === 'pdf' || type === 'doc') {
        simulatedExtracted = `【文档文本提取】文件《${f.name}》已完成语义解析，识别关键条款3条，合规评级：98分。`;
      } else if (type === 'excel') {
        simulatedExtracted = `【表格数据导入】数据源《${f.name}》已自动转换行列矩阵，共发现45条有效流水记录。`;
      }

      return {
        id: 'file_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
        name: f.name,
        size: sizeFormatted,
        type,
        url: fileUrl,
        extractedText: simulatedExtracted,
      };
    });

    const updated = [...files, ...newItems];
    onFilesChange(updated);
    showToast(`成功添加 ${newItems.length} 个附件！`, 'success');

    if (onExtractedText && newItems[0]?.extractedText) {
      onExtractedText(newItems[0].extractedText);
    }
  };

  const handleCameraCapture = (imageDataUrl: string, fileName: string) => {
    const newItem: UploadedFileItem = {
      id: 'cam_' + Date.now(),
      name: fileName,
      size: '1.24 MB',
      type: 'image',
      url: imageDataUrl,
      extractedText: `【摄像头实拍OCR】照片编号 ${fileName}，已智能抓取票面文字与盖章水印。`,
    };

    const updated = [...files, newItem];
    onFilesChange(updated);
    showToast('照片已添加至附件列表！', 'success');

    if (onExtractedText && newItem.extractedText) {
      onExtractedText(newItem.extractedText);
    }
  };

  const handleRemoveFile = (id: string) => {
    onFilesChange(files.filter((f) => f.id !== id));
    showToast('已移除指定附件', 'info');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const getFileIcon = (type: UploadedFileItem['type']) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-4 h-4 text-emerald-400" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-rose-400" />;
      case 'excel':
        return <FileSpreadsheet className="w-4 h-4 text-emerald-500" />;
      case 'doc':
        return <FileCode className="w-4 h-4 text-blue-400" />;
      default:
        return <Paperclip className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Upload Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`p-4 rounded-2xl border-2 border-dashed transition-all relative flex flex-col items-center justify-center text-center ${
          isDragging
            ? 'border-blue-500 bg-blue-500/10'
            : isDark
            ? 'border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-900/60'
            : 'border-slate-300 hover:border-blue-400 bg-slate-50 hover:bg-blue-50/50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-xl border border-blue-500/20 shadow-xs">
            <Upload className="w-5 h-5" />
          </div>
          {enableCamera && (
            <button
              type="button"
              onClick={() => setIsCameraOpen(true)}
              className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 rounded-xl border border-emerald-500/20 shadow-xs flex items-center gap-1.5 transition-colors text-xs font-semibold"
            >
              <Camera className="w-4 h-4" />
              <span>拍照上传</span>
            </button>
          )}
        </div>

        <div className="space-y-1">
          <p className={`text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            {label}{' '}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-blue-600 hover:underline font-bold"
            >
              点击选择文件
            </button>
          </p>
          <p className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{hint}</p>
        </div>

        {/* Voice Note add-on optional */}
        {enableVoice && (
          <div className={`mt-3 pt-2 border-t w-full flex items-center justify-center gap-2 ${
            isDark ? 'border-slate-800/80' : 'border-slate-200'
          }`}>
            <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>口述备注:</span>
            <VoiceInput
              onTranscript={(txt) => {
                const noteItem: UploadedFileItem = {
                  id: 'voice_' + Date.now(),
                  name: `语音口述备注_${new Date().toLocaleTimeString('zh-CN', { hour12: false })}.mp3`,
                  size: '0.45 MB',
                  type: 'doc',
                  extractedText: `【语音转写内容】：${txt}`,
                };
                onFilesChange([...files, noteItem]);
                showToast('已将语音口述录音转为备注附件！', 'success');
              }}
              label="按住口述录音"
            />
          </div>
        )}
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <div className={`flex items-center justify-between text-xs font-medium px-1 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            <span>已选择附件 ({files.length})</span>
            <span className="text-[10px] text-blue-600 font-semibold">支持AI自动抽取文中信息</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {files.map((file) => (
              <div
                key={file.id}
                className={`p-2.5 border rounded-xl flex items-center justify-between gap-2 text-xs transition-all ${
                  isDark
                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className={`p-2 rounded-lg shrink-0 border ${
                    isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    {getFileIcon(file.type)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`font-medium truncate ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{file.name}</p>
                    <p className={`text-[10px] flex items-center gap-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      <span>{file.size}</span>
                      {file.extractedText && (
                        <span className="text-emerald-600 font-mono flex items-center gap-0.5">
                          <Sparkles className="w-2.5 h-2.5" /> 已智能识别
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {file.url && (
                    <button
                      type="button"
                      onClick={() => setPreviewModalUrl(file.url || null)}
                      className={`p-1 rounded ${
                        isDark ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-800' : 'text-slate-500 hover:text-blue-600 hover:bg-slate-100'
                      }`}
                      title="预览图片"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(file.id)}
                    className={`p-1 rounded ${
                      isDark ? 'text-slate-500 hover:text-rose-400 hover:bg-slate-800' : 'text-slate-400 hover:text-rose-600 hover:bg-slate-100'
                    }`}
                    title="移除文件"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Camera Capture Modal */}
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCameraCapture}
      />

      {/* Image Preview Modal */}
      {previewModalUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewModalUrl(null)}
        >
          <div className="relative max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2">
            <button
              onClick={() => setPreviewModalUrl(null)}
              className="absolute top-4 right-4 p-2 bg-black/60 text-white rounded-full hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={previewModalUrl} alt="Preview" className="w-full h-auto max-h-[80vh] object-contain rounded-xl" />
          </div>
        </div>
      )}
    </div>
  );
};
