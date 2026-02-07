import { useState } from "react";

export default function DesignReview() {
  return (
    <div className="min-h-screen bg-white p-4 flex flex-col items-center gap-8">
      <header className="w-full max-w-md py-4 border-b border-gray-100 flex items-center justify-between">
         <h1 className="font-black text-2xl tracking-tighter">BLURIFT <span className="text-gray-400 text-xs font-mono font-normal">DESIGN LAB</span></h1>
      </header>

      <div className="max-w-md w-full space-y-8">
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Concept A: Clean & Pop</h2>
          <div className="border rounded-xl overflow-hidden shadow-lg">
            <img src="/render_a.png" alt="Concept A" className="w-full h-auto" />
          </div>
          <p className="text-xs text-gray-500">Polished, sticker-like aesthetic. Easier to read, but less "raw".</p>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Concept B: Sketchy & Gritty</h2>
          <div className="border rounded-xl overflow-hidden shadow-lg">
            <img src="/render_b.png" alt="Concept B" className="w-full h-auto" />
          </div>
          <p className="text-xs text-gray-500">Hand-drawn, notebook vibe. More personality, closer to the mascot's roots.</p>
        </div>
      </div>
      
      <div className="text-center p-8 bg-gray-50 rounded-xl w-full max-w-md">
          <p className="font-bold text-gray-800 mb-2">Which vibe is closer?</p>
          <p className="text-sm text-gray-500">Tell me "A" or "B" (or describe a mix) and I will build the components to match.</p>
      </div>
    </div>
  );
}
