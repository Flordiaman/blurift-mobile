import { PrismaClient } from "@prisma/client";
import path from "path";

const dbPath = process.env.DB_PATH || "./data/blurift.db";
const resolvedPath = path.resolve(dbPath);

process.env.DATABASE_URL = `file:${resolvedPath}`;

export const prisma = new PrismaClient();

export async function ensureDbReady() {
  try {
    await prisma.$connect();
    console.log(`[db] connected to SQLite at ${resolvedPath}`);
  } catch (err) {
    console.error("[db] failed to connect:", err);
    throw err;
  }
}
