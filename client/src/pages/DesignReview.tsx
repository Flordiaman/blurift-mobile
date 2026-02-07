import { useState } from "react";

export default function DesignReview() {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* JSON Background */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.05] z-0"
        style={{ backgroundImage: "url('/bg-json.png')", backgroundSize: "300px" }}
      />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-8 p-4">
        <header className="w-full py-4 border-b border-gray-200 flex flex-col items-center text-center">
           <h1 className="font-black text-3xl tracking-tighter text-blue-500" style={{ fontFamily: 'Permanent Marker, cursive' }}>BLURIFT</h1>
           <p className="text-xs font-mono text-gray-500">REFINING OPTION A</p>
        </header>

        {/* Option A2 */}
        <div className="w-full space-y-2">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest bg-yellow-300 inline-block px-2">Option A (Refined): Deepseek Shirt</h2>
          <div className="border rounded-xl overflow-hidden shadow-lg bg-white">
            <img src="/render_feed_monitor_v2.png" alt="Option A Refined" className="w-full h-auto" />
          </div>
          <p className="text-xs text-gray-600">Mascot standing next to monitors, wearing the "DEEPSEEK" shirt as requested.</p>
        </div>

         <div className="text-center p-4 bg-gray-50 rounded-xl w-full border border-gray-200">
            <p className="font-bold text-gray-800 text-sm">Feedback?</p>
            <p className="text-xs text-gray-500 mt-1">"Perfect, build it" or "Change X"</p>
        </div>

      </div>
    </div>
  );
}
