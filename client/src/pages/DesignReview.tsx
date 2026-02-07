import { useState } from "react";
import { Link } from "wouter";

export default function DesignReview() {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* JSON Background (Simulated for review) */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.05] z-0"
        style={{ backgroundImage: "url('/bg-json.png')", backgroundSize: "300px" }}
      />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-8 p-4">
        <header className="w-full py-4 border-b border-gray-200 flex flex-col items-center text-center">
           <h1 className="font-black text-3xl tracking-tighter text-blue-500" style={{ fontFamily: 'Permanent Marker, cursive' }}>BLURIFT</h1>
           <p className="text-xs font-mono text-gray-500">ART DIRECTION REVIEW V2</p>
        </header>

        {/* Landing Page Reference */}
        <div className="w-full space-y-2">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest bg-yellow-100 inline-block px-2">1. The Landing Page (Fixed)</h2>
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-black">
                <img src="/assets/landing-original.png" alt="Landing Page" className="w-full" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold">CLICK EYE TO ENTER</p>
                </div>
            </div>
            <p className="text-xs text-gray-600 italic">User enters by poking the eye. This image IS the landing page.</p>
        </div>

        <div className="w-full border-t border-gray-300 my-4"></div>

        <h2 className="text-xl font-black text-center w-full">FEED PAGE OPTIONS</h2>
        <p className="text-sm text-gray-600 text-center -mt-6 mb-4">How do we translate this style to the list of games?</p>

        {/* Option 1 */}
        <div className="w-full space-y-2">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest bg-blue-100 inline-block px-2">Option A: The "Monitor" Stack</h2>
          <div className="border rounded-xl overflow-hidden shadow-lg bg-white">
            <img src="/render_feed_monitor.png" alt="Option A" className="w-full h-auto" />
          </div>
          <p className="text-xs text-gray-600">Game cards mimic the monitors from the artwork. "W/L" is the hero.</p>
        </div>

        {/* Option 2 */}
        <div className="w-full space-y-2">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-widest bg-gray-800 text-white inline-block px-2">Option B: The "Deepseek" Box</h2>
          <div className="border rounded-xl overflow-hidden shadow-lg bg-white">
            <img src="/render_feed_box.png" alt="Option B" className="w-full h-auto" />
          </div>
          <p className="text-xs text-gray-600">Game cards mimic the black Deepseek server box. Darker, heavier UI elements.</p>
        </div>

      </div>
    </div>
  );
}
