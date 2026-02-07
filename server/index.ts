import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import session from "express-session";
import cookieParser from "cookie-parser";

const app = express();
const httpServer = createServer(app);

app.set("trust proxy", true);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(
  session({
    name: "blurift.sid",
    secret: process.env.SESSION_SECRET || "blurift-local-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  })
);

function log(message: string, source = "express") {
  const t = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  console.log(`${t} [${source}] ${message}`);
}

app.use((req, res, next) => {
  const start = Date.now();
  const p = req.path;
  let json: Record<string, unknown> | undefined;

  const orig = res.json;
  res.json = function (body, ...args) {
    json = body;
    return orig.apply(res, [body, ...args]);
  };

  res.on("finish", () => {
    if (p.startsWith("/api")) {
      const ms = Date.now() - start;
      let line = `${req.method} ${p} ${res.statusCode} in ${ms}ms`;
      if (json) line += ` :: ${JSON.stringify(json).slice(0, 200)}`;
      log(line);
    }
  });

  next();
});

(async () => {
  const missing: string[] = [];
  if (!process.env.NBA_DB_PATH) missing.push("NBA_DB_PATH");
  if (!process.env.MARKETS_DB_PATH) missing.push("MARKETS_DB_PATH");

  if (missing.length > 0) {
    console.warn(`\n⚠  Missing env vars: ${missing.join(", ")}`);
    console.warn("   The app will start, but data endpoints will return empty results.");
    console.warn("   Set these via environment variables or the admin panel.\n");
  }

  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    console.error("[error]", message);
    if (!res.headersSent) {
      res.status(status).json({ message });
    }
  });

  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  const port = parseInt(process.env.PORT || "5000", 10);
  httpServer.listen({ port, host: "0.0.0.0", reusePort: true }, () => {
    log(`Blurift Mobile serving on http://0.0.0.0:${port}`);
  });
})();
