'use client';

import { Sparkles, History, CreditCard, Check, X } from 'lucide-react';
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { useState } from 'react';

interface NavbarClientProps {
    credits: number;
    plan: string;
}

export default function NavbarClient({ credits, plan }: NavbarClientProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <header className="w-full sticky top-0 z-50 backdrop-blur-md border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <a href="/" className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all duration-300">
                            <Sparkles size={20} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Writtr<span className="text-blue-500">.io</span>
                        </h1>
                    </a>

                    <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
                        {['Features', 'Pricing', 'Showcase'].map((item) => (
                            <a key={item} href={item === 'Pricing' ? '/pricing' : '#'} className="hover:text-white transition-colors relative group py-1">
                                {item}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                                    Sign In
                                </button>
                            </SignInButton>
                            <a href="/sign-up" className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-white/20">
                                Get Started
                            </a>
                        </SignedOut>
                        <SignedIn>
                            <div className="flex items-center">
                                <a href="/history" className="group relative flex items-center justify-center w-10 h-10 text-gray-300 hover:text-white transition-all mr-2">
                                    <History size={18} className="z-10" />
                                    <span className="absolute right-full mr-2 px-2 py-1 bg-black/80 border border-white/10 rounded-md text-xs font-medium text-white opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap pointer-events-none">
                                        History
                                    </span>
                                </a>

                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-white/20 mr-4 transition-all cursor-pointer"
                                >
                                    <CreditCard size={14} className="text-blue-400" />
                                    <span className="text-xs font-medium text-gray-300">{credits} Credits</span>
                                </button>

                                <UserButton
                                    afterSignOutUrl="/"
                                    appearance={{
                                        elements: {
                                            avatarBox: "w-10 h-10 border border-white/10"
                                        }
                                    }}
                                />
                            </div>
                        </SignedIn>
                    </div>
                </div>
            </header>

            {/* Upgrade Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-200 relative">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-8 text-center border-b border-white/5 bg-gradient-to-b from-blue-600/10 to-transparent">
                            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
                                <Sparkles size={32} className="text-blue-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Upgrade to Pro</h2>
                            <p className="text-gray-400 text-sm">Unlock unlimited potential and create without limits.</p>
                        </div>

                        <div className="p-8 space-y-6">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-gray-300">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-400"><Check size={14} /></div>
                                    <span className="text-sm">Unlimited Content Generation</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-300">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-400"><Check size={14} /></div>
                                    <span className="text-sm">Access to Advanced Models</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-300">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-400"><Check size={14} /></div>
                                    <span className="text-sm">Priority Support & Features</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5">
                                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold transition-all shadow-lg shadow-blue-500/25 mb-3">
                                    Upgrade for $19/mo
                                </button>
                                {plan === 'PRO' ? (
                                    <button className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-red-400 hover:text-red-300 font-medium transition-all text-sm">
                                        Cancel Subscription
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsModalOpen(false)}
                                        className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white font-medium transition-all text-sm"
                                    >
                                        Maybe Later
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
