import { useQuery } from "@tanstack/react-query";
import { GameTile } from "@/components/GameTile";
import { GameTileTemplate } from "@/components/GameTileTemplate";
import { apiFetch } from "@/lib/api";
import { ChevronLeft, ChevronRight, Calendar, Settings, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

interface GamesResponse {
  data: Record<string, unknown>[];
  message?: string;
}

export default function GamesPage() {
  const [dateOffset, setDateOffset] = useState(0);

  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() + dateOffset);
  const dateStr = dateObj.toISOString().split("T")[0];
  const dateDisplay = dateObj
    .toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    .toUpperCase();

  const { data, isLoading, error } = useQuery<GamesResponse>({
    queryKey: ["/api/games", dateStr],
    queryFn: () => apiFetch<GamesResponse>(`/api/games/${dateStr}`),
    retry: 1,
    staleTime: 30000,
  });

  const games = data?.data || [];

  return (
    <div className="min-h-screen bg-white pb-safe-area-bottom">
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between z-50">
          <h1
            className="font-black text-2xl tracking-tighter text-blue-500"
            style={{ fontFamily: "Permanent Marker, cursive" }}
            data-testid="text-app-title"
          >
            BLURIFT
          </h1>
          <div className="flex items-center gap-3">
            <h2 className="text-gray-400 font-mono text-xs tracking-widest uppercase">
              NBA &gt; GAMES
            </h2>
            <Link
              href="/teams"
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
              data-testid="link-teams"
            >
              <Users size={16} />
            </Link>
            <Link
              href="/admin"
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
              data-testid="link-admin"
            >
              <Settings size={16} />
            </Link>
          </div>
        </header>

        <div className="bg-gray-50/80 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-[60px] z-40 mb-4 mt-0">
          <button
            onClick={() => setDateOffset((d) => d - 1)}
            className="p-1 rounded-full hover:bg-gray-200 text-gray-400 transition-colors"
            data-testid="button-prev-date"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-1.5 rounded-full shadow-sm">
            <Calendar size={14} className="text-gray-400" />
            <span className="text-sm font-bold text-gray-700 tracking-wide" data-testid="text-date">
              {dateDisplay}
            </span>
          </div>
          <button
            onClick={() => setDateOffset((d) => d + 1)}
            className="p-1 rounded-full hover:bg-gray-200 text-gray-400 transition-colors"
            data-testid="button-next-date"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <main className="flex-1 p-4 flex flex-col gap-4">
          {isLoading && (
            <div className="text-center py-16" data-testid="text-loading">
              <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-sm text-gray-400">Loading games...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-16" data-testid="text-error">
              <p className="text-sm text-red-500">{(error as Error).message}</p>
            </div>
          )}

          {!isLoading && !error && games.length === 0 && (
            <div data-testid="text-no-data">
              <p className="text-xs text-gray-400 text-center mb-4">
                {data?.message || "No games found for this date"}
              </p>
              <GameTileTemplate index={0} />
              <GameTileTemplate index={1} />
            </div>
          )}

          {games.map((game, i) => (
            <GameTile key={String(game.game_id || game.gameId || game.id || i)} game={game} />
          ))}

          {games.length > 0 && (
            <div className="text-center py-12 opacity-50 space-y-2">
              <div className="w-12 h-1 bg-gray-200 mx-auto rounded-full" />
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">End of Feed</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
