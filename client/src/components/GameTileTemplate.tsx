import { X } from "lucide-react";

export function GameTileTemplate({ index }: { index: number }) {
  return (
    <div
      className="relative w-full aspect-[2/3] max-w-[400px] mx-auto mb-8 shadow-2xl rounded-xl overflow-hidden bg-white border-4 border-black"
      data-testid={`card-game-template-${index}`}
    >
      <img
        src="/assets/mascot-clean.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-30"
      />

      <div className="absolute top-[18%] left-[8%] z-10 transform -rotate-12 drop-shadow-lg pointer-events-none">
        <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
          <X className="text-red-500" size={32} strokeWidth={3} />
        </div>
      </div>

      <div className="absolute top-[18%] right-[8%] z-10 transform rotate-12 drop-shadow-lg pointer-events-none">
        <div className="bg-white/90 p-1 rounded-full border-2 border-black w-14 h-14 flex items-center justify-center">
          <X className="text-red-500" size={32} strokeWidth={3} />
        </div>
      </div>

      <div className="absolute top-[32%] left-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
        <X className="text-red-500" size={40} strokeWidth={3} />
      </div>

      <div className="absolute top-[32%] right-[6%] w-[28%] h-[14%] z-10 flex items-center justify-center">
        <X className="text-red-500" size={40} strokeWidth={3} />
      </div>

      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 z-20">
        <div className="bg-yellow-300/60 text-black px-3 py-1 transform rotate-1 border-2 border-black/40 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)] flex flex-col items-center leading-none">
          <span className="text-[10px] font-bold uppercase tracking-widest mb-0.5 text-gray-500">CONFIDENCE</span>
          <X className="text-red-500" size={24} strokeWidth={3} />
        </div>
      </div>

      <div className="absolute top-[58%] left-1/2 -translate-x-1/2 z-20 w-full text-center">
        <span className="inline-flex items-center gap-2 bg-yellow-300/60 text-black font-black text-xl px-4 py-1.5 transform -rotate-2 border-2 border-black/40 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]">
          PICK: <X className="text-red-500" size={24} strokeWidth={3} />
        </span>
      </div>

      <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 z-20">
        <span className="text-[10px] font-mono text-gray-400 bg-white/80 px-2 py-0.5 rounded flex items-center gap-1">
          <X className="text-red-500" size={12} strokeWidth={3} /> awaiting data
        </span>
      </div>

      <div className="absolute top-[75%] left-1/2 -translate-x-1/2 z-30 text-center">
        <span className="text-[11px] font-bold text-red-500 bg-white/90 px-3 py-1.5 rounded-lg border border-red-200">
          NO DATABASE CONNECTED
        </span>
      </div>
    </div>
  );
}
