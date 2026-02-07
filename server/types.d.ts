declare module "better-sqlite3-session-store" {
  import session from "express-session";
  import BetterSqlite3 from "better-sqlite3";

  interface StoreOptions {
    client: BetterSqlite3.Database;
    expired?: {
      clear?: boolean;
      intervalMs?: number;
    };
  }

  function BetterSqlite3SessionStore(
    session: typeof import("express-session")
  ): new (options: StoreOptions) => session.Store;

  export = BetterSqlite3SessionStore;
}
