import RemixGenerator from '@/components/RemixGenerator';
import { Sparkles, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-purple-500/30 overflow-x-hidden">

      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-[pulse_8s_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen animate-[pulse_10s_infinite_reverse]" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[800px] h-[600px] bg-indigo-900/10 rounded-full blur-[100px] -z-10" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Navigation */}
        <header className="w-full sticky top-0 z-50 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all duration-300">
                <Sparkles size={20} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                Writtr<span className="text-blue-500">.io</span>
              </h1>
            </div>

            <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
              {['Features', 'Pricing', 'Showcase'].map((item) => (
                <a key={item} href="#" className="hover:text-white transition-colors relative group py-1">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a href="#" className="hidden md:block text-sm font-medium text-gray-300 hover:text-white transition-colors">Sign In</a>
              <button className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-white/20">
                Get Started
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <div className="w-full flex flex-col items-center pt-24 pb-16 px-4 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300 font-medium backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles size={14} />
            <span>AI-Powered Content Repurposing</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500 animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-backwards">
            One Draft. <br className="md:hidden" />
            <span className="text-white relative">
              Infinite Content.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-600 opacity-60 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100 fill-mode-backwards">
            Stop starting from scratch. Transform your notes into viral Twitter threads, LinkedIn posts, and Instagram captions in seconds.
          </p>
        </div>

        {/* App Interface */}
        <div className="w-full px-4 pb-32 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200 fill-mode-backwards">
          <RemixGenerator />
        </div>

        {/* Footer */}
        <footer className="w-full border-t border-white/5 py-12 bg-black/40 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">© 2024 Writtr.io. All rights reserved.</p>
            <div className="flex gap-6 text-gray-500">
              <Twitter size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Linkedin size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Instagram size={20} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}