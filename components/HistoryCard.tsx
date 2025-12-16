'use client';

import { useState } from 'react';
import { Twitter, Linkedin, Instagram, FileText, Calendar, Copy, Check, Maximize2, X, Clock } from 'lucide-react';

export interface HistoryItem {
    id: string;
    originalText: string;
    generatedText: string;
    platform: string;
    createdAt: Date;
}

export default function HistoryCard({ item }: { item: HistoryItem }) {
    const [isCopied, setIsCopied] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const copyToClipboard = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(item.generatedText);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const getPlatformIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'twitter': return <Twitter size={16} className="text-blue-400" />;
            case 'linkedin': return <Linkedin size={16} className="text-blue-600" />;
            case 'instagram': return <Instagram size={16} className="text-pink-500" />;
            default: return <FileText size={16} className="text-gray-400" />;
        }
    };

    const getPlatformColor = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'twitter': return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
            case 'linkedin': return 'bg-blue-600/10 border-blue-600/20 text-blue-500';
            case 'instagram': return 'bg-pink-500/10 border-pink-500/20 text-pink-400';
            default: return 'bg-gray-500/10 border-gray-500/20 text-gray-400';
        }
    };

    return (
        <>
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1 flex flex-col h-[320px] relative">

                {/* Floating Actions */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                    <button
                        onClick={copyToClipboard}
                        className="p-2 bg-black/60 backdrop-blur-md text-white rounded-lg hover:bg-blue-600 transition-colors border border-white/10 shadow-lg"
                        title="Copy to Clipboard"
                    >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                    <button
                        onClick={() => setShowModal(true)}
                        className="p-2 bg-black/60 backdrop-blur-md text-white rounded-lg hover:bg-purple-600 transition-colors border border-white/10 shadow-lg"
                        title="View Details"
                    >
                        <Maximize2 size={14} />
                    </button>
                </div>

                {/* Card Header */}
                <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${getPlatformColor(item.platform)}`}>
                        {getPlatformIcon(item.platform)}
                        <span className="text-xs font-bold uppercase tracking-wide">{item.platform}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Calendar size={12} />
                        {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                </div>

                {/* Card Body (Scrollable) */}
                <div className="flex-1 p-5 overflow-y-auto custom-scrollbar bg-black/20">
                    <p className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed font-medium">
                        {item.generatedText}
                    </p>
                </div>

                {/* Card Footer (Topic) */}
                <div className="p-4 bg-white/[0.02] border-t border-white/5">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Topic / Source</span>
                        <p className="text-xs text-gray-400 truncate font-medium" title={item.originalText}>
                            {item.originalText}
                        </p>
                    </div>
                </div>
            </div>

            {/* Details Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-200">

                        {/* Modal Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                            <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                <span className={`p-2 rounded-lg ${getPlatformColor(item.platform)} bg-opacity-20`}>
                                    {getPlatformIcon(item.platform)}
                                </span>
                                Content Details
                            </h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">

                            {/* Metadata */}
                            <div className="flex gap-6 text-sm text-gray-400 border-b border-white/5 pb-6">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} />
                                    {new Date(item.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} />
                                    {new Date(item.createdAt).toLocaleTimeString()}
                                </div>
                            </div>

                            {/* Source Text */}
                            <div>
                                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <FileText size={14} /> Source Content
                                </h4>
                                <div className="bg-white/5 rounded-xl p-4 text-gray-300 text-sm leading-relaxed border border-white/5">
                                    {item.originalText}
                                </div>
                            </div>

                            {/* Generated Result */}
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                                        <Check size={14} /> Generated Result
                                    </h4>
                                    <button
                                        onClick={copyToClipboard}
                                        className="text-xs flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10"
                                    >
                                        {isCopied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                                        {isCopied ? 'Copied' : 'Copy Result'}
                                    </button>
                                </div>
                                <div className="bg-black/40 rounded-xl p-6 text-gray-200 text-base leading-relaxed border border-white/10 shadow-inner whitespace-pre-wrap">
                                    {item.generatedText}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
