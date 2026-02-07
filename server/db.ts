import Database from "better-sqlite3";
import path from "path";

const BUSY_TIMEOUT = 5000;
const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

function openReadonly(dbPath: string): Database.Database | null {
  const resolved = path.resolve(dbPath);
  try {
    const db = new Database(resolved, { readonly: true, fileMustExist: true });
    db.pragma("journal_mode = WAL");
    db.pragma(`busy_timeout = ${BUSY_TIMEOUT}`);
    return db;
  } catch (err: any) {
    console.error(`[db] Failed to open ${resolved}: ${err.message}`);
    return null;
  }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export function queryWithRetry(
  db: Database.Database,
  sql: string,
  params: unknown[] = [],
  retries = MAX_RETRIES
): unknown[] {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const stmt = db.prepare(sql);
      return stmt.all(...params);
    } catch (err: any) {
      if (err.code === "SQLITE_BUSY" && attempt < retries) {
        console.warn(`[db] Busy, retrying (${attempt}/${retries})...`);
        const waitMs = RETRY_DELAY * attempt;
        const start = Date.now();
        while (Date.now() - start < waitMs) {}
        continue;
      }
      throw err;
    }
  }
  return [];
}

export function listTablesAndViews(db: Database.Database): string[] {
  const rows = db
    .prepare(
      `SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY name`
    )
    .all() as { name: string }[];
  return rows.map((r) => r.name);
}

export function getColumns(db: Database.Database, tableName: string): string[] {
  try {
    const rows = db.prepare(`PRAGMA table_info("${tableName}")`).all() as { name: string }[];
    return rows.map((r) => r.name);
  } catch {
    return [];
  }
}

export function previewRows(db: Database.Database, source: string, limit = 5): unknown[] {
  try {
    return db.prepare(`SELECT * FROM "${source}" LIMIT ?`).all(limit);
  } catch (err: any) {
    throw new Error(`Cannot query "${source}": ${err.message}`);
  }
}

export class CoreDbManager {
  private dbs = new Map<string, Database.Database>();

  open(key: string, dbPath: string): { ok: boolean; error?: string } {
    this.close(key);
    const db = openReadonly(dbPath);
    if (!db) {
      return { ok: false, error: `Cannot open database at: ${dbPath}` };
    }
    this.dbs.set(key, db);
    console.log(`[db] Opened ${key} -> ${path.resolve(dbPath)} (read-only)`);
    return { ok: true };
  }

  get(key: string): Database.Database | null {
    return this.dbs.get(key) || null;
  }

  close(key: string) {
    const existing = this.dbs.get(key);
    if (existing) {
      try { existing.close(); } catch {}
      this.dbs.delete(key);
    }
  }

  closeAll() {
    for (const [key] of this.dbs) {
      this.close(key);
    }
  }
}

export const coreDb = new CoreDbManager();
