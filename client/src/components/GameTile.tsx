import { Game } from "@/lib/mockData";
import { cn } from "@/lib/utils";

interface GameTileProps {
  game: Game;
}

export function GameTile({ game }: GameTileProps) {
  const isHomePick = game.pickTeamCode === game.homeTeam.code;
  const isWin = game.resultLetter === 'W';
  
  // Dynamic color for W/L
  const resultColor = isWin ? "text-green-500" : "text-red-600";
  const pickTeam = isHomePick ? game.homeTeam : game.awayTeam;

  return (
    <div className="relative w-full aspect-[2/3] max-w-[400px] mx-auto mb-8 shadow-2xl rounded-xl overflow-hidden bg-white">
      {/* 
        THE BACKGROUND ARTWORK 
        This is the foundation. Everything else is overlayed on top.
      */}
      <img 
        src="/assets/mascot-clean.png" 
        alt="Background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* OVERLAY: TEAM LOGOS (Top Left & Right) */}
      {/* Left Logo (Away Team) */}
      <div className="absolute top-[18%] left-[8%] z-10 transform -rotate-12 drop-shadow-lg">
         <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
            <img src={game.awayTeam.logoUrl} alt={game.awayTeam.code} className="w-full h-full object-contain" />
         </div>
      </div>

      {/* Right Logo (Home Team) */}
      <div className="absolute top-[18%] right-[8%] z-10 transform rotate-12 drop-shadow-lg">
         <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
            <img src={game.homeTeam.logoUrl} alt={game.homeTeam.code} className="w-full h-full object-contain" />
         </div>
      </div>


      {/* OVERLAY: MONITOR RESULTS (W / L) */}
      
      {/* Left Monitor Screen Area (approximate %) */}
      <div className="absolute top-[32%] left-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
          {/* If pick is AWAY (left), show result here. Else show opponent result or blank? 
              User sketch implies W/L goes on screens. Let's put W/L on the side of the WINNER.
          */}
          {!isHomePick && (
            <span 
              className={cn("font-black text-5xl transform -rotate-3 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]", resultColor)}
              style={{ fontFamily: 'Permanent Marker, cursive' }}
            >
              {game.resultLetter}
            </span>
          )}
      </div>

      {/* Right Monitor Screen Area (approximate %) */}
      <div className="absolute top-[32%] right-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
           {isHomePick && (
            <span 
              className={cn("font-black text-5xl transform rotate-2 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]", resultColor)}
               style={{ fontFamily: 'Permanent Marker, cursive' }}
            >
              {game.resultLetter}
            </span>
          )}
      </div>

      {/* OVERLAY: PICK & CONFIDENCE (Bottom/Overlay on Shirt/Box?) 
          User didn't explicitly mark this, but we need to show WHO the pick is.
          Let's put a "sticker" on the Deepseek box or near it.
      */}
      <div className="absolute top-[55%] left-1/2 -translate-x-1/2 z-20 bg-black/80 backdrop-blur-sm px-4 py-1 rounded-full border border-white/20 shadow-xl">
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-[10px] font-mono uppercase tracking-widest">CONFIDENCE</span>
            <span className={cn("text-lg font-black", resultColor)}>{game.confidence}%</span>
          </div>
      </div>
      
       {/* Pick Name Sticker */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 z-20">
          <span className="bg-yellow-300 text-black font-black text-xl px-3 py-1 transform -rotate-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] block">
            PICK: {pickTeam.name.toUpperCase()}
          </span>
      </div>

    </div>
  );
}
