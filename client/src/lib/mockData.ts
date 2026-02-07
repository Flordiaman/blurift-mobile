export interface Team {
  name: string;
  code: string; // e.g., "NYK"
  logoUrl: string; // We'll use placeholder text or emoji if no real logo
  record: string;
}

export interface Game {
  gameId: string;
  awayTeam: Team;
  homeTeam: Team;
  pickTeamCode: string;
  confidence: number;
  resultLetter: "W" | "L";
}

// Mock Data
export const GAMES: Game[] = [
  {
    gameId: "1",
    awayTeam: { name: "Knicks", code: "NYK", logoUrl: "https://upload.wikimedia.org/wikipedia/en/2/25/New_York_Knicks_logo.svg", record: "35-27" },
    homeTeam: { name: "Heat", code: "MIA", logoUrl: "https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg", record: "33-29" },
    pickTeamCode: "MIA",
    confidence: 62,
    resultLetter: "L" 
  },
  {
    gameId: "2",
    awayTeam: { name: "Suns", code: "PHX", logoUrl: "https://upload.wikimedia.org/wikipedia/en/d/dc/Phoenix_Suns_logo.svg", record: "35-26" },
    homeTeam: { name: "Lakers", code: "LAL", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Los_Angeles_Lakers_logo.svg", record: "33-29" },
    pickTeamCode: "PHX",
    confidence: 70,
    resultLetter: "W"
  },
  {
    gameId: "3",
    awayTeam: { name: "Celtics", code: "BOS", logoUrl: "https://upload.wikimedia.org/wikipedia/en/8/8f/Boston_Celtics.svg", record: "48-13" },
    homeTeam: { name: "Warriors", code: "GSW", logoUrl: "https://upload.wikimedia.org/wikipedia/en/0/01/Golden_State_Warriors_logo.svg", record: "32-28" },
    pickTeamCode: "BOS",
    confidence: 65,
    resultLetter: "W"
  },
  {
    gameId: "4",
    awayTeam: { name: "Bucks", code: "MIL", logoUrl: "https://upload.wikimedia.org/wikipedia/en/4/4a/Milwaukee_Bucks_logo.svg", record: "41-21" },
    homeTeam: { name: "Bulls", code: "CHI", logoUrl: "https://upload.wikimedia.org/wikipedia/en/6/67/Chicago_Bulls_logo.svg", record: "28-32" },
    pickTeamCode: "MIL",
    confidence: 88,
    resultLetter: "W"
  }
];
