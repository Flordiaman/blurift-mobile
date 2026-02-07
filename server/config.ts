import fs from "fs";
import path from "path";
import type { AdminConfig, ConfigMeta } from "../shared/types";

const CONFIG_DIR = process.env.CONFIG_DIR || "./config";
const CONFIG_FILE = path.join(CONFIG_DIR, "blurift-config.json");

const DEFAULT_CONFIG: AdminConfig = {
  nbaDbPath: process.env.NBA_DB_PATH || "",
  marketsDbPath: process.env.MARKETS_DB_PATH || "",
  gamesSource: "v_games_public",
  playersSource: "v_players_public",
  boxscoresSource: "v_boxscores_live",
  marketsSource: "v_markets_public",
};

function ensureDir() {
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
  }
}

export function loadConfig(): ConfigMeta {
  ensureDir();
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      const raw = fs.readFileSync(CONFIG_FILE, "utf-8");
      return JSON.parse(raw) as ConfigMeta;
    } catch (err: any) {
      console.error(`[config] Failed to read config: ${err.message}`);
    }
  }
  return {
    config: { ...DEFAULT_CONFIG },
    lastUpdated: new Date().toISOString(),
    previousConfig: null,
  };
}

export function saveConfig(newConfig: AdminConfig): ConfigMeta {
  ensureDir();
  const current = loadConfig();
  const meta: ConfigMeta = {
    config: newConfig,
    lastUpdated: new Date().toISOString(),
    previousConfig: current.config,
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(meta, null, 2), "utf-8");
  return meta;
}

export function rollbackConfig(): ConfigMeta | null {
  const current = loadConfig();
  if (!current.previousConfig) return null;
  return saveConfig(current.previousConfig);
}

export function loadAdminAuth(): { email: string; passwordHash: string } | null {
  const authFile = path.join(CONFIG_DIR, "admin-auth.json");
  if (!fs.existsSync(authFile)) return null;
  try {
    return JSON.parse(fs.readFileSync(authFile, "utf-8"));
  } catch {
    return null;
  }
}

export function saveAdminAuth(email: string, passwordHash: string) {
  ensureDir();
  const authFile = path.join(CONFIG_DIR, "admin-auth.json");
  fs.writeFileSync(authFile, JSON.stringify({ email, passwordHash }, null, 2), "utf-8");
}
