import { GAMES } from "@/lib/mockData";
import { GameTile } from "@/components/GameTile";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

export default function GamesPage() {
  const today = new Date().toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();

  return (
    <div className="min-h-screen pb-safe-area-bottom">
      {/* Background Texture */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{ backgroundImage: "url('/bg-json.png')", backgroundSize: "300px" }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between z-50">
          <div className="flex items-center gap-2">
             <img src="/assets/mascot-header.png" alt="Blurift" className="h-8 w-auto object-contain" />
          </div>
          <h1 className="text-gray-400 font-mono text-xs tracking-widest uppercase">NBA &gt; GAMES</h1>
        </header>

        {/* Date Selector */}
        <div className="bg-gray-50/80 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-[53px] z-40">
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
          
          <div className="text-center py-8 opacity-50">
            <img src="/assets/mascot-header.png" alt="Blurift" className="h-6 w-auto mx-auto mb-2 grayscale opacity-50" />
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">No more games today</p>
          </div>
        </main>
      </div>
    </div>
  );
}
