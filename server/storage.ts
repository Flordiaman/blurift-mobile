import { prisma } from "./db";
import type { Prisma } from "@prisma/client";

export const storage = {
  async getUserCount() {
    return prisma.user.count();
  },

  async getUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  async getUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  async createUser(data: { email: string; passwordHash: string; role: string }) {
    return prisma.user.create({ data });
  },

  async getProjects(userId?: string) {
    const where = userId ? { userId } : {};
    return prisma.project.findMany({
      where,
      include: {
        _count: { select: { jobs: true } },
        jobs: {
          orderBy: { createdAt: "desc" as const },
          take: 1,
          select: { createdAt: true, status: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async getProjectById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: {
        _count: { select: { jobs: true } },
      },
    });
  },

  async createProject(data: { name: string; description: string; userId: string }) {
    return prisma.project.create({ data });
  },

  async getJobs(filters: { projectId?: string; userId?: string; status?: string }) {
    const where: Prisma.JobWhereInput = {};
    if (filters.projectId) where.projectId = filters.projectId;
    if (filters.userId) where.userId = filters.userId;
    if (filters.status) where.status = filters.status;

    return prisma.job.findMany({
      where,
      include: {
        project: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async getJobById(id: string) {
    return prisma.job.findUnique({
      where: { id },
      include: {
        project: { select: { name: true } },
        result: true,
      },
    });
  },

  async createJob(data: {
    projectId: string;
    userId: string;
    filename: string;
    filepath: string;
    fileHash: string;
  }) {
    return prisma.job.create({ data });
  },

  async completeJob(jobId: string, payloadJson: object) {
    return prisma.$transaction([
      prisma.job.update({
        where: { id: jobId },
        data: { status: "complete", completedAt: new Date() },
      }),
      prisma.result.create({
        data: {
          jobId,
          payloadJson: JSON.stringify(payloadJson),
        },
      }),
    ]);
  },

  async failJob(jobId: string, error: string) {
    return prisma.job.update({
      where: { id: jobId },
      data: { status: "failed", completedAt: new Date(), error },
    });
  },

  async startJob(jobId: string) {
    return prisma.job.update({
      where: { id: jobId },
      data: { status: "running", startedAt: new Date() },
    });
  },

  async getResult(jobId: string) {
    return prisma.result.findUnique({ where: { jobId } });
  },
};
