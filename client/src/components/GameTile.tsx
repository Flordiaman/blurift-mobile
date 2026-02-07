import { TeamLogo } from "./TeamLogo";
import { cn } from "@/lib/utils";

interface GameTileProps {
  game: Record<string, unknown>;
}

function getField(game: Record<string, unknown>, ...candidates: string[]): string {
  for (const key of candidates) {
    const val = game[key];
    if (val !== undefined && val !== null) return String(val);
  }
  return "";
}

export function GameTile({ game }: GameTileProps) {
  const homeTeam = getField(game, "home_team", "homeTeam", "home", "HOME_TEAM");
  const awayTeam = getField(game, "away_team", "awayTeam", "away", "AWAY_TEAM");
  const homeCode = getField(game, "home_code", "homeCode", "home_team_code", "HOME_CODE") || homeTeam.slice(0, 3).toUpperCase();
  const awayCode = getField(game, "away_code", "awayCode", "away_team_code", "AWAY_CODE") || awayTeam.slice(0, 3).toUpperCase();
  const pickTeam = getField(game, "pick", "pick_team", "pickTeam", "predicted_winner", "PICK");
  const confidence = getField(game, "confidence", "pick_confidence", "CONFIDENCE");
  const resultLetter = getField(game, "result", "result_letter", "RESULT", "pick_result");
  const gameDate = getField(game, "game_date", "gameDate", "date", "GAME_DATE");
  const gameTime = getField(game, "game_time", "gameTime", "time", "GAME_TIME");

  const isHomePick = pickTeam.toUpperCase() === homeCode.toUpperCase() || pickTeam.toUpperCase() === homeTeam.toUpperCase();

  const pickResult = resultLetter.toUpperCase();
  let homeLetter = "";
  let awayLetter = "";

  if (pickResult === "W" || pickResult === "L") {
    if (isHomePick) {
      homeLetter = pickResult;
      awayLetter = pickResult === "W" ? "L" : "W";
    } else {
      awayLetter = pickResult;
      homeLetter = pickResult === "W" ? "L" : "W";
    }
  }

  const homeColor = homeLetter === "W" ? "text-green-500" : homeLetter === "L" ? "text-red-600" : "text-gray-400";
  const awayColor = awayLetter === "W" ? "text-green-500" : awayLetter === "L" ? "text-red-600" : "text-gray-400";

  const pickDisplay = isHomePick ? (homeTeam || homeCode) : (awayTeam || awayCode);

  return (
    <div
      className="relative w-full aspect-[2/3] max-w-[400px] mx-auto mb-8 shadow-2xl rounded-xl overflow-hidden bg-white border-4 border-black"
      data-testid={`card-game-${homeCode}-${awayCode}`}
    >
      <img
        src="/assets/mascot-clean.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute top-[18%] left-[8%] z-10 transform -rotate-12 drop-shadow-lg pointer-events-none">
        <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
          <TeamLogo teamCode={awayCode} size={48} />
        </div>
      </div>

      <div className="absolute top-[18%] right-[8%] z-10 transform rotate-12 drop-shadow-lg pointer-events-none">
        <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
          <TeamLogo teamCode={homeCode} size={48} />
        </div>
      </div>

      <div className="absolute top-[32%] left-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
        <span
          className={cn("font-black text-5xl transform -rotate-3 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]", awayColor)}
          style={{ fontFamily: "Permanent Marker, cursive" }}
        >
          {awayLetter || "—"}
        </span>
      </div>

      <div className="absolute top-[32%] right-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
        <span
          className={cn("font-black text-5xl transform rotate-2 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]", homeColor)}
          style={{ fontFamily: "Permanent Marker, cursive" }}
        >
          {homeLetter || "—"}
        </span>
      </div>

      {confidence && (
        <div className="absolute top-[22%] left-1/2 -translate-x-1/2 z-20">
          <div className="bg-yellow-300 text-black px-3 py-1 transform rotate-1 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center leading-none">
            <span className="text-[10px] font-bold uppercase tracking-widest mb-0.5">CONFIDENCE</span>
            <span className="text-2xl font-black" data-testid={`text-confidence-${homeCode}`}>
              {confidence}%
            </span>
          </div>
        </div>
      )}

      <div className="absolute top-[52%] left-[28%] z-10 w-[8%] opacity-90 transform -rotate-12 mix-blend-multiply pointer-events-none">
        <img src="/assets/ollama-logo.png" alt="Ollama" className="w-full h-full object-contain filter contrast-125" />
      </div>

      {pickDisplay && (
        <div className="absolute top-[58%] left-1/2 -translate-x-1/2 z-20 w-full text-center">
          <span className="inline-block bg-yellow-300 text-black font-black text-xl px-4 py-1.5 transform -rotate-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            PICK: {pickDisplay.toUpperCase()}
          </span>
        </div>
      )}

      {(gameDate || gameTime) && (
        <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 z-20">
          <span className="text-[10px] font-mono text-gray-500 bg-white/80 px-2 py-0.5 rounded">
            {gameDate} {gameTime}
          </span>
        </div>
      )}
    </div>
  );
}
