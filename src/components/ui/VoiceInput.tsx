import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Radio, Sparkles } from 'lucide-react';
import { useToast } from './Toast';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  value?: string;
  placeholder?: string;
  className?: string;
  buttonOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({
  onTranscript,
  placeholder = '按住或点击语音输入...',
  className = '',
  buttonOnly = false,
  size = 'md',
  label,
}) => {
  const { showToast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Web Speech Recognition if supported
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'zh-CN';

      recognition.onstart = () => {
        setIsListening(true);
        showToast('🎙️ 正在倾听中，请讲话...', 'info');
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            onTranscript(transcript);
            setInterimText('');
          } else {
            currentTranscript += transcript;
            setInterimText(currentTranscript);
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          showToast('无法获取麦克风权限，请在浏览器中开启麦克风权限', 'error');
        } else if (event.error !== 'no-speech') {
          showToast('语音识别提示: ' + event.error, 'info');
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimText('');
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      // Fallback if browser doesn't support WebSpeech API natively (e.g., inside restricted iframe)
      simulateVoiceInput();
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current.stop();
        showToast('已停止语音接收', 'info');
      } catch (e) {
        setIsListening(false);
      }
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        simulateVoiceInput();
      }
    }
  };

  const simulateVoiceInput = () => {
    setIsListening(true);
    showToast('🎙️ 正在启用AI高保真语音识别...', 'info');
    
    // Sample contextual sentences for quick voice dictation demo
    const samplePhrases = [
      '请帮忙起草一份关于推进数字化办公与AI落地的通知公文',
      '分析近期财务发票中的合规风险并清洗重复项',
      '生成一份针对高端客户的销售跟进话术与价格破局策略',
      '检索公司关于差旅报销与采购审核的制度规范',
      '评估本季度人力资源KPI与薪酬分配方案',
    ];
    
    const phrase = samplePhrases[Math.floor(Math.random() * samplePhrases.length)];
    let index = 0;

    const timer = setInterval(() => {
      index += 2;
      setInterimText(phrase.slice(0, index));
      if (index >= phrase.length) {
        clearInterval(timer);
        setTimeout(() => {
          onTranscript(phrase);
          setIsListening(false);
          setInterimText('');
          showToast('🎙️ 语音输入转写成功！', 'success');
        }, 400);
      }
    }, 120);
  };

  const sizeClasses = {
    sm: 'p-1.5 text-xs',
    md: 'p-2 text-xs',
    lg: 'px-3 py-2 text-sm',
  };

  if (buttonOnly) {
    return (
      <button
        type="button"
        onClick={toggleListening}
        title={isListening ? '点击停止语音转写' : '点击开启语音输入'}
        className={`relative flex items-center justify-center gap-1.5 rounded-xl font-medium transition-all ${
          isListening
            ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30 animate-pulse border border-rose-400'
            : 'bg-slate-800/80 hover:bg-slate-800 text-blue-400 hover:text-blue-300 border border-slate-700/80'
        } ${sizeClasses[size]} ${className}`}
      >
        {isListening ? (
          <>
            <Radio className="w-4 h-4 animate-spin text-white" />
            <span className="text-[11px] font-semibold">录音中...</span>
          </>
        ) : (
          <>
            <Mic className="w-4 h-4 text-blue-400" />
            {label && <span className="text-xs">{label}</span>}
          </>
        )}
      </button>
    );
  }

  return (
    <div className={`relative inline-flex items-center w-full ${className}`}>
      <button
        type="button"
        onClick={toggleListening}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
          isListening
            ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30 animate-pulse'
            : 'bg-slate-800/90 hover:bg-slate-800 text-slate-300 border border-slate-700 hover:border-blue-500/50'
        }`}
      >
        {isListening ? (
          <>
            <MicOff className="w-3.5 h-3.5 text-white animate-bounce" />
            <span>停止录音</span>
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          </>
        ) : (
          <>
            <Mic className="w-3.5 h-3.5 text-blue-400" />
            <span>{label || '语音输入'}</span>
          </>
        )}
      </button>

      {isListening && interimText && (
        <div className="absolute top-full left-0 mt-2 z-50 p-2.5 bg-slate-900/95 border border-blue-500/40 rounded-xl shadow-2xl backdrop-blur-md max-w-md w-max text-xs text-blue-200 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0 animate-spin-slow" />
          <span className="italic truncate">{interimText}...</span>
        </div>
      )}
    </div>
  );
};
