import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { TeamLogo } from "@/components/TeamLogo";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

interface Team {
  code: string;
  name: string;
  city: string;
  conference: string;
  division: string;
  logoFile: string;
}

export default function TeamsPage() {
  const { data: teams = [], isLoading } = useQuery<Team[]>({
    queryKey: ["/api/teams"],
    queryFn: () => apiFetch<Team[]>("/api/teams"),
  });

  const east = teams.filter((t) => t.conference === "East");
  const west = teams.filter((t) => t.conference === "West");

  return (
    <div className="min-h-screen bg-white pb-8">
      <div className="max-w-2xl mx-auto">
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center gap-3 z-50">
          <Link href="/games" className="text-blue-500" data-testid="link-back">
            <ArrowLeft size={20} />
          </Link>
          <h1
            className="font-black text-2xl tracking-tighter text-blue-500"
            style={{ fontFamily: "Permanent Marker, cursive" }}
            data-testid="text-teams-title"
          >
            BLURIFT
          </h1>
          <span className="text-gray-400 font-mono text-xs tracking-widest uppercase ml-auto">
            NBA &gt; TEAMS
          </span>
        </header>

        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="p-4 space-y-8">
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 px-1">
                Eastern Conference ({east.length})
              </h2>
              <div className="grid grid-cols-5 gap-3" data-testid="grid-east-teams">
                {east.map((team) => (
                  <div
                    key={team.code}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-gray-50 transition-colors"
                    data-testid={`card-team-${team.code}`}
                  >
                    <div className="w-14 h-14 flex items-center justify-center">
                      <TeamLogo teamCode={team.code} size={48} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-700 text-center leading-tight">
                      {team.code}
                    </span>
                    <span className="text-[9px] text-gray-400 text-center leading-tight">
                      {team.city}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 px-1">
                Western Conference ({west.length})
              </h2>
              <div className="grid grid-cols-5 gap-3" data-testid="grid-west-teams">
                {west.map((team) => (
                  <div
                    key={team.code}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-gray-50 transition-colors"
                    data-testid={`card-team-${team.code}`}
                  >
                    <div className="w-14 h-14 flex items-center justify-center">
                      <TeamLogo teamCode={team.code} size={48} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-700 text-center leading-tight">
                      {team.code}
                    </span>
                    <span className="text-[9px] text-gray-400 text-center leading-tight">
                      {team.city}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <div className="text-center py-4">
              <p className="text-[10px] text-gray-300 uppercase tracking-widest">
                All 30 NBA teams &middot; Logos stored locally
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
