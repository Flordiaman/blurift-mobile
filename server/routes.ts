import type { Express } from "express";
import type { Server } from "http";
import { coreDb, queryWithRetry, listTablesAndViews, getColumns, previewRows } from "./db";
import { loadConfig, saveConfig, rollbackConfig, loadAdminAuth, saveAdminAuth } from "./config";
import { NBA_TEAMS } from "../shared/teams";
import bcrypt from "bcryptjs";

function paramVal(p: string | string[]): string {
  return Array.isArray(p) ? p[0] : p;
}

function isLocalhost(ip: string | undefined): boolean {
  if (!ip) return false;
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "::ffff:127.0.0.1" ||
    ip === "localhost"
  );
}

function requireAdmin(req: any, res: any, next: any) {
  if (!req.session?.isAdmin) {
    return res.status(401).json({ message: "Admin login required" });
  }
  next();
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  const configMeta = loadConfig();
  const config = configMeta.config;

  if (config.nbaDbPath) {
    coreDb.open("nba", config.nbaDbPath);
  }
  if (config.marketsDbPath) {
    coreDb.open("markets", config.marketsDbPath);
  }

  // ── Public: Teams ──

  app.get("/api/teams", (_req, res) => {
    res.json(NBA_TEAMS);
  });

  // ── Public: Games ──

  app.get("/api/games", (_req, res) => {
    const db = coreDb.get("nba");
    if (!db) {
      return res.json({ data: [], message: "No data available — NBA database not connected" });
    }
    const cfg = loadConfig().config;
    try {
      const rows = queryWithRetry(db, `SELECT * FROM "${cfg.gamesSource}"`);
      res.json({ data: rows });
    } catch (err: any) {
      res.json({ data: [], message: `Query error: ${err.message}` });
    }
  });

  app.get("/api/games/:date", (req, res) => {
    const db = coreDb.get("nba");
    if (!db) {
      return res.json({ data: [], message: "No data available — NBA database not connected" });
    }
    const cfg = loadConfig().config;
    const date = paramVal(req.params.date);
    try {
      const cols = getColumns(db, cfg.gamesSource);
      const dateCol = cols.find((c) => /date/i.test(c)) || "game_date";
      const rows = queryWithRetry(db, `SELECT * FROM "${cfg.gamesSource}" WHERE "${dateCol}" = ?`, [date]);
      res.json({ data: rows });
    } catch (err: any) {
      res.json({ data: [], message: `Query error: ${err.message}` });
    }
  });

  // ── Public: Players ──

  app.get("/api/players", (_req, res) => {
    const db = coreDb.get("nba");
    if (!db) {
      return res.json({ data: [], message: "No data available — NBA database not connected" });
    }
    const cfg = loadConfig().config;
    try {
      const rows = queryWithRetry(db, `SELECT * FROM "${cfg.playersSource}"`);
      res.json({ data: rows });
    } catch (err: any) {
      res.json({ data: [], message: `Query error: ${err.message}` });
    }
  });

  // ── Public: Boxscores ──

  app.get("/api/boxscores", (_req, res) => {
    const db = coreDb.get("nba");
    if (!db) {
      return res.json({ data: [], message: "No data available — NBA database not connected" });
    }
    const cfg = loadConfig().config;
    try {
      const rows = queryWithRetry(db, `SELECT * FROM "${cfg.boxscoresSource}"`);
      res.json({ data: rows });
    } catch (err: any) {
      res.json({ data: [], message: `Query error: ${err.message}` });
    }
  });

  // ── Public: Markets ──

  app.get("/api/markets", (_req, res) => {
    const db = coreDb.get("markets");
    if (!db) {
      return res.json({ data: [], message: "No data available — Markets database not connected" });
    }
    const cfg = loadConfig().config;
    try {
      const rows = queryWithRetry(db, `SELECT * FROM "${cfg.marketsSource}"`);
      res.json({ data: rows });
    } catch (err: any) {
      res.json({ data: [], message: `Query error: ${err.message}` });
    }
  });

  // ── Public: Health ──

  app.get("/api/health", (_req, res) => {
    const nbaOk = !!coreDb.get("nba");
    const marketsOk = !!coreDb.get("markets");
    res.json({
      status: nbaOk || marketsOk ? "ok" : "no_databases",
      databases: { nba: nbaOk, markets: marketsOk },
      uptime: process.uptime(),
    });
  });

  // ── Admin: Auth ──

  app.get("/api/admin/setup-status", (req, res) => {
    const auth = loadAdminAuth();
    res.json({ needsSetup: !auth, isAdmin: !!req.session?.isAdmin });
  });

  app.post("/api/admin/setup", (req, res) => {
    if (!isLocalhost(req.ip || req.socket.remoteAddress || "")) {
      return res.status(403).json({ message: "Admin setup is only allowed from localhost" });
    }
    const existing = loadAdminAuth();
    if (existing) {
      return res.status(409).json({ message: "Admin account already exists" });
    }
    const { email, password } = req.body;
    if (!email || !password || password.length < 8) {
      return res.status(400).json({ message: "Email and password (min 8 chars) required" });
    }
    const passwordHash = bcrypt.hashSync(password, 12);
    saveAdminAuth(email, passwordHash);
    (req.session as any).isAdmin = true;
    res.status(201).json({ message: "Admin account created" });
  });

  app.post("/api/admin/login", (req, res) => {
    const auth = loadAdminAuth();
    if (!auth) {
      return res.status(404).json({ message: "No admin account exists. Set up via localhost first." });
    }
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }
    if (email !== auth.email || !bcrypt.compareSync(password, auth.passwordHash)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    (req.session as any).isAdmin = true;
    res.json({ message: "Logged in" });
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.clearCookie("blurift.sid");
      res.json({ message: "Logged out" });
    });
  });

  // ── Admin: Config ──

  app.get("/api/admin/config", requireAdmin, (_req, res) => {
    res.json(loadConfig());
  });

  app.put("/api/admin/config", requireAdmin, (req, res) => {
    const { nbaDbPath, marketsDbPath, gamesSource, playersSource, boxscoresSource, marketsSource } = req.body;
    const cfg = loadConfig().config;

    const newConfig = {
      nbaDbPath: nbaDbPath ?? cfg.nbaDbPath,
      marketsDbPath: marketsDbPath ?? cfg.marketsDbPath,
      gamesSource: gamesSource ?? cfg.gamesSource,
      playersSource: playersSource ?? cfg.playersSource,
      boxscoresSource: boxscoresSource ?? cfg.boxscoresSource,
      marketsSource: marketsSource ?? cfg.marketsSource,
    };

    if (newConfig.nbaDbPath && newConfig.nbaDbPath !== cfg.nbaDbPath) {
      const result = coreDb.open("nba", newConfig.nbaDbPath);
      if (!result.ok) {
        return res.status(400).json({ message: result.error });
      }
    }
    if (newConfig.marketsDbPath && newConfig.marketsDbPath !== cfg.marketsDbPath) {
      const result = coreDb.open("markets", newConfig.marketsDbPath);
      if (!result.ok) {
        return res.status(400).json({ message: result.error });
      }
    }

    const meta = saveConfig(newConfig);
    res.json(meta);
  });

  app.post("/api/admin/config/rollback", requireAdmin, (_req, res) => {
    const result = rollbackConfig();
    if (!result) {
      return res.status(404).json({ message: "No previous config to roll back to" });
    }
    if (result.config.nbaDbPath) coreDb.open("nba", result.config.nbaDbPath);
    if (result.config.marketsDbPath) coreDb.open("markets", result.config.marketsDbPath);
    res.json(result);
  });

  // ── Admin: DB introspection ──

  app.get("/api/admin/db/:dbKey/tables", requireAdmin, (req, res) => {
    const key = paramVal(req.params.dbKey);
    const db = coreDb.get(key);
    if (!db) return res.status(404).json({ message: `Database "${key}" not connected` });
    res.json(listTablesAndViews(db));
  });

  app.get("/api/admin/db/:dbKey/columns/:table", requireAdmin, (req, res) => {
    const key = paramVal(req.params.dbKey);
    const table = paramVal(req.params.table);
    const db = coreDb.get(key);
    if (!db) return res.status(404).json({ message: `Database "${key}" not connected` });
    res.json(getColumns(db, table));
  });

  app.get("/api/admin/db/:dbKey/preview/:table", requireAdmin, (req, res) => {
    const key = paramVal(req.params.dbKey);
    const table = paramVal(req.params.table);
    const db = coreDb.get(key);
    if (!db) return res.status(404).json({ message: `Database "${key}" not connected` });
    try {
      const rows = previewRows(db, table);
      res.json(rows);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  return httpServer;
}
