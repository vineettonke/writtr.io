import Navbar from "@/components/Navbar";
import { Check, X } from "lucide-react";

export default function Pricing() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
            <Navbar />
            <div className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Simple, Transparent Pricing
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Choose the plan that fits your content creation needs. Upgrade anytime.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Free Plan */}
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col relative overflow-hidden group hover:border-white/20 transition-all duration-300">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <div className="w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-gray-300 mb-2">Free Starter</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">$0</span>
                                    <span className="text-gray-500">/month</span>
                                </div>
                                <p className="text-gray-400 mt-4 text-sm">Perfect for trying out Writtr and personal use.</p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                <li className="flex items-center gap-3 text-gray-300">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-400">
                                        <Check size={14} />
                                    </div>
                                    <span>3 Credits per month</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-300">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-400">
                                        <Check size={14} />
                                    </div>
                                    <span>Basic Content Remixing</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-300">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-400">
                                        <Check size={14} />
                                    </div>
                                    <span>History Access</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-500">
                                    <div className="p-1 rounded-full bg-gray-800 text-gray-600">
                                        <X size={14} />
                                    </div>
                                    <span>Priority Support</span>
                                </li>
                            </ul>

                            <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all border border-white/10 hover:border-white/20">
                                Current Plan
                            </button>
                        </div>

                        {/* Pro Plan */}
                        <div className="bg-gradient-to-b from-blue-600/10 to-purple-600/10 border border-blue-500/30 rounded-3xl p-8 flex flex-col relative overflow-hidden hover:border-blue-500/50 transition-all duration-300 shadow-lg shadow-blue-900/20">
                            <div className="absolute top-0 right-0 bg-gradient-to-bl from-blue-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                                POPULAR
                            </div>

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-blue-400 mb-2">Pro Creator</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-white">$19</span>
                                    <span className="text-gray-500">/month</span>
                                </div>
                                <p className="text-gray-400 mt-4 text-sm">For serious content creators who need more power.</p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                <li className="flex items-center gap-3 text-white">
                                    <div className="p-1 rounded-full bg-blue-500 text-white">
                                        <Check size={14} />
                                    </div>
                                    <span>Unlimited Credits</span>
                                </li>
                                <li className="flex items-center gap-3 text-white">
                                    <div className="p-1 rounded-full bg-blue-500 text-white">
                                        <Check size={14} />
                                    </div>
                                    <span>Advanced Remix Models</span>
                                </li>
                                <li className="flex items-center gap-3 text-white">
                                    <div className="p-1 rounded-full bg-blue-500 text-white">
                                        <Check size={14} />
                                    </div>
                                    <span>Priority History Access</span>
                                </li>
                                <li className="flex items-center gap-3 text-white">
                                    <div className="p-1 rounded-full bg-blue-500 text-white">
                                        <Check size={14} />
                                    </div>
                                    <span>Priority Support</span>
                                </li>
                            </ul>

                            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold transition-all shadow-lg shadow-blue-500/25">
                                Upgrade to Pro
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
