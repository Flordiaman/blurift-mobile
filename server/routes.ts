import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { requireAuth, requireAdmin } from "./middleware/auth";
import { requireEngineAuth } from "./middleware/engine";
import { registerSchema, loginSchema, createProjectSchema, completeJobSchema } from "../shared/schema";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

const uploadDir = process.env.UPLOAD_DIR || "./server/uploads";
const maxFileSizeMb = parseInt(process.env.MAX_FILE_SIZE_MB || "50", 10);

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: maxFileSizeMb * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if ([".csv", ".json"].includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only .csv and .json files are allowed"));
    }
  },
});

function fileHash(filepath: string): string {
  const data = fs.readFileSync(filepath);
  return crypto.createHash("sha256").update(data).digest("hex");
}

function paramId(req: { params: Record<string, string | string[]> }): string {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {

  // ── Auth ──

  app.get("/api/auth/setup-check", async (_req, res) => {
    try {
      const count = await storage.getUserCount();
      res.json({ needsSetup: count === 0 });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = registerSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: parsed.error.errors[0].message });
      }

      const { email, password } = parsed.data;
      const existing = await storage.getUserByEmail(email);
      if (existing) {
        return res.status(409).json({ message: "Email already registered" });
      }

      const userCount = await storage.getUserCount();
      const role = userCount === 0 ? "admin" : "user";

      if (userCount > 0) {
        if (!req.session?.userId || req.session.role !== "admin") {
          return res.status(403).json({ message: "Only admins can create new users" });
        }
      }

      const passwordHash = await bcrypt.hash(password, 12);
      const user = await storage.createUser({ email, passwordHash, role });

      if (userCount === 0) {
        req.session.userId = user.id;
        req.session.role = user.role;
      }

      res.status(201).json({ id: user.id, email: user.email, role: user.role });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: parsed.error.errors[0].message });
      }

      const { email, password } = parsed.data;
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.userId = user.id;
      req.session.role = user.role;

      res.json({ id: user.id, email: user.email, role: user.role });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.clearCookie("blurift.sid");
      res.json({ message: "Logged out" });
    });
  });

  app.get("/api/me", (req, res) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    res.json({ id: req.session.userId, role: req.session.role });
  });

  // ── Projects ──

  app.get("/api/projects", requireAuth, async (req, res) => {
    try {
      const userId = req.session.role === "admin" ? undefined : req.session.userId;
      const projects = await storage.getProjects(userId);
      res.json(projects);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.post("/api/projects", requireAuth, async (req, res) => {
    try {
      const parsed = createProjectSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: parsed.error.errors[0].message });
      }

      const project = await storage.createProject({
        ...parsed.data,
        description: parsed.data.description || "",
        userId: req.session.userId!,
      });
      res.status(201).json(project);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.get("/api/projects/:id", requireAuth, async (req, res) => {
    try {
      const project = await storage.getProjectById(paramId(req));
      if (!project) return res.status(404).json({ message: "Project not found" });

      if (req.session.role !== "admin" && project.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(project);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // ── Jobs ──

  app.post("/api/jobs", requireAuth, upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "File is required" });
      }

      const projectId = req.body.projectId;
      if (!projectId) {
        return res.status(400).json({ message: "projectId is required" });
      }

      const project = await storage.getProjectById(projectId);
      if (!project) return res.status(404).json({ message: "Project not found" });

      if (req.session.role !== "admin" && project.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      const hash = fileHash(req.file.path);

      const job = await storage.createJob({
        projectId,
        userId: req.session.userId!,
        filename: req.file.originalname,
        filepath: req.file.path,
        fileHash: hash,
      });

      // Generate mock placeholder result to prove the flow
      setTimeout(async () => {
        try {
          await storage.startJob(job.id);
          await new Promise((r) => setTimeout(r, 1000));
          await storage.completeJob(job.id, {
            summary: "Placeholder result - engine not connected",
            predictions: [],
            processedAt: new Date().toISOString(),
          });
        } catch (e) {
          console.error("Mock job processing failed:", e);
        }
      }, 500);

      res.status(201).json(job);
    } catch (err: any) {
      if (err.message?.includes("Only .csv and .json")) {
        return res.status(400).json({ message: err.message });
      }
      res.status(500).json({ message: err.message });
    }
  });

  app.get("/api/jobs", requireAuth, async (req, res) => {
    try {
      const filters: { projectId?: string; userId?: string; status?: string } = {};
      if (req.query.projectId) filters.projectId = req.query.projectId as string;
      if (req.query.status) filters.status = req.query.status as string;
      if (req.session.role !== "admin") filters.userId = req.session.userId;

      const jobs = await storage.getJobs(filters);
      res.json(jobs);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.get("/api/jobs/:id", requireAuth, async (req, res) => {
    try {
      const job = await storage.getJobById(paramId(req));
      if (!job) return res.status(404).json({ message: "Job not found" });

      if (req.session.role !== "admin" && job.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(job);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  app.get("/api/jobs/:id/result", requireAuth, async (req, res) => {
    try {
      const jobId = paramId(req);
      const job = await storage.getJobById(jobId);
      if (!job) return res.status(404).json({ message: "Job not found" });

      if (req.session.role !== "admin" && job.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      const result = await storage.getResult(jobId);
      if (!result) return res.status(404).json({ message: "No result yet" });

      res.json({ ...result, payloadJson: JSON.parse(result.payloadJson) });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // ── Internal Engine Endpoint ──

  app.post("/api/internal/jobs/:id/complete", requireEngineAuth, async (req, res) => {
    try {
      const parsed = completeJobSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: parsed.error.errors[0].message });
      }

      const jobId = paramId(req);
      const job = await storage.getJobById(jobId);
      if (!job) return res.status(404).json({ message: "Job not found" });

      if (job.status === "complete") {
        return res.status(409).json({ message: "Job already completed" });
      }

      await storage.completeJob(jobId, parsed.data.payloadJson);
      res.json({ message: "Job completed", jobId });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  return httpServer;
}
