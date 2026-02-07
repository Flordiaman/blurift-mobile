import { Game } from "@/lib/mockData";
import { cn } from "@/lib/utils";

interface GameTileProps {
  game: Game;
}

export function GameTile({ game }: GameTileProps) {
  const isHomePick = game.pickTeamCode === game.homeTeam.code;
  const pickTeam = isHomePick ? game.homeTeam : game.awayTeam;
  
  // Color logic based on Result
  const isWin = game.resultLetter === 'W';
  const monitorColor = isWin ? "text-green-600 border-green-600" : "text-red-600 border-red-600";
  const screenBg = isWin ? "bg-green-100" : "bg-red-100";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 relative overflow-hidden mb-4">
      {/* Team Header */}
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="flex flex-col items-center w-1/3">
           <div className="h-12 w-12 flex items-center justify-center mb-1">
             <img src={game.awayTeam.logoUrl} alt={game.awayTeam.code} className="max-h-full max-w-full object-contain" />
           </div>
           <span className="font-bold text-gray-800 text-sm tracking-tighter">{game.awayTeam.code}</span>
           <span className="text-xs text-gray-400 font-mono">{game.awayTeam.record}</span>
        </div>

        <div className="text-gray-300 font-black text-xl italic">VS</div>

        <div className="flex flex-col items-center w-1/3">
           <div className="h-12 w-12 flex items-center justify-center mb-1">
             <img src={game.homeTeam.logoUrl} alt={game.homeTeam.code} className="max-h-full max-w-full object-contain" />
           </div>
           <span className="font-bold text-gray-800 text-sm tracking-tighter">{game.homeTeam.code}</span>
           <span className="text-xs text-gray-400 font-mono">{game.homeTeam.record}</span>
        </div>
      </div>

      {/* Monitors Section */}
      <div className="flex justify-center items-end gap-2 mb-4 relative z-10">
        {/* Left Monitor (Away) */}
        <div className="flex flex-col items-center">
            {/* Monitor Frame */}
            <div className={cn("w-24 h-20 border-4 rounded-lg flex items-center justify-center relative bg-white shadow-md", isHomePick ? "border-gray-300" : monitorColor)}>
                <div className={cn("absolute inset-1 rounded flex items-center justify-center", !isHomePick ? screenBg : "bg-gray-100")}>
                    {!isHomePick && (
                         <span className={cn("font-black text-5xl transform -rotate-2 drop-shadow-sm", isWin ? "text-green-600" : "text-red-600")}>
                             {game.resultLetter}
                         </span>
                    )}
                </div>
            </div>
             {/* Stand */}
            <div className="w-8 h-3 bg-gray-300 rounded-b-lg"></div>
            <div className="w-12 h-1 bg-gray-300 rounded-full mt-0.5"></div>
        </div>

        {/* Mascot Center - Overlay */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 z-20 w-24 pointer-events-none">
             {/* Using the feed mascot image */}
             <img src="/assets/mascot-feed.png" alt="Mascot" className="w-full object-contain drop-shadow-xl" />
        </div>

        {/* Right Monitor (Home) */}
        <div className="flex flex-col items-center">
            {/* Monitor Frame */}
            <div className={cn("w-24 h-20 border-4 rounded-lg flex items-center justify-center relative bg-white shadow-md", !isHomePick ? "border-gray-300" : monitorColor)}>
                <div className={cn("absolute inset-1 rounded flex items-center justify-center", isHomePick ? screenBg : "bg-gray-100")}>
                    {isHomePick && (
                         <span className={cn("font-black text-5xl transform -rotate-2 drop-shadow-sm", isWin ? "text-green-600" : "text-red-600")}>
                             {game.resultLetter}
                         </span>
                    )}
                </div>
            </div>
             {/* Stand */}
            <div className="w-8 h-3 bg-gray-300 rounded-b-lg"></div>
            <div className="w-12 h-1 bg-gray-300 rounded-full mt-0.5"></div>
        </div>
      </div>

      {/* Prediction Footer */}
      <div className="bg-gray-50 rounded-lg p-3 text-center border border-gray-100 mt-2 relative z-0">
         <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-gray-500 font-medium text-sm">Blurift Pick:</span>
            <span className={cn("font-black text-lg", isWin ? "text-green-600" : "text-red-500")}>{pickTeam.name.toUpperCase()}</span>
         </div>
         <div className="flex items-center justify-center gap-2">
            <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full", isWin ? "bg-green-500" : "bg-red-500")} style={{ width: `${game.confidence}%` }}></div>
            </div>
            <span className="text-xs font-bold text-gray-600">{game.confidence}%</span>
         </div>
      </div>
    </div>
  );
}
