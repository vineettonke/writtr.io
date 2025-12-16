import Navbar from "@/components/Navbar";

export default function Loading() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
            <Navbar />
            <div className="p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header Skeleton */}
                    <header className="flex justify-between items-end mb-10 border-b border-white/5 pb-6">
                        <div>
                            <div className="h-10 w-48 bg-white/5 rounded-xl animate-pulse mb-2"></div>
                            <div className="h-4 w-64 bg-white/5 rounded-lg animate-pulse"></div>
                        </div>
                        <div className="h-12 w-36 bg-white/5 rounded-xl animate-pulse"></div>
                    </header>

                    {/* Grid Skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-[320px] bg-white/5 rounded-2xl border border-white/10 animate-pulse flex flex-col">
                                <div className="p-5 border-b border-white/5 flex justify-between items-center">
                                    <div className="h-8 w-24 bg-white/10 rounded-lg"></div>
                                    <div className="h-4 w-20 bg-white/10 rounded-lg"></div>
                                </div>
                                <div className="flex-1 p-5 space-y-3">
                                    <div className="h-4 w-full bg-white/10 rounded"></div>
                                    <div className="h-4 w-5/6 bg-white/10 rounded"></div>
                                    <div className="h-4 w-4/6 bg-white/10 rounded"></div>
                                </div>
                                <div className="p-4 border-t border-white/5">
                                    <div className="h-3 w-20 bg-white/10 rounded mb-2"></div>
                                    <div className="h-4 w-full bg-white/10 rounded"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
