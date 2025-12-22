import { db } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { FileText } from "lucide-react";
import HistoryCard, { HistoryItem } from "@/components/HistoryCard";
import Navbar from "@/components/Navbar";

export default async function Dashboard() {
    const user = await currentUser();

    if (!user) {
        redirect("/sign-in");
    }

    const userEmail = user.emailAddresses?.[0]?.emailAddress;
    if (!userEmail) {
        redirect("/sign-in");
    }

    const dbUser = await db.user.findUnique({
        where: { email: userEmail }
    });

    const history = await db.generation.findMany({
        where: {
            userId: dbUser?.id ?? "",
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
            <Navbar />
            <div className="p-8">
                <div className="max-w-7xl mx-auto">
                    <header className="flex justify-between items-end mb-10 border-b border-white/5 pb-6">
                        <div>
                            <h1 className="text-3xl font-bold flex items-center gap-3">
                                <span className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-2.5 rounded-xl shadow-lg shadow-purple-500/20">
                                    <FileText size={24} />
                                </span>
                                Your History
                            </h1>
                            <p className="text-gray-400 mt-2 text-sm">Manage and view your past content generations.</p>
                        </div>
                        <a href="/" className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-xl font-medium transition-all border border-white/10 hover:border-white/20 flex items-center gap-2">
                            <span>+ New Remix</span>
                        </a>
                    </header>

                    {history.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-32 bg-white/[0.02] rounded-3xl border border-white/5 border-dashed">
                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                                <FileText size={32} className="text-gray-600" />
                            </div>
                            <p className="text-gray-400 text-lg font-medium">No history found</p>
                            <p className="text-gray-600 text-sm mt-1">Your generated content will appear here.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {history.map((item: HistoryItem) => (
                                <HistoryCard key={item.id} item={item} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
