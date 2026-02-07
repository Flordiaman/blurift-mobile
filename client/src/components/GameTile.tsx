import { Game } from "@/lib/mockData";
import { cn } from "@/lib/utils";

interface GameTileProps {
  game: Game;
}

export function GameTile({ game }: GameTileProps) {
  const isHomePick = game.pickTeamCode === game.homeTeam.code;
  const isWin = game.resultLetter === 'W';
  
  // Logic: 
  // If we picked the winner (W), and we picked Home, then Home gets W.
  // If we picked the loser (L), and we picked Home, then Home gets L.
  // We need to determine the letter for BOTH screens based on the *Game Result*.
  
  // Let's assume game.resultLetter applies to the *Pick Team*.
  // So if pick is Home and result is W -> Home=W, Away=L
  // If pick is Home and result is L -> Home=L, Away=W
  // If pick is Away and result is W -> Away=W, Home=L
  // If pick is Away and result is L -> Away=L, Home=W

  let homeLetter = 'L';
  let awayLetter = 'W';

  if (isHomePick) {
      if (isWin) { homeLetter = 'W'; awayLetter = 'L'; }
      else       { homeLetter = 'L'; awayLetter = 'W'; }
  } else {
      // Pick is Away
      if (isWin) { awayLetter = 'W'; homeLetter = 'L'; }
      else       { awayLetter = 'L'; homeLetter = 'W'; }
  }

  // Colors
  const homeColor = homeLetter === 'W' ? "text-green-500" : "text-red-600";
  const awayColor = awayLetter === 'W' ? "text-green-500" : "text-red-600";

  const pickTeam = isHomePick ? game.homeTeam : game.awayTeam;

  return (
    <div className="relative w-full aspect-[2/3] max-w-[400px] mx-auto mb-8 shadow-2xl rounded-xl overflow-hidden bg-white border-4 border-black">
      {/* 
        THE BACKGROUND ARTWORK 
      */}
      <img 
        src="/assets/mascot-clean.png" 
        alt="Background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* OVERLAY: TEAM LOGOS (Top Left & Right) */}
      {/* Left Logo (Away Team) */}
      <div className="absolute top-[18%] left-[8%] z-10 transform -rotate-12 drop-shadow-lg pointer-events-none">
         <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
            <img src={game.awayTeam.logoUrl} alt={game.awayTeam.code} className="w-full h-full object-contain" />
         </div>
      </div>

      {/* Right Logo (Home Team) */}
      <div className="absolute top-[18%] right-[8%] z-10 transform rotate-12 drop-shadow-lg pointer-events-none">
         <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
            <img src={game.homeTeam.logoUrl} alt={game.homeTeam.code} className="w-full h-full object-contain" />
         </div>
      </div>


      {/* OVERLAY: MONITOR RESULTS (Both Screens) */}
      
      {/* Left Monitor Screen Area (Away Team Result) */}
      <div className="absolute top-[32%] left-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
        <span 
          className={cn("font-black text-5xl transform -rotate-3 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]", awayColor)}
          style={{ fontFamily: 'Permanent Marker, cursive' }}
        >
          {awayLetter}
        </span>
      </div>

      {/* Right Monitor Screen Area (Home Team Result) */}
      <div className="absolute top-[32%] right-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
        <span 
          className={cn("font-black text-5xl transform rotate-2 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]", homeColor)}
           style={{ fontFamily: 'Permanent Marker, cursive' }}
        >
          {homeLetter}
        </span>
      </div>

      {/* OVERLAY: CONFIDENCE (Top Center - Yellow Box) */}
      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 z-20">
          <div className="bg-yellow-300 text-black px-3 py-1 transform rotate-1 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center leading-none">
            <span className="text-[10px] font-bold uppercase tracking-widest mb-0.5">CONFIDENCE</span>
            <span className="text-2xl font-black">{game.confidence}%</span>
          </div>
      </div>
      
      {/* OVERLAY: OLLAMA SLEEVE TEXT (Sewn into shirt) */}
      <div className="absolute top-[48%] right-[26%] z-10 opacity-80 transform rotate-[100deg] pointer-events-none">
          <span className="font-black text-white text-sm tracking-[0.2em] drop-shadow-sm" style={{ fontFamily: 'Arial, sans-serif' }}>
            OLLAMA
          </span>
      </div>
      
       {/* OVERLAY: PICK NAME (Lower - Yellow Box) */}
      <div className="absolute top-[58%] left-1/2 -translate-x-1/2 z-20 w-full text-center">
          <span className="inline-block bg-yellow-300 text-black font-black text-xl px-4 py-1.5 transform -rotate-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            PICK: {pickTeam.name.toUpperCase()}
          </span>
      </div>

    </div>
  );
}
