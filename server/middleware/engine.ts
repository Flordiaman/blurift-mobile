import type { Request, Response, NextFunction } from "express";

export function requireEngineAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers["x-engine-token"] as string;
  const expectedToken = process.env.ENGINE_TOKEN;

  if (!expectedToken) {
    return res.status(500).json({ message: "ENGINE_TOKEN not configured" });
  }

  if (!token || token !== expectedToken) {
    return res.status(401).json({ message: "Invalid engine token" });
  }

  const allowedIps = (process.env.ENGINE_ALLOWED_IPS || "127.0.0.1,::1,::ffff:127.0.0.1")
    .split(",")
    .map((ip) => ip.trim());

  const clientIp = req.ip || req.socket.remoteAddress || "";

  if (!allowedIps.some((allowed) => clientIp === allowed || clientIp.endsWith(allowed))) {
    return res.status(403).json({ message: "Request not from allowed IP" });
  }

  next();
}
