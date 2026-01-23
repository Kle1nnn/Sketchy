import Link from "next/link";
import React from "react";

function PlayButton() {
  return (
    <div className="flex flex-col sm:flex-row gap-5 justify-center">
      <Link href={"/lobby"}>
        <div
          className={`
      group relative flex items-center justify-center
      size-20 sm:size-28               /* big, thumb-friendly for gaming feel */
      rounded-full
      bg-gradient-to-br from-gray-900 via-gray-800 to-black
      hover:from-gray-800 hover:via-gray-700 hover:to-gray-900
      text-white
      shadow-2xl shadow-black/60 hover:shadow-2xl hover:shadow-white/10
      transition-all duration-400 ease-out
      transform hover:scale-110 active:scale-95
      ring-2 ring-gray-500/40 hover:ring-gray-300/70 ring-offset-4 ring-offset-background
      overflow-hidden
      border border-gray-600/50 hover:border-gray-400/70
    `}
          aria-label="Play Now – Enter Lobby"
        >
          <svg
            className="size-10 sm:size-16 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.9)] transition-all duration-300 group-hover:rotate-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M8 5v14l11-7z" />
          </svg>

          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-30 transition-opacity duration-700 animate-pulse-slow" />
        </div>
      </Link>
    </div>
  );
}

export default PlayButton;
