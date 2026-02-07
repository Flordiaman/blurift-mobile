import { GAMES } from "@/lib/mockData";
import { GameTile } from "@/components/GameTile";
import { useAuth } from "@/lib/auth";
import { ChevronLeft, ChevronRight, Calendar, LogOut, Download } from "lucide-react";

export default function GamesPage() {
  const { user, logout } = useAuth();
  const today = new Date().toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();

  return (
    <div className="min-h-screen bg-white pb-safe-area-bottom">
      
      {/* Content Container */}
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between z-50">
          <h1 className="font-black text-2xl tracking-tighter text-blue-500" style={{ fontFamily: 'Permanent Marker, cursive' }}>BLURIFT</h1>
          <div className="flex items-center gap-3">
            <h2 className="text-gray-400 font-mono text-xs tracking-widest uppercase">NBA &gt; GAMES</h2>
            <button
              onClick={logout}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
              title={`Signed in as ${user?.role}`}
              data-testid="button-logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        {/* Download Banner */}
        <a 
          href="/blurift-project.tar.gz" 
          download="blurift-project.tar.gz"
          className="mx-4 mt-4 flex items-center justify-center gap-2 bg-black text-white font-bold py-3 px-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] active:translate-y-1 active:shadow-none transition-all"
          data-testid="button-download"
        >
          <Download size={18} />
          <span>DOWNLOAD PROJECT (.tar.gz)</span>
        </a>

        {/* Date Selector */}
        <div className="bg-gray-50/80 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-[60px] z-40 mb-4 mt-4">
           <button className="p-1 rounded-full hover:bg-gray-200 text-gray-400 transition-colors">
             <ChevronLeft size={20} />
           </button>
           
           <div className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 rounded-full shadow-sm">
             <Calendar size={14} className="text-gray-400" />
             <span className="text-sm font-bold text-gray-700 tracking-wide">{today}</span>
           </div>

           <button className="p-1 rounded-full hover:bg-gray-200 text-gray-400 transition-colors">
             <ChevronRight size={20} />
           </button>
        </div>

        {/* Games Feed */}
        <main className="flex-1 p-4 flex flex-col gap-4">
          {GAMES.map((game) => (
            <GameTile key={game.gameId} game={game} />
          ))}
          
          <div className="text-center py-12 opacity-50 space-y-2">
             <div className="w-12 h-1 bg-gray-200 mx-auto rounded-full"></div>
             <p className="text-[10px] text-gray-400 uppercase tracking-widest">End of Feed</p>
          </div>
        </main>
      </div>
    </div>
  );
}
