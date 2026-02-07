import { useState } from "react";

export default function DesignReview() {
  return (
    <div className="min-h-screen bg-white pb-20 font-sans">
      {/* JSON Background */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.05] z-0"
        style={{ backgroundImage: "url('/bg-json.png')", backgroundSize: "300px" }}
      />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-8 p-4">
        <header className="w-full py-4 border-b border-gray-200 flex flex-col items-center text-center">
           <h1 className="font-black text-3xl tracking-tighter text-blue-500" style={{ fontFamily: 'Permanent Marker, cursive' }}>BLURIFT</h1>
           <p className="text-xs font-mono text-gray-500">USING YOUR ACTUAL ASSET</p>
        </header>

        {/* The Card Design using the REAL image */}
        <div className="w-full space-y-4">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest bg-green-200 inline-block px-2">Live Code Concept</h2>
          <p className="text-xs text-gray-600">This isn't a generated fake. This is your actual file cropped and styled into a card.</p>
          
          {/* THE CARD */}
          <div className="w-full bg-white border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden relative">
              
              {/* Header */}
              <div className="flex justify-between items-center p-3 border-b-2 border-black bg-gray-50">
                  <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full border-2 border-black overflow-hidden bg-white">
                          <img src="https://upload.wikimedia.org/wikipedia/en/2/25/New_York_Knicks_logo.svg" className="w-full h-full object-contain p-1" />
                      </div>
                      <span className="font-black text-xl italic text-gray-300">VS</span>
                      <div className="w-10 h-10 rounded-full border-2 border-black overflow-hidden bg-white">
                           <img src="https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg" className="w-full h-full object-contain p-1" />
                      </div>
                  </div>
                  <div className="text-right">
                      <div className="text-[10px] font-bold text-gray-400">CONFIDENCE</div>
                      <div className="text-xl font-black text-green-600">62%</div>
                  </div>
              </div>

              {/* Main Content Area */}
              <div className="relative h-64 w-full bg-white overflow-hidden">
                  
                  {/* Monitors (CSS constructed to match style) */}
                  <div className="absolute top-4 left-2 z-10 flex gap-1">
                       {/* Left Monitor */}
                       <div className="w-20 h-16 border-2 border-black bg-white rounded flex items-center justify-center relative shadow-sm">
                           <div className="text-3xl font-black text-red-500 transform -rotate-6">L</div>
                           <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-black"></div>
                           <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-black rounded-full"></div>
                       </div>
                       {/* Right Monitor */}
                       <div className="w-20 h-16 border-2 border-black bg-white rounded flex items-center justify-center relative shadow-sm mt-2">
                           <div className="text-3xl font-black text-green-500 transform rotate-3">W</div>
                           <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-black"></div>
                           <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-black rounded-full"></div>
                       </div>
                  </div>

                  {/* MASCOT - The Actual File */}
                  <div className="absolute -bottom-10 -right-4 w-[120%] h-auto z-20 pointer-events-none">
                      {/* Using the user's specific image, positioned to show the mascot and box */}
                       <img 
                          src="/assets/mascot-full-v2.png" 
                          alt="Mascot" 
                          className="w-full h-auto object-contain"
                        />
                  </div>
                  
                  {/* Deepseek Stamp */}
                  <div className="absolute top-2 right-2 z-0 opacity-20 transform rotate-12">
                      <span className="font-black text-4xl text-black">DEEPSEEK</span>
                  </div>

              </div>

              {/* Footer */}
              <div className="bg-black text-white p-2 text-center font-bold tracking-widest text-sm flex justify-between px-4">
                  <span>PICK: <span className="text-green-400">HEAT</span></span>
                  <span className="text-gray-500 text-[10px] self-center">BLURIFT AI</span>
              </div>
          </div>
        </div>

      </div>
    </div>
  );
}
