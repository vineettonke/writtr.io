'use client';

import React, { useState } from 'react';
import {
  Copy,
  Check,
  Twitter,
  Linkedin,
  Instagram,
  Zap,
  Layout,
  X,
  Wand2
} from 'lucide-react';

// --- Types ---
type Platform = 'twitter' | 'linkedin' | 'instagram';
type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

// --- Internal Toast Component ---
const ToastContainer = ({ toasts, removeToast }: { toasts: Toast[], removeToast: (id: number) => void }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          onClick={() => removeToast(toast.id)}
          className={`
            pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl cursor-pointer
            transform transition-all duration-300 hover:scale-105 animate-in slide-in-from-bottom-5
            ${toast.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : ''}
            ${toast.type === 'error' ? 'bg-red-500/10 border border-red-500/20 text-red-400' : ''}
            ${toast.type === 'info' ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400' : ''}
            backdrop-blur-md border
          `}
        >
          {toast.type === 'success' && <Check size={16} />}
          {toast.type === 'error' && <X size={16} />}
          {toast.type === 'info' && <Zap size={16} />}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

export default function RemixGenerator() {
  const [inputText, setInputText] = useState('');
  const [platform, setPlatform] = useState<Platform>('twitter');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toast Helpers
  const addToast = (message: string, type: ToastType = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const platforms: { id: Platform; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'twitter', label: 'Twitter Thread', icon: <Twitter size={18} />, color: 'from-blue-400 to-blue-600' },
    { id: 'linkedin', label: 'LinkedIn Post', icon: <Linkedin size={18} />, color: 'from-blue-600 to-blue-800' },
    { id: 'instagram', label: 'Instagram Caption', icon: <Instagram size={18} />, color: 'from-pink-500 to-purple-600' },
  ];

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      addToast('Please enter some content to remix!', 'error');
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Replace with your actual API call
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText, platform }),
      });

      const data = await response.json();

      if (data.error) {
        addToast(data.error, 'error');
        return;
      }

      setGeneratedContent(data.result);
      addToast('Content generated successfully!', 'success');
    } catch (error) {
      console.error('Error:', error);
      addToast('Something went wrong. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!generatedContent) return;
    navigator.clipboard.writeText(generatedContent);
    setIsCopied(true);
    addToast('Copied to clipboard!', 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl mx-auto">
        {/* --- LEFT: Input Section --- */}
        <div className="flex flex-col gap-6">

          {/* Step 1: Input */}
          <div className="group bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07]">
            <h2 className="text-lg font-semibold mb-4 text-white flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold border border-blue-500/30">1</span>
              Source Material
            </h2>
            <div className="relative">
              <textarea
                className="w-full h-64 bg-black/40 border border-white/10 rounded-2xl p-5 text-gray-200 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent resize-none transition-all font-sans leading-relaxed"
                placeholder="Paste your blog post, article, or rough notes here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <div className="absolute bottom-4 right-4 text-xs text-gray-600 font-medium bg-black/60 px-2 py-1 rounded-md">
                {inputText.length} chars
              </div>
            </div>
          </div>

          {/* Step 2: Controls */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">
            <h2 className="text-lg font-semibold mb-4 text-white flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-sm font-bold border border-purple-500/30">2</span>
              Select Format
            </h2>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id)}
                  className={`
                    relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all duration-200 group
                    ${platform === p.id
                      ? 'bg-white/10 border-white/30 text-white shadow-lg shadow-purple-500/10'
                      : 'bg-transparent border-white/5 text-gray-500 hover:bg-white/5 hover:border-white/10 hover:text-gray-300'}
                  `}
                >
                  <div className={`
                    p-2 rounded-full transition-all duration-300
                    ${platform === p.id ? `bg-gradient-to-br ${p.color} text-white` : 'bg-white/5 text-current group-hover:scale-110'}
                  `}>
                    {p.icon}
                  </div>
                  <span className="text-xs font-medium">{p.label}</span>

                  {platform === p.id && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !inputText}
              className={`
                w-full relative overflow-hidden rounded-xl font-bold py-4 text-white shadow-xl transition-all duration-300
                ${!inputText ? 'opacity-50 cursor-not-allowed bg-gray-800' : 'hover:scale-[1.02] active:scale-[0.98] group'}
              `}
            >
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transition-opacity duration-300 ${isLoading ? 'opacity-80' : 'opacity-100'}`} />

              {/* Animated shine effect */}
              {!isLoading && inputText && (
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
              )}

              <span className="relative z-20 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Zap className="animate-pulse" size={20} />
                    Remixing Magic...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    Generate Content
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* --- RIGHT: Output Section --- */}
        <div className="flex flex-col h-full">
          <div className={`
            relative flex flex-col h-full min-h-[500px] bg-white/5 backdrop-blur-xl p-1 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300
            ${generatedContent ? 'border-green-500/30' : 'hover:border-white/20'}
          `}>
            {/* Header of Preview Card */}
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h2 className="text-lg font-semibold text-white flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold border border-green-500/30">3</span>
                Result
              </h2>
              {generatedContent && (
                <div className="flex gap-2">
                  <button
                    onClick={() => setGeneratedContent('')}
                    className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    title="Clear"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
            </div>

            {/* Content Area */}
            <div className="flex-1 p-5 relative">
              {generatedContent ? (
                <div className="h-full flex flex-col animate-in fade-in zoom-in-95 duration-500">
                  <div className="flex-1 bg-black/40 rounded-xl p-6 border border-white/5 overflow-y-auto custom-scrollbar">
                    {/* Mock Platform Styling */}
                    <div className="flex items-center gap-3 mb-4 opacity-70">
                      <div className={`p-1.5 rounded-md bg-gradient-to-br ${platforms.find(p => p.id === platform)?.color || 'from-gray-500 to-gray-600'}`}>
                        {platforms.find(p => p.id === platform)?.icon}
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                        {platform} Preview
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap text-gray-200 font-medium leading-relaxed">
                      {generatedContent}
                    </p>
                  </div>

                  <button
                    onClick={copyToClipboard}
                    className="mt-4 w-full bg-white/5 text-white font-medium py-3 rounded-xl hover:bg-white/10 transition-all border border-white/5 hover:border-white/10 flex items-center justify-center gap-2 group active:scale-[0.98]"
                  >
                    {isCopied ? <Check size={18} className="text-green-400" /> : <Copy size={18} className="text-gray-400 group-hover:text-white" />}
                    <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
                  </button>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-600 p-8 text-center border-2 border-dashed border-white/5 rounded-2xl m-4 bg-black/20">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse">
                    <Layout size={32} className="opacity-50" />
                  </div>
                  <p className="text-lg font-medium text-gray-400">Ready to Remix</p>
                  <p className="text-sm mt-2 max-w-xs">Your generated content will appear here, formatted for your chosen platform.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toast Container rendered via Portal or here directly */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}