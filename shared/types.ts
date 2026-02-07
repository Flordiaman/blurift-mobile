export interface NBATeam {
  code: string;
  name: string;
  city: string;
  conference: string;
  division: string;
  logoFile: string;
}

export interface GameRow {
  [key: string]: unknown;
}

export interface AdminConfig {
  nbaDbPath: string;
  marketsDbPath: string;
  gamesSource: string;
  playersSource: string;
  boxscoresSource: string;
  marketsSource: string;
}

export interface ConfigMeta {
  config: AdminConfig;
  lastUpdated: string;
  previousConfig: AdminConfig | null;
}
