import { useState } from "react";
import { useLocation } from "wouter";

export default function LandingPage() {
  const [, navigate] = useLocation();
  const [tapped, setTapped] = useState(false);

  const handleEyeClick = () => {
    setTapped(true);
    setTimeout(() => navigate("/games"), 400);
  };

  return (
    <div
      className={`min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden transition-opacity duration-500 ${tapped ? "opacity-0" : "opacity-100"}`}
      data-testid="landing-page"
    >
      <div className="relative w-full max-w-md mx-auto">
        <img
          src="/assets/landing-original.png"
          alt="Blurift Mascot"
          className="w-full h-auto"
          data-testid="img-mascot"
        />

        <button
          onClick={handleEyeClick}
          className="absolute cursor-pointer bg-transparent border-none outline-none focus:outline-none hover:scale-110 transition-transform duration-200 active:scale-95"
          style={{
            top: "28%",
            left: "43%",
            width: "8%",
            height: "5%",
            borderRadius: "50%",
          }}
          aria-label="Enter Blurift"
          data-testid="button-enter-eye"
        />

        <button
          onClick={handleEyeClick}
          className="absolute cursor-pointer bg-transparent border-none outline-none focus:outline-none hover:scale-110 transition-transform duration-200 active:scale-95"
          style={{
            top: "28%",
            left: "52%",
            width: "8%",
            height: "5%",
            borderRadius: "50%",
          }}
          aria-label="Enter Blurift"
          data-testid="button-enter-eye-right"
        />

        <img
          src="/assets/ollama-logo.png"
          alt="Ollama peeking"
          className="absolute animate-[peek_2s_ease-in-out_infinite]"
          style={{
            bottom: "18%",
            right: "2%",
            width: "14%",
            height: "auto",
            transformOrigin: "bottom right",
          }}
          data-testid="img-ollama-peek"
        />

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-pulse">
          <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase bg-white/80 px-3 py-1 rounded-full">
            tap eye to enter
          </span>
        </div>
      </div>

      <style>{`
        @keyframes peek {
          0%, 100% { transform: translateX(30%) rotate(5deg); }
          50% { transform: translateX(0%) rotate(-3deg); }
        }
      `}</style>
    </div>
  );
}
